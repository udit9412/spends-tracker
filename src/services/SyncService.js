// src/services/SyncService.js
const cron = require('node-cron');
const fs = require('fs');
const path = require('path');
const config = require('../config');
const GmailService = require('./GmailService');
const SheetsService = require('./SheetsService');

// Local state for idempotency (In production, use a DB)
const STATE_FILE = path.join(process.cwd(), '.sync-state.json');

class SyncService {
  constructor() {
    this.processedIds = this.loadState();
  }

  loadState() {
    if (fs.existsSync(STATE_FILE)) {
      return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    }
    return { emails: [], lastSync: null };
  }

  saveState() {
    fs.writeFileSync(STATE_FILE, JSON.stringify(this.processedIds, null, 2));
  }

  async syncUser(userId, spreadsheetId) {
    console.log(`[SyncService] Starting sync for ${userId}...`);
    
    try {
      const transactions = await GmailService.fetchRecentEmails(userId);
      let newCount = 0;

      for (const tx of transactions) {
        if (!this.processedIds.emails.includes(tx.emailId)) {
          const success = await SheetsService.appendTransaction(userId, spreadsheetId, tx);
          if (success) {
            this.processedIds.emails.push(tx.emailId);
            newCount++;
          }
        }
      }

      this.processedIds.lastSync = new Date().toISOString();
      this.saveState();
      
      console.log(`[SyncService] Sync complete for ${userId}. Added ${newCount} transactions.`);
      return newCount;
    } catch (error) {
      console.error(`[SyncService] Sync failed for ${userId}:`, error.message);
      throw error;
    }
  }

  async syncAllUsers() {
    console.log('[SyncService] Running production bulk sync from Firestore...');
    try {
      // In production, we fetch users who have a spreadsheetId linked
      const { db } = require('../db/firestore');
      const usersSnapshot = await db.collection('users').where('spreadsheetId', '!=', null).get();
      
      console.log(`[SyncService] Found ${usersSnapshot.size} users for sync.`);
      
      for (const doc of usersSnapshot.docs) {
        const userData = doc.data();
        try {
          await this.syncUser(userData.userId, userData.spreadsheetId);
        } catch (err) {
          console.error(`[SyncService] Failed for ${userData.userId}:`, err.message);
        }
      }
    } catch (error) {
      console.error('[SyncService] Bulk sync failed:', error.message);
    }
  }

  startScheduler() {
    console.log('[SyncService] Initializing 30-minute sync scheduler...');
    // Run every 30 minutes
    cron.schedule('*/30 * * * *', () => {
      console.log('[SyncService] Running scheduled sync task...');
      this.syncAllUsers();
    });
  }
}

module.exports = new SyncService();
