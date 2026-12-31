// Tiny JSON-file database. No external DB server needed.
// All data lives in DATA_DIR/db.json and is written atomically (tmp file + rename).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { DATA_DIR } = require('./config');

const FILE = path.join(DATA_DIR, 'db.json');
const BACKUP = path.join(DATA_DIR, 'db.backup.json');
let state = null;
let timer = null;
let lastBackup = 0;

const newId = () => crypto.randomBytes(8).toString('hex');
const now = () => new Date().toISOString();

function flush() {
  if (!state) return;
  clearTimeout(timer);
  timer = null;
  // keep an hourly backup of the previous file
  if (fs.existsSync(FILE) && Date.now() - lastBackup > 3600e3) {
    try { fs.copyFileSync(FILE, BACKUP); lastBackup = Date.now(); } catch (e) { /* ignore */ }
  }
  const tmp = FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(state, null, 1));
  fs.renameSync(tmp, FILE);
}
function save() {
  clearTimeout(timer);
  timer = setTimeout(flush, 60);
}

function load(seedFn) {
  if (fs.existsSync(FILE)) {
    state = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } else {
    state = seedFn();
    flush();
    state.__seeded = true;
  }
  state.collections = state.collections || {};
  state.settings = state.settings || {};
  state.users = state.users || [];
  state.enquiries = state.enquiries || [];
  return state;
}

['SIGINT', 'SIGTERM'].forEach(sig => process.on(sig, () => { try { if (timer) flush(); } finally { process.exit(0); } }));

const db = {
  load, save, flush, newId, now,
  get state() { return state; },

  // ---------- content collections ----------
  list(col) {
    if (!state.collections[col]) state.collections[col] = [];
    return state.collections[col];
  },
  sorted(col, onlyPublished) {
    return db.list(col)
      .filter(x => !onlyPublished || x.published !== false)
      .slice()
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  },
  get(col, id) { return db.list(col).find(x => x.id === id); },
  insert(col, obj) {
    const items = db.list(col);
    const maxOrder = items.reduce((m, x) => Math.max(m, x.order ?? 0), 0);
    const item = { id: newId(), order: maxOrder + 1, published: true, ...obj, createdAt: now(), updatedAt: now() };
    items.push(item);
    save();
    return item;
  },
  update(col, id, patch) {
    const item = db.get(col, id);
    if (!item) return null;
    Object.assign(item, patch, { id: item.id, createdAt: item.createdAt, updatedAt: now() });
    save();
    return item;
  },
  remove(col, id) {
    const items = db.list(col);
    const i = items.findIndex(x => x.id === id);
    if (i < 0) return false;
    items.splice(i, 1);
    save();
    return true;
  },
  reorder(col, ids) {
    const items = db.list(col);
    ids.forEach((id, i) => { const it = items.find(x => x.id === id); if (it) it.order = i + 1; });
    save();
  },

  // ---------- settings ----------
  settings() { return state.settings; },
  setSettings(patch) { Object.assign(state.settings, patch); save(); return state.settings; },

  // ---------- users ----------
  users() { return state.users; },
  userById(id) { return state.users.find(u => u.id === id); },
  userByEmail(email) { return state.users.find(u => u.email.toLowerCase() === String(email || '').toLowerCase()); },
  addUser(u) { const user = { id: newId(), createdAt: now(), ...u }; state.users.push(user); save(); return user; },
  updateUser(id, patch) { const u = db.userById(id); if (!u) return null; Object.assign(u, patch); save(); return u; },
  removeUser(id) { const i = state.users.findIndex(u => u.id === id); if (i < 0) return false; state.users.splice(i, 1); save(); return true; },

  // ---------- enquiries ----------
  enquiries() { return state.enquiries; },
  addEnquiry(e) { const item = { id: newId(), status: 'new', createdAt: now(), ...e }; state.enquiries.unshift(item); save(); return item; },
  updateEnquiry(id, patch) { const e = state.enquiries.find(x => x.id === id); if (!e) return null; Object.assign(e, patch, { updatedAt: now() }); save(); return e; },
  removeEnquiry(id) { const i = state.enquiries.findIndex(x => x.id === id); if (i < 0) return false; state.enquiries.splice(i, 1); save(); return true; }
};

module.exports = db;
