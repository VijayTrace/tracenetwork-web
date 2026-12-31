// Admin REST API (all routes require login except /login).
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const db = require('../db');
const auth = require('../auth');
const { COLLECTIONS, SETTINGS, ENQUIRY_STATUSES, getCollection, settingsFields, validate, slugify } = require('../schema');
const { I } = require('../icons');
const { UPLOAD_DIR } = require('../config');
const mailer = require('../mailer');

const r = express.Router();

// ---------- auth ----------
const loginLimiter = rateLimit({ windowMs: 15 * 60e3, limit: 8, standardHeaders: true, legacyHeaders: false, skipSuccessfulRequests: true, message: { error: 'Too many sign-in attempts. Try again in 15 minutes.' } });

r.post('/login', loginLimiter, (req, res) => {
  const { email, password } = req.body || {};
  const u = db.userByEmail(email);
  if (!u || u.disabled || !auth.check(password, u.password)) return res.status(401).json({ error: 'Incorrect email or password.' });
  db.updateUser(u.id, { lastLogin: new Date().toISOString() });
  auth.issue(res, u);
  res.json({ ok: true, user: auth.publicUser(u), mustChange: !!u.mustChange });
});
r.post('/logout', (req, res) => { auth.clear(res); res.json({ ok: true }); });

r.use(auth.requireAuth);

// A temporary password must be replaced before anything can be changed.
r.use((req, res, next) => {
  if (req.user.mustChange && !['GET', 'HEAD'].includes(req.method) && req.path !== '/password') return res.status(403).json({ error: 'Please change your temporary password first.' });
  next();
});

r.get('/me', (req, res) => res.json({ user: auth.publicUser(req.user), mustChange: !!req.user.mustChange, mail: mailer.enabled() }));

r.post('/password', (req, res) => {
  const { current, next } = req.body || {};
  if (!auth.check(current, req.user.password)) return res.status(400).json({ error: 'Current password is incorrect.' });
  const err = pwError(next); if (err) return res.status(400).json({ error: err });
  db.updateUser(req.user.id, { password: auth.hash(next), mustChange: false, tokenVersion: (req.user.tokenVersion || 0) + 1 });
  auth.issue(res, db.userById(req.user.id));
  res.json({ ok: true });
});
function pwError(pw) {
  pw = String(pw || '');
  if (pw.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Za-z]/.test(pw) || !/\d/.test(pw)) return 'Password must contain letters and numbers.';
  return null;
}

// ---------- schema & dashboard ----------
r.get('/schema', (req, res) => res.json({ collections: COLLECTIONS, settings: SETTINGS, statuses: ENQUIRY_STATUSES, icons: I }));

r.get('/stats', (req, res) => {
  const enq = db.enquiries();
  const counts = {}; COLLECTIONS.forEach(c => { counts[c.key] = db.list(c.key).length; });
  res.json({
    enquiries: { total: enq.length, new: enq.filter(e => e.status === 'new').length, last7: enq.filter(e => Date.now() - new Date(e.createdAt) < 7 * 864e5).length },
    recent: enq.slice(0, 6), counts
  });
});

// ---------- settings ----------
r.get('/settings', (req, res) => res.json(db.settings()));
r.put('/settings', (req, res) => {
  const { data, errors } = validate(settingsFields(), req.body || {});
  if (Object.keys(errors).length) return res.status(422).json({ error: 'Please fill in the required fields.', errors });
  data.whatsapp = String(data.whatsapp || '').replace(/\D/g, '');
  res.json(db.setSettings(data));
});

// ---------- uploads ----------
const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (req, file, cb) => cb(null, Date.now().toString(36) + '-' + crypto.randomBytes(5).toString('hex') + path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, ''))
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    const okExt = /\.(png|jpe?g|gif|webp|svg|ico)$/i.test(file.originalname);
    const okType = /^image\/(png|jpeg|gif|webp|svg\+xml|x-icon|vnd\.microsoft\.icon)$/.test(file.mimetype);
    cb(okExt && okType ? null : new Error('Only image files (PNG, JPG, GIF, WebP, SVG, ICO) are allowed.'), okExt && okType);
  }
});
r.post('/upload', (req, res) => {
  upload.single('file')(req, res, err => {
    if (err) return res.status(400).json({ error: err.code === 'LIMIT_FILE_SIZE' ? 'Image must be 5 MB or smaller.' : err.message });
    if (!req.file) return res.status(400).json({ error: 'No file received.' });
    // Basic SVG safety: refuse scripts / event handlers
    if (/\.svg$/i.test(req.file.filename)) {
      const txt = fs.readFileSync(req.file.path, 'utf8');
      if (/<script|on\w+\s*=|javascript:|<foreignObject/i.test(txt)) { fs.unlinkSync(req.file.path); return res.status(400).json({ error: 'This SVG contains scripts and was rejected.' }); }
    }
    res.json({ url: '/uploads/' + req.file.filename });
  });
});

// ---------- enquiries ----------
r.get('/enquiries', (req, res) => {
  let list = db.enquiries();
  if (req.query.status) list = list.filter(e => e.status === req.query.status);
  if (req.query.q) { const q = String(req.query.q).toLowerCase(); list = list.filter(e => [e.name, e.company, e.email, e.phone, e.message, e.service, e.app].join(' ').toLowerCase().includes(q)); }
  res.json(list);
});
r.get('/enquiries.csv', (req, res) => {
  const cols = ['createdAt', 'status', 'type', 'name', 'company', 'email', 'phone', 'service', 'app', 'zsvc', 'message', 'notes', 'page'];
  const q = v => '"' + String(v ?? '').replace(/"/g, '""').replace(/^([=+\-@])/, "'$1") + '"';
  const csv = [cols.join(','), ...db.enquiries().map(e => cols.map(c => q(e[c])).join(','))].join('\r\n');
  res.setHeader('Content-Disposition', `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.type('text/csv').send('\ufeff' + csv);
});
r.put('/enquiries/:id', (req, res) => {
  const patch = {};
  if (req.body.status && ENQUIRY_STATUSES.includes(req.body.status)) patch.status = req.body.status;
  if (typeof req.body.notes === 'string') patch.notes = req.body.notes.slice(0, 5000);
  const e = db.updateEnquiry(req.params.id, patch);
  return e ? res.json(e) : res.status(404).json({ error: 'Not found.' });
});
r.delete('/enquiries/:id', (req, res) => (db.removeEnquiry(req.params.id) ? res.json({ ok: true }) : res.status(404).json({ error: 'Not found.' })));

// ---------- users (admins only) ----------
r.get('/users', auth.requireRole('admin'), (req, res) => res.json(db.users().map(auth.publicUser)));
r.post('/users', auth.requireRole('admin'), (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email || '')) return res.status(400).json({ error: 'Name and a valid email are required.' });
  if (db.userByEmail(email)) return res.status(400).json({ error: 'A user with this email already exists.' });
  const err = pwError(password); if (err) return res.status(400).json({ error: err });
  const u = db.addUser({ name: String(name).slice(0, 100), email: String(email).trim().toLowerCase(), password: auth.hash(password), role: role === 'editor' ? 'editor' : 'admin', mustChange: true });
  res.json(auth.publicUser(u));
});
r.put('/users/:id', auth.requireRole('admin'), (req, res) => {
  const u = db.userById(req.params.id); if (!u) return res.status(404).json({ error: 'Not found.' });
  const patch = {};
  if (req.body.name) patch.name = String(req.body.name).slice(0, 100);
  if (req.body.role) patch.role = req.body.role === 'editor' ? 'editor' : 'admin';
  if (typeof req.body.disabled === 'boolean') patch.disabled = req.body.disabled;
  if (req.body.password) { const err = pwError(req.body.password); if (err) return res.status(400).json({ error: err }); patch.password = auth.hash(req.body.password); patch.mustChange = true; patch.tokenVersion = (u.tokenVersion || 0) + 1; }
  if (u.id === req.user.id && (patch.role === 'editor' || patch.disabled)) return res.status(400).json({ error: 'You cannot demote or disable your own account.' });
  if ((patch.role === 'editor' || patch.disabled) && activeAdmins().filter(a => a.id !== u.id).length === 0) return res.status(400).json({ error: 'At least one active admin is required.' });
  res.json(auth.publicUser(db.updateUser(u.id, patch)));
});
r.delete('/users/:id', auth.requireRole('admin'), (req, res) => {
  if (req.params.id === req.user.id) return res.status(400).json({ error: 'You cannot delete your own account.' });
  if (activeAdmins().filter(a => a.id !== req.params.id).length === 0) return res.status(400).json({ error: 'At least one active admin is required.' });
  return db.removeUser(req.params.id) ? res.json({ ok: true }) : res.status(404).json({ error: 'Not found.' });
});
const activeAdmins = () => db.users().filter(u => u.role === 'admin' && !u.disabled);

// ---------- backup ----------
r.get('/backup', auth.requireRole('admin'), (req, res) => {
  const { users, ...rest } = db.state;
  res.setHeader('Content-Disposition', `attachment; filename="trace-content-backup-${new Date().toISOString().slice(0, 10)}.json"`);
  res.json(rest);
});

// ---------- generic content collections ----------
r.param('col', (req, res, next, key) => { const c = getCollection(key); if (!c) return res.status(404).json({ error: 'Unknown section.' }); req.col = c; next(); });

r.get('/c/:col', (req, res) => res.json(db.sorted(req.col.key)));
r.get('/c/:col/:id', (req, res) => { const it = db.get(req.col.key, req.params.id); return it ? res.json(it) : res.status(404).json({ error: 'Not found.' }); });
r.post('/c/:col/reorder', (req, res) => { if (!Array.isArray(req.body.ids)) return res.status(400).json({ error: 'ids required' }); db.reorder(req.col.key, req.body.ids.map(String)); res.json({ ok: true }); });
r.post('/c/:col', (req, res) => saveItem(req, res, null));
// Show / hide switch in the list: changes visibility only, never the other fields
r.post('/c/:col/:id/published', (req, res) => {
  if (typeof req.body.published !== 'boolean') return res.status(400).json({ error: 'published must be true or false' });
  const it = db.update(req.col.key, req.params.id, { published: req.body.published });
  return it ? res.json(it) : res.status(404).json({ error: 'Not found.' });
});
r.put('/c/:col/:id', (req, res) => saveItem(req, res, req.params.id));
r.delete('/c/:col/:id', (req, res) => (db.remove(req.col.key, req.params.id) ? res.json({ ok: true }) : res.status(404).json({ error: 'Not found.' })));

function saveItem(req, res, id) {
  const c = req.col;
  const { data, errors } = validate(c.fields, req.body || {});
  data.published = req.body.published !== false && req.body.published !== 'false';
  if (c.fields.some(f => f.name === 'slug')) {
    const typed = !!data.slug;
    const taken = s => db.list(c.key).some(x => x.slug === s && x.id !== id);
    const root = data.slug = slugify(data.slug || data[c.title] || data.name || data.title);
    // generated slugs get a number when taken; a slug the editor typed is reported instead
    if (!typed) for (let n = 2; taken(data.slug); n++) data.slug = `${root}-${n}`;
    if (taken(data.slug)) errors.slug = 'Another item already uses this URL slug.';
  }
  if (Object.keys(errors).length) return res.status(422).json({ error: 'Please correct the highlighted fields.', errors });
  if (id) {
    const it = db.update(c.key, id, data);
    return it ? res.json(it) : res.status(404).json({ error: 'Not found.' });
  }
  res.json(db.insert(c.key, data));
}

module.exports = r;
