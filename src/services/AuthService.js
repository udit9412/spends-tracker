// src/services/AuthService.js
const bcrypt = require('bcryptjs');
const validator = require('validator');
const UserService = require('./UserService');
const { google } = require('googleapis');
const { db, admin } = require('../db/firestore');
const config = require('../config');

class AuthService {
  async register({ email, password, name }) {
    if (!email || !password || !name) throw new Error('All fields are required');
    if (!validator.isEmail(email)) throw new Error('Invalid email format');
    if (password.length < 8) throw new Error('Password must be at least 8 characters');

    // Check if user exists
    const existingUser = await UserService.getUserById(email);
    if (existingUser) throw new Error('User already exists');

    const passwordHash = await bcrypt.hash(password, 12);
    
    const newUser = {
      userId: email,
      email,
      name,
      passwordHash,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      lastLoginAt: admin.firestore.FieldValue.serverTimestamp(),
      spreadsheetId: null
    };

    await db.collection('users').doc(email).set(newUser);
    return { userId: email, email, name };
  }

  async login(email, password) {
    if (!email || !password) throw new Error('Email and password required');

    const userRef = db.collection('users').doc(email);
    const doc = await userRef.get();

    if (!doc.exists) throw new Error('Invalid credentials');

    const user = doc.data();
    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) throw new Error('Invalid credentials');

    // Update last login
    await userRef.update({ 
      lastLoginAt: admin.firestore.FieldValue.serverTimestamp() 
    });

    return { 
      userId: user.userId, 
      email: user.email, 
      name: user.name,
      spreadsheetId: user.spreadsheetId 
    };
  }
}

module.exports = new AuthService();
