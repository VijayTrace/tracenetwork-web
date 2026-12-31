const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('./db');
const { JWT_SECRET, IS_PROD, TRUST_PROXY } = require('./config');

const COOKIE = 'trace_admin';
const TTL_HOURS = 8;

function issue(res, user) {
  const token = jwt.sign({ uid: user.id, v: user.tokenVersion || 0 }, JWT_SECRET, { expiresIn: TTL_HOURS + 'h' });
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: IS_PROD && TRUST_PROXY ? true : IS_PROD,
    maxAge: TTL_HOURS * 3600e3,
    path: '/'
  });
}

function clear(res) { res.clearCookie(COOKIE, { path: '/' }); }

function currentUser(req) {
  const t = req.cookies && req.cookies[COOKIE];
  if (!t) return null;
  try {
    const p = jwt.verify(t, JWT_SECRET);
    const u = db.userById(p.uid);
    if (!u || u.disabled || (u.tokenVersion || 0) !== p.v) return null;
    return u;
  } catch (e) { return null; }
}

// API guard: requires a valid session and a same-origin JSON request (extra CSRF protection).
function requireAuth(req, res, next) {
  const u = currentUser(req);
  if (!u) return res.status(401).json({ error: 'Please sign in.' });
  if (!['GET', 'HEAD'].includes(req.method) && req.get('X-Requested-With') !== 'TraceAdmin') {
    return res.status(403).json({ error: 'Invalid request.' });
  }
  req.user = u;
  next();
}

function requireRole(role) {
  return (req, res, next) => (req.user && (req.user.role === role || req.user.role === 'admin') ? next() : res.status(403).json({ error: 'You do not have permission for this.' }));
}

const hash = pw => bcrypt.hashSync(pw, 11);
const check = (pw, h) => bcrypt.compareSync(String(pw || ''), h || '');

const publicUser = u => ({ id: u.id, name: u.name, email: u.email, role: u.role, disabled: !!u.disabled, createdAt: u.createdAt, lastLogin: u.lastLogin || null });

module.exports = { issue, clear, currentUser, requireAuth, requireRole, hash, check, publicUser };
