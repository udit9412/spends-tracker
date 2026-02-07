// src/routes/index.js
const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const AppController = require('../controllers/AppController');
const authenticateToken = require('../middlewares/AuthMiddleware');

// Auth Routes
router.post('/api/auth/register', (req, res) => AuthController.register(req, res));
router.post('/api/auth/login', (req, res) => AuthController.login(req, res));
router.post('/api/auth/logout', (req, res) => AuthController.logout(req, res));
router.get('/api/auth/session', authenticateToken, (req, res) => AuthController.getSession(req, res));
router.get('/api/tokens/status', authenticateToken, (req, res) => AuthController.getTokenStatus(req, res));
router.get('/api/auth/google', authenticateToken, (req, res) => AuthController.initiateGoogleAuth(req, res));
router.get('/auth/google/callback', (req, res) => AuthController.googleCallback(req, res));

// App Routes
router.get('/api/sheet', authenticateToken, (req, res) => AppController.getSheet(req, res));
router.post('/api/sync', authenticateToken, (req, res) => AppController.triggerSync(req, res));

module.exports = router;
