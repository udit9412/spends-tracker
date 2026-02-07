// src/controllers/AppController.js
const UserService = require('../services/UserService');
const SheetsService = require('../services/SheetsService');
const SyncService = require('../services/SyncService');

class AppController {
  async getSheet(req, res) {
    try {
      const spreadsheetId = await this.ensureUserHasSpreadsheet(req.user.id, req.user.email);
      const rows = await SheetsService.getSheetData(req.user.id, spreadsheetId);
      res.json({ rows });
    } catch (err) {
      console.error('[AppController] getSheet failed:', err.message);
      if (err.message === 'NEED_GOOGLE_AUTH') {
        return res.status(401).json({ 
          error: {
            code: 'NEED_GOOGLE_AUTH',
            message: 'Google account not connected'
          }
        });
      }
      res.status(500).json({ error: 'Failed to fetch sheet data' });
    }
  }

  async triggerSync(req, res) {
    try {
      const spreadsheetId = await this.ensureUserHasSpreadsheet(req.user.id, req.user.email);
      await SyncService.syncUser(req.user.id, spreadsheetId);
      res.json({ message: 'Sync complete' });
    } catch (error) {
      console.error('[AppController] triggerSync failed:', error.message);
      if (error.message === 'NEED_GOOGLE_AUTH') {
        return res.status(403).json({ code: 'NEED_GOOGLE_AUTH', error: 'Google account not connected' });
      }
      res.status(500).json({ error: 'Sync failed' });
    }
  }

  // Helper to ensure user has a spreadsheet linked, creates one if missing
  async ensureUserHasSpreadsheet(userId, email) {
    const user = await UserService.getUserById(userId);
    if (!user) throw new Error('User not found');

    if (user.spreadsheetId) {
      return user.spreadsheetId;
    }

    console.log(`[AppController] No spreadsheet found for ${email}. Creating new one...`);
    const newSpreadsheetId = await SheetsService.createSpreadsheet(userId, email);
    await UserService.updateSpreadsheetId(userId, newSpreadsheetId);
    
    return newSpreadsheetId;
  }
}

module.exports = new AppController();
