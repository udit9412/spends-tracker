// src/services/GmailService.js
const TokenService = require('./TokenService');
const { google } = require('googleapis');
const AIParserService = require('./AIParserService');
const { parseTransaction } = require('../utils/transaction-parser');

class GmailService {
  async fetchRecentEmails(userId, query = 'label:inbox', maxResults = 10) {
    const gmail = await TokenService.setupClient(userId).then(auth => google.gmail({ version: 'v1', auth }));
    
    const response = await gmail.users.messages.list({
      userId: 'me',
      q: query,
      maxResults
    });

    const messages = response.data.messages || [];
    const transactions = [];

    for (const msg of messages) {
      const fullMsg = await gmail.users.messages.get({
        userId: 'me',
        id: msg.id
      });

      const parsed = await this.processEmail(fullMsg.data);
      if (parsed) {
        transactions.push({ ...parsed, emailId: msg.id });
      }
    }

    return transactions;
  }

  async processEmail(message) {
    const headers = message.payload.headers;
    const from = headers.find(h => h.name === 'From')?.value || '';
    const body = this.decodeEmailBody(message.payload);

    // 1. Try Deterministic Regex
    let transaction = parseTransaction(body, from);
    
    if (transaction) {
      return { ...transaction, source: 'regex' };
    }

    // 2. Try AI Fallback
    console.log(`[GmailService] Regex failed for msg-${message.id}, attempting AI extraction...`);
    transaction = await AIParserService.parseWithAI(body, from);
    
    if (transaction) {
      return { ...transaction, source: 'gemini-ai' };
    }

    return null;
  }

  decodeEmailBody(payload) {
    let body = '';
    if (payload.parts) {
      const textPart = payload.parts.find(p => p.mimeType === 'text/plain');
      if (textPart && textPart.body.data) {
        body = Buffer.from(textPart.body.data, 'base64').toString();
      }
    } else if (payload.body.data) {
      body = Buffer.from(payload.body.data, 'base64').toString();
    }
    return body;
  }
}

module.exports = new GmailService();
