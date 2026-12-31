require('dotenv').config();
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT, 'data'));
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

let secret = process.env.JWT_SECRET;
if (!secret) {
  const f = path.join(DATA_DIR, '.jwt-secret');
  if (fs.existsSync(f)) secret = fs.readFileSync(f, 'utf8').trim();
  else {
    secret = crypto.randomBytes(48).toString('hex');
    fs.writeFileSync(f, secret, { mode: 0o600 });
  }
}

module.exports = {
  ROOT,
  PORT: Number(process.env.PORT) || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  IS_PROD: (process.env.NODE_ENV || '') === 'production',
  SITE_URL: (process.env.SITE_URL || '').replace(/\/$/, ''),
  DATA_DIR,
  UPLOAD_DIR,
  JWT_SECRET: secret,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'admin@tracenetwork.in',
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || '',
  TRUST_PROXY: process.env.TRUST_PROXY === '1' || process.env.TRUST_PROXY === 'true',
  SMTP: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || 'Trace Website <no-reply@tracenetwork.in>'
  },
  NOTIFY_TO: process.env.ENQUIRY_NOTIFY_TO || ''
};
