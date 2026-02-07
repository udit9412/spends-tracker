// src/services/SheetsService.js
const { google } = require('googleapis');
const TokenService = require('./TokenService');

class SheetsService {
  async appendTransaction(userId, spreadsheetId, transaction) {
    const sheets = await TokenService.setupClient(userId).then(auth => google.sheets({ version: 'v4', auth }));

    const values = [[
      transaction.date,
      transaction.bank,
      transaction.type || 'Debit',
      transaction.amount,
      transaction.merchant,
      transaction.emailId,
      new Date().toISOString()
    ]];

    let retries = 0;
    const maxRetries = 3;

    while (retries < maxRetries) {
      try {
        await sheets.spreadsheets.values.append({
          spreadsheetId,
          range: 'Sheet1!A1',
          valueInputOption: 'USER_ENTERED',
          insertDataOption: 'INSERT_ROWS',
          resource: { values },
        });
        return true;
      } catch (error) {
        if (error.status === 429 || error.status >= 500) {
          retries++;
          const delay = Math.pow(2, retries) * 1000;
          await new Promise(res => setTimeout(res, delay));
        } else {
          throw error;
        }
      }
    }
    return false;
  }

  async getSheetData(userId, spreadsheetId, range = 'Sheet1!A:G') {
    const sheets = await TokenService.setupClient(userId).then(auth => google.sheets({ version: 'v4', auth }));
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range
    });
    return response.data.values || [];
  }

  async createSpreadsheet(userId, email) {
    const sheets = await TokenService.setupClient(userId).then(auth => google.sheets({ version: 'v4', auth }));
    
    const resource = {
      properties: {
        title: `Expense Tracker - ${email}`,
      },
    };

    try {
      const spreadsheet = await sheets.spreadsheets.create({
        resource,
        fields: 'spreadsheetId',
      });

      const spreadsheetId = spreadsheet.data.spreadsheetId;

      // Add Headers
      const headers = [['Date', 'Bank', 'Type', 'Amount', 'Merchant', 'Email ID', 'Processed At']];
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: 'Sheet1!A1',
        valueInputOption: 'USER_ENTERED',
        resource: { values: headers },
      });

      return spreadsheetId;
    } catch (error) {
      console.error('[SheetsService] Error creating spreadsheet:', error.message);
      throw new Error('Failed to create Google Spreadsheet');
    }
  }
}

module.exports = new SheetsService();
