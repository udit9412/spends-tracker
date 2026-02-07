// src/services/TokenRepository.js
const { db, admin } = require('../db/firestore');
const EncryptionUtils = require('../utils/EncryptionUtils');

const TOKENS_COLLECTION = 'tokens';

class TokenRepository {
  async saveTokens(userId, { accessToken, refreshToken, expiresAt, scope }) {
    const tokenRef = db.collection(TOKENS_COLLECTION).doc(userId);
    
    const data = {
      userId,
      provider: 'google',
      encryptedAccessToken: EncryptionUtils.encrypt(accessToken),
      expiresAt: admin.firestore.Timestamp.fromMillis(expiresAt),
      scope,
      status: 'active',
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    if (refreshToken) {
      data.encryptedRefreshToken = EncryptionUtils.encrypt(refreshToken);
    }

    await tokenRef.set(data, { merge: true });
    return data;
  }

  async getTokens(userId) {
    const doc = await db.collection(TOKENS_COLLECTION).doc(userId).get();
    if (!doc.exists) return null;

    const data = doc.data();
    
    return {
      ...data,
      accessToken: EncryptionUtils.decrypt(data.encryptedAccessToken),
      refreshToken: EncryptionUtils.decrypt(data.encryptedRefreshToken),
      expiresAt: data.expiresAt.toMillis()
    };
  }

  async updateAccessToken(userId, { accessToken, expiresAt }) {
    const tokenRef = db.collection(TOKENS_COLLECTION).doc(userId);
    await tokenRef.update({
      encryptedAccessToken: EncryptionUtils.encrypt(accessToken),
      expiresAt: admin.firestore.Timestamp.fromMillis(expiresAt),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  }

  async invalidateToken(userId) {
    const tokenRef = db.collection(TOKENS_COLLECTION).doc(userId);
    await tokenRef.update({
      status: 'invalid',
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  }

  async getTokenStatus(userId) {
    const doc = await db.collection(TOKENS_COLLECTION).doc(userId).get();
    if (!doc.exists) return { hasToken: false };

    const data = doc.data();
    return { hasToken: data.status === 'active' };
  }
}

module.exports = new TokenRepository();
