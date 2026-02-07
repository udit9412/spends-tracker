// src/services/TokenService.js
const { google } = require('googleapis');
const config = require('../config');
const TokenRepository = require('./TokenRepository');

class TokenService {
  constructor() {
    this.oauth2Client = new google.auth.OAuth2(
      config.google.clientId,
      config.google.clientSecret,
      config.google.redirectUri
    );
  }

  async getValidAccessToken(userId) {
    const tokenRecord = await TokenRepository.getTokens(userId);
    
    if (!tokenRecord || tokenRecord.status === 'invalid') {
      throw new Error('NEED_GOOGLE_AUTH');
    }

    // Buffer of 5 minutes before actual expiry
    const isExpired = Date.now() >= (tokenRecord.expiresAt - 300000);

    if (!isExpired) {
      return tokenRecord.accessToken;
    }

    // Token is expired, try to refresh
    if (!tokenRecord.refreshToken) {
      await TokenRepository.invalidateToken(userId);
      throw new Error('NEED_GOOGLE_AUTH');
    }

    try {
      console.log(`[TokenService] Refreshing access token for ${userId}...`);
      this.oauth2Client.setCredentials({
        refresh_token: tokenRecord.refreshToken
      });

      const { credentials } = await this.oauth2Client.refreshAccessToken();
      
      await TokenRepository.updateAccessToken(userId, {
        accessToken: credentials.access_token,
        expiresAt: credentials.expiry_date
      });

      return credentials.access_token;
    } catch (err) {
      console.error('[TokenService] Refresh failed:', err.message);
      await TokenRepository.invalidateToken(userId);
      throw new Error('NEED_GOOGLE_AUTH');
    }
  }

  async setupClient(userId) {
    const accessToken = await this.getValidAccessToken(userId);
    
    const client = new google.auth.OAuth2(
      config.google.clientId,
      config.google.clientSecret,
      config.google.redirectUri
    );
    
    client.setCredentials({ access_token: accessToken });
    return client;
  }
}

module.exports = new TokenService();
