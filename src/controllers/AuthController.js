// src/controllers/AuthController.js
const AuthService = require('../services/AuthService');
const TokenService = require('../services/TokenService');
const TokenRepository = require('../services/TokenRepository');
const { google } = require('googleapis');
const jwt = require('jsonwebtoken');
const config = require('../config');

class AuthController {
  async register(req, res) {
    try {
      const { email, password, name } = req.body;
      const user = await AuthService.register({ email, password, name });
      
      this.issueToken(res, user);
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await AuthService.login(email, password);
      
      this.issueToken(res, user);
      res.json(user);
    } catch (err) {
      res.status(401).json({ error: err.message });
    }
  }

  async logout(req, res) {
    res.clearCookie('auth_token');
    res.json({ message: 'Logged out successfully' });
  }

  async getSession(req, res) {
    // If it reached here, the AuthMiddleware already validated the token
    res.json(req.user);
  }

  async getTokenStatus(req, res) {
    try {
      const status = await TokenRepository.getTokenStatus(req.user.id);
      res.json({ hasToken: status.hasToken });
    } catch (err) {
      res.status(500).json({ error: 'Failed to check token status' });
    }
  }

  async initiateGoogleAuth(req, res) {
    const oauth2Client = new google.auth.OAuth2(
      config.google.clientId,
      config.google.clientSecret,
      config.google.redirectUri
    );

    const url = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      prompt: 'consent',
      scope: [
        'https://www.googleapis.com/auth/userinfo.email',
        'https://www.googleapis.com/auth/userinfo.profile',
        'https://www.googleapis.com/auth/gmail.readonly',
        'https://www.googleapis.com/auth/spreadsheets'
      ],
      state: req.user.id // Pass userId in state to link back after callback
    });

    res.redirect(url);
  }

  async googleCallback(req, res) {
    const { code, state: userId } = req.query;
    
    if (!code) return res.status(400).send('Code missing');

    const oauth2Client = new google.auth.OAuth2(
      config.google.clientId,
      config.google.clientSecret,
      config.google.redirectUri
    );

    try {
      const { tokens } = await oauth2Client.getToken(code);
      
      await TokenRepository.saveTokens(userId, {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiresAt: tokens.expiry_date,
        scope: tokens.scope
      });

      // Redirect back to frontend
      res.redirect(`${config.frontendUrl}/home?google_connected=success`);
    } catch (err) {
      console.error('[AuthController] Google Callback failed:', err.message);
      res.redirect(`${config.frontendUrl}/home?google_connected=error`);
    }
  }

  issueToken(res, user) {
    const token = jwt.sign(
      { 
        id: user.userId, 
        email: user.email, 
        name: user.name 
      }, 
      config.jwtSecret, 
      { expiresIn: '7d' }
    );

    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: config.env === 'production',
      sameSite: config.env === 'production' ? 'strict' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
  }
}

module.exports = new AuthController();
