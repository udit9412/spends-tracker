// src/app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const config = require('./config');
const routes = require('./routes');
const ErrorMiddleware = require('./middlewares/ErrorMiddleware');

const app = express();

// Standard Middlewares
app.use(helmet());
app.use(cookieParser());
app.use(cors({
  origin: config.security.allowedOrigin,
  credentials: true
}));
app.use(express.json());

// Main Router
app.use('/', routes);

// Global Error Handler
app.use(ErrorMiddleware);

module.exports = app;
