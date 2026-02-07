// src/db/firestore.js
const admin = require('firebase-admin');
const config = require('../config');

const fs = require('fs');
const path = require('path');

if (!admin.apps.length) {
  const options = {
    projectId: config.firebase.projectId,
  };

  // Support for local development with a service account key
  const credsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (credsPath) {
    const fullPath = path.isAbsolute(credsPath) 
      ? credsPath 
      : path.join(process.cwd(), credsPath);
      
    if (fs.existsSync(fullPath)) {
      console.log(`[Firebase] Initializing with local credentials: ${fullPath}`);
      const serviceAccount = require(fullPath);
      options.credential = admin.credential.cert(serviceAccount);
    } else {
      console.warn(`[Firebase] WARNING: GOOGLE_APPLICATION_CREDENTIALS is set but file NOT found at: ${fullPath}`);
    }
  } else {
    console.log('[Firebase] Initializing with default cloud credentials');
  }

  admin.initializeApp(options);
  console.log(`[Firebase] App initialized for project: ${options.projectId}`);
}

const db = admin.firestore();

module.exports = { db, admin };
