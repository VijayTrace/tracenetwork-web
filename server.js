const path = require('path');
const crypto = require('crypto');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const cookieParser = require('cookie-parser');

const cfg = require('./src/config');
const db = require('./src/db');
const seed = require('./src/seed');
const auth = require('./src/auth');
const { locals } = require('./src/helpers');

// ---------- database + first admin ----------
db.load(seed);
if (!db.users().length) {
  const pw = cfg.ADMIN_PASSWORD || crypto.randomBytes(9).toString('base64url');
  db.addUser({ name: 'Administrator', email: cfg.ADMIN_EMAIL.toLowerCase(), password: auth.hash(pw), role: 'admin', mustChange: !cfg.ADMIN_PASSWORD });
  db.flush();
  console.log('\n  ┌──────────────────────────────────────────────');
  console.log('  │ Admin account created');
  console.log(`  │ Email:    ${cfg.ADMIN_EMAIL}`);
  console.log(`  │ Password: ${cfg.ADMIN_PASSWORD ? '(from ADMIN_PASSWORD in .env)' : pw}`);
  console.log('  │ Change it after your first sign-in.');
  console.log('  └──────────────────────────────────────────────\n');
}

const app = express();
if (cfg.TRUST_PROXY) app.set('trust proxy', 1);
app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      'default-src': ["'self'"],
      'script-src': ["'self'"],
      'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
      'img-src': ["'self'", 'data:', 'blob:', 'https:'],
      'connect-src': ["'self'"],
      'frame-src': ['https://www.google.com', 'https://maps.google.com'],
      'form-action': ["'self'"],
      'upgrade-insecure-requests': cfg.IS_PROD ? [] : null
    }
  },
  crossOriginEmbedderPolicy: false
}));
// One address per page: HTTPS (in production), single host name (matching SITE_URL), and no trailing slash — in one 301 hop
app.use((req, res, next) => {
  if (!['GET', 'HEAD'].includes(req.method)) return next();
  const host = req.get('host') || '', want = cfg.SITE_URL.replace(/^https?:\/\//, '');
  const isHttp = cfg.IS_PROD && /^https:\/\//i.test(cfg.SITE_URL) && req.protocol !== 'https';
  const badHost = want && host !== want && host.replace(/^www\./, '') === want.replace(/^www\./, '');
  const cleanPath = (!/^\/(admin|api|static|uploads)(\/|$)/.test(req.path) && /.\/$/.test(req.path))
    ? '/' + req.path.replace(/^[/\\]+|\/+$/g, '') : req.path;
  if (isHttp || badHost || cleanPath !== req.path) {
    const origin = (badHost || isHttp) && want ? cfg.SITE_URL : `${req.protocol}://${host}`;
    return res.redirect(301, origin + cleanPath + req.originalUrl.slice(req.path.length));
  }
  next();
});
app.use(['/admin', '/api'], (req, res, next) => { res.set('X-Robots-Tag', 'noindex, nofollow'); next(); });
app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '200kb' }));

// ---------- static files ----------
const cache = cfg.IS_PROD ? '7d' : 0;
app.use('/static', express.static(path.join(__dirname, 'public'), { maxAge: cache }));
app.use('/uploads', express.static(cfg.UPLOAD_DIR, {
  maxAge: cache,
  setHeaders: res => { res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox"); res.setHeader('X-Content-Type-Options', 'nosniff'); }
}));
app.get('/favicon.ico', (req, res) => {
  const f = db.settings().favicon;
  res.redirect(302, f || '/static/img/favicon.svg');
});

// ---------- admin panel (single page app + API) ----------
app.use('/api/admin', require('./src/routes/admin'));
app.use('/admin/assets', express.static(path.join(__dirname, 'admin'), { maxAge: cache, index: false }));
app.get('/admin/login', (req, res) => res.sendFile(path.join(__dirname, 'admin', 'login.html')));
app.get(['/admin', '/admin/*'], (req, res) => {
  if (!auth.currentUser(req)) return res.redirect('/admin/login');
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

// ---------- public site ----------
app.use('/api', require('./src/routes/api'));
app.use(locals);
app.use('/', require('./src/routes/public'));

app.use((req, res) => res.status(404).render('404', { pageTitle: 'Page not found', noindex: true }));
app.use((err, req, res, next) => {
  console.error(err);
  if (req.path.startsWith('/api/')) return res.status(500).json({ error: 'Something went wrong.' });
  res.status(500).send('Something went wrong. Please try again later.');
});

app.listen(cfg.PORT, () => {
  if (cfg.IS_PROD && !/^https:\/\/(?!localhost)/.test(cfg.SITE_URL)) console.warn('SEO warning: set SITE_URL in .env to the public address, e.g. https://tracenetwork.in');
  console.log(`Trace website running at http://localhost:${cfg.PORT}`);
  console.log(`Admin panel:            http://localhost:${cfg.PORT}/admin`);
});
