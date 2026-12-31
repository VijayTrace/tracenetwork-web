// Public API: the enquiry / contact form.
const express = require('express');
const rateLimit = require('express-rate-limit');
const db = require('../db');
const { notifyEnquiry } = require('../mailer');

const r = express.Router();

const limiter = rateLimit({ windowMs: 15 * 60e3, limit: 10, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many submissions. Please try again in a few minutes.' } });

const V = {
  name: v => v.length < 2 && 'Please enter your full name.',
  company: v => v.length < 2 && 'Please enter your company name.',
  email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && 'Enter a valid business email address.',
  phone: v => !/^\+?[\d\s-]{8,16}$/.test(v) && 'Enter a valid phone number, e.g. +91 90003 14411.',
  service: v => !v && 'Choose the service you are interested in.',
  app: v => !v && 'Choose the Zoho application you are interested in.',
  zsvc: v => !v && 'Choose the Zoho service you need.',
  message: v => v.length < 10 && 'Tell us a little more (at least 10 characters).'
};

r.post('/enquiry', limiter, async (req, res) => {
  const b = req.body || {};
  const wantsJson = req.is('application/json') || (req.get('accept') || '').includes('application/json');
  const type = ['general', 'zoho', 'training', 'career'].includes(b.type) ? b.type : 'general';
  const clean = k => String(b[k] ?? '').trim().slice(0, k === 'message' ? 5000 : 200);
  const data = { name: clean('name'), company: clean('company'), email: clean('email'), phone: clean('phone'), service: clean('service'), app: clean('app'), zsvc: clean('zsvc'), message: clean('message') };
  const keys = type === 'zoho' ? ['name', 'company', 'email', 'phone', 'app', 'zsvc', 'message'] : ['name', 'company', 'email', 'phone', 'service', 'message'];
  const errors = {};
  keys.forEach(k => { const m = V[k](data[k]); if (m) errors[k] = m; });

  // honeypot: real people never fill the hidden "website" field
  if (b.website) return wantsJson ? res.json({ ok: true }) : res.redirect('/contact?sent=1');

  if (Object.keys(errors).length) {
    return wantsJson ? res.status(422).json({ error: 'Please correct the highlighted fields.', errors }) : res.status(422).send('Please go back and complete all required fields.');
  }
  const enq = db.addEnquiry({ type, ...data, page: String(b.page || '').slice(0, 300), ip: req.ip, userAgent: String(req.get('user-agent') || '').slice(0, 300) });
  notifyEnquiry(enq, db.settings()); // fire and forget
  return wantsJson ? res.json({ ok: true }) : res.redirect('/contact?sent=1');
});

module.exports = r;
