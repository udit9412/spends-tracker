// src/services/AIParserService.js
const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config');

class AIParserService {
  constructor() {
    if (config.gemini.apiKey) {
      this.genAI = new GoogleGenerativeAI(config.gemini.apiKey);
      this.model = this.genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        generationConfig: { responseMimeType: "application/json" }
      });
    }
  }

  async parseWithAI(emailContent, sender) {
    if (!this.model) return null;

    const prompt = `
      Extract transaction details from this bank email.
      Sender: ${sender}
      Content: ${emailContent}

      Return a JSON object with:
      - amount (number)
      - merchant (string)
      - date (YYYY-MM-DD)
      - bank (string)
      - type (Debit/Credit)

      If not a transaction, return null.
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return JSON.parse(response.text());
    } catch (error) {
      console.error('[AIParserService] Error:', error.message);
      return null;
    }
  }
}

module.exports = new AIParserService();
