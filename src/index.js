// src/index.js
const app = require('./app');
const config = require('./config');

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`[GmailReader] Backend listening on port ${PORT}`);
  console.log(`[GmailReader] Environment: ${config.env}`);
});
