// Usage: npm run reset-admin -- admin@example.com NewPassword123
// Resets (or creates) an admin account. Run it on the server when a password is lost.
const crypto = require('crypto');
const db = require('../src/db');
const seed = require('../src/seed');
const auth = require('../src/auth');

db.load(seed);
const email = (process.argv[2] || process.env.ADMIN_EMAIL || 'admin@tracenetwork.in').toLowerCase();
const pw = process.argv[3] || crypto.randomBytes(9).toString('base64url');
const u = db.userByEmail(email);
if (u) db.updateUser(u.id, { password: auth.hash(pw), disabled: false, role: 'admin', mustChange: true, tokenVersion: (u.tokenVersion || 0) + 1 });
else db.addUser({ name: 'Administrator', email, password: auth.hash(pw), role: 'admin', mustChange: true });
db.flush();
console.log(`Admin ${u ? 'password reset' : 'created'}: ${email} / ${pw}`);
process.exit(0);
