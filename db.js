// db.js
const admin = require('firebase-admin');

// Initialize Firebase Admin
// In production, you would provide service account credentials
// For this environment, we'll try to initialize with default credentials
if (!admin.apps.length) {
  admin.initializeApp({
    projectId: process.env.GOOGLE_CLOUD_PROJECT || 'gmail-reader-dev'
  });
}

const db = admin.firestore();

module.exports = { db, admin };
