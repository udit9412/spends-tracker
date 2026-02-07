// src/services/UserService.js
const { db, admin } = require('../db/firestore');

const USERS_COLLECTION = 'users';

async function findOrCreateUser(profile) {
  const userRef = db.collection(USERS_COLLECTION).doc(profile.id || profile.email);
  const doc = await userRef.get();

  const now = admin.firestore.FieldValue.serverTimestamp();

  if (!doc.exists) {
    const newUser = {
      userId: profile.id || profile.email,
      email: profile.email,
      name: profile.name,
      profilePicture: profile.picture,
      createdAt: now,
      lastLoginAt: now,
      spreadsheetId: null
    };
    await userRef.set(newUser);
    return newUser;
  } else {
    await userRef.update({
      lastLoginAt: now,
      name: profile.name,
      profilePicture: profile.picture
    });
    return (await userRef.get()).data();
  }
}

async function updateSpreadsheetId(userId, spreadsheetId) {
  const userRef = db.collection(USERS_COLLECTION).doc(userId);
  await userRef.update({ 
    spreadsheetId,
    spreadsheetCreatedAt: admin.firestore.FieldValue.serverTimestamp()
  });
}

async function getUserById(userId) {
  const userRef = db.collection(USERS_COLLECTION).doc(userId);
  const doc = await userRef.get();
  return doc.exists ? doc.data() : null;
}

module.exports = {
  findOrCreateUser,
  updateSpreadsheetId,
  getUserById
};
