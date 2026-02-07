// src/utils/transaction-parser.js
const PARSER_REGISTRY = [
  {
    bankName: 'HDFC',
    senderDomains: ['hdfcbank.net', 'hdfcbank.com'],
    exclusionRules: [
      /OTP/i,
      /One Time Password/i,
      /Statement/i,
      /login/i
    ],
    formats: [
      {
        name: 'Credit Card Purchase',
        regex: /Rs\.?\s*([\d,.]+)\s*was\s*spent\s*on\s*your\s*HDFC\s*Bank\s*Card\s*ending\s*(\d+)\s*at\s*([^.]+)\s*on\s*([\d-]+)/i,
        mapping: { amount: 1, last4: 2, merchant: 3, date: 4 }
      },
      {
        name: 'NetBanking Transaction',
        regex: /Dear\s*Customer,\s*Rs\.?\s*([\d,.]+)\s*has\s*been\s*debited\s*from\s*your\s*account\s*ending\s*(\d+)\s*towards\s*([^.]+)\s*on\s*([\d-]+)/i,
        mapping: { amount: 1, last4: 2, merchant: 3, date: 4 }
      }
    ]
  },
  {
    bankName: 'ICICI',
    senderDomains: ['icicibank.com'],
    formats: [
      {
        name: 'Transaction Alert',
        regex: /INR\s*([\d,.]+)\s*spent\s*on\s*ICICI\s*Bank\s*Card\s*(\d+)\s*at\s*([^.]+)\s*on\s*([\d-]+)/i,
        mapping: { amount: 1, last4: 2, merchant: 3, date: 4 }
      }
    ]
  }
];

function cleanTransactionData(data) {
  const cleaned = {
    ...data,
    amount: typeof data.amount === 'string' ? 
            parseFloat(data.amount.replace(/,/g, '')) : 
            data.amount,
    merchant: data.merchant?.trim() || 'Unknown Merchant',
    date: data.date || new Date().toISOString().split('T')[0]
  };

  if (!validateTransaction(cleaned)) {
      return null;
  }
  return cleaned;
}

function validateTransaction(data) {
  return data.amount && !isNaN(data.amount) && data.amount > 0;
}

function parseTransaction(emailContent, senderEmail) {
  const domain = senderEmail.split('@')[1];
  const parser = PARSER_REGISTRY.find(p => p.senderDomains.some(d => domain.includes(d)));

  if (!parser) return null;

  for (const rule of parser.exclusionRules || []) {
      if (rule.test(emailContent)) return null;
  }

  for (const format of parser.formats) {
    const match = emailContent.match(format.regex);
    if (match) {
      const transaction = {};
      for (const [key, index] of Object.entries(format.mapping)) {
        transaction[key] = match[index];
      }
      return cleanTransactionData({ ...transaction, bank: parser.bankName });
    }
  }

  return null;
}

module.exports = {
  parseTransaction,
  cleanTransactionData,
  PARSER_REGISTRY
};
