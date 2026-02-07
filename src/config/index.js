// src/config/index.js
require('dotenv').config();

const config = {
  port: process.env.PORT || 8080,
  jwtSecret: process.env.JWT_SECRET || 'your-default-jwt-secret',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  backendUrl: process.env.BACKEND_URL || 'http://localhost:8080',
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    redirectUri: process.env.REDIRECT_URI || 'http://localhost:8080/auth/google/callback',
    spreadsheetId: process.env.SPREADSHEET_ID,
  },
  firebase: {
    projectId: process.env.GOOGLE_CLOUD_PROJECT || 'gmail-reader-dev',
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
  },
  security: {
    allowedOrigin: process.env.FRONTEND_URL || 'http://localhost:5173',
    internalSyncKey: process.env.INTERNAL_SYNC_KEY,
    masterEncryptionKey: process.env.MASTER_ENCRYPTION_KEY,
  },
  env: process.env.NODE_ENV || 'development',
};

module.exports = config;
