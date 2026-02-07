// test-firestore.js
const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config();

async function testConnection() {
  console.log('--- Firestore Connectivity Test ---');
  const credsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || 'service-account.json';
  const fullPath = path.join(process.cwd(), credsPath);
  
  console.log(`Checking key at: ${fullPath}`);
  
  try {
    admin.initializeApp({
      credential: admin.credential.cert(fullPath),
      projectId: process.env.GOOGLE_CLOUD_PROJECT || 'gmail-reader-dev'
    });
    
    const db = admin.firestore();
    console.log('Attempting to list collections...');
    const collections = await db.listCollections();
    console.log(`Success! Found ${collections.length} collections.`);
    process.exit(0);
  } catch (err) {
    console.error('FAILED to connect to Firestore:');
    console.error(err.message);
    process.exit(1);
  }
}

testConnection();
