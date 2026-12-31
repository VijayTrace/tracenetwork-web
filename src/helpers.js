// Helpers available inside every EJS view, plus the data loader for public pages.
const db = require('./db');
const { icon, esc } = require('./icons');
const { settingsFields } = require('./schema');
const { SITE_URL } = require('./config');
const { KIND, SIDE_CARDS } = require('./navigation');

const paras = text => String(text || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
const attr = v => esc(typeof v === 'string' ? v : JSON.stringify(v));
const art = (k, o = {}, cls = '') => `<div class="art ${esc(cls)}" data-art="${esc(k)}" data-o="${attr(o)}" aria-hidden="true"></div>`;
const json = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
const fmtDate = d => { if (!d) return ''; const x = new Date(d); return isNaN(x) ? '' : x.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
const telHref = p => 'tel:' + String(p || '').replace(/[^\d+]/g, '');

// Isometric projection used by the Template 8 hero drawing (must match public/js/art.js)
const ISO = (U, V, Z = 0) => [500 + U * 0.866 - V * 0.866, 542 - U * 0.5 - V * 0.5 - Z];
const SPOTS = { security: [400, 400, 108], racks: [357, 136, 140], network: [141, 378, 60], desk: [260, 260, 70], monitor: [112, 121, 104] };
function hotspots(solutions) {
  const used = new Set();
  return solutions.filter(s => s.diagramSpot && SPOTS[s.diagramSpot] && !used.has(s.diagramSpot) && used.add(s.diagramSpot))
    .map(s => { const [u, v, h] = SPOTS[s.diagramSpot]; const p = ISO(u, v, h); return { s, left: (p[0] / 10).toFixed(2), top: ((p[1] - 22) / 6.2).toFixed(2) }; });
}

const detailPath = (kind, item) => `${KIND[kind].base}/${encodeURIComponent(item.slug)}`;
// An item with a custom page link (e.g. Zoho Solutions -> /zoho) links there instead of its detail page.
const customLink = (kind, item) => (item.customUrl && item.customUrl !== detailPath(kind, item) ? item.customUrl : '');
const href = (kind, item) => customLink(kind, item) || detailPath(kind, item);
const isZohoPage = url => /^\/zoho(?:[/?#]|$)/.test(url || '');
// Published solutions / services / AI items. Links to the Zoho page are hidden while that page is switched off.
const offerings = kind => db.sorted(kind, true).filter(x => db.settings().showZoho || !isZohoPage(x.customUrl));

// Menu rows of one section, shared by the header menu and the side menu.
const menuItems = kind => offerings(kind).map(x => ({ label: x.name, href: href(kind, x), icon: x.icon, d: x.shortDesc }));
// Side menu of a page: the cards of its section, with the current page marked.
function sideMenu(kind, path) {
  const cards = (SIDE_CARDS[kind] || []).map(k => ({ label: KIND[k].label, href: KIND[k].base, active: KIND[k].base === path, items: menuItems(k).map(x => ({ ...x, active: x.href === path })) })).filter(c => c.items.length);
  if (!cards.length) return null;
  return { cards, current: cards.flatMap(c => c.items).find(x => x.active) || { label: 'All ' + KIND[kind].label.toLowerCase(), icon: 'layers' } };
}

const COPY_DEFAULTS = settingsFields().filter(f => f.type === 'text' && f.default);
function siteSettings() {
  const s = { ...db.settings() };
  COPY_DEFAULTS.forEach(f => { if (!s[f.name]) s[f.name] = f.default; });
  return s;
}
// A localhost SITE_URL (the .env default) is ignored on a real domain, so it can never end up in canonical links or the sitemap.
const isLocal = h => /^(https?:\/\/)?(localhost|127\.0\.0\.1)(:|\/|$)/i.test(h || '');
const baseUrl = req => (SITE_URL && (!isLocal(SITE_URL) || isLocal(req.get('host'))) ? SITE_URL : `${req.protocol}://${req.get('host')}`);

function serviceOptions() {
  const S = offerings('solutions').map(x => x.name);
  const services = offerings('services');
  const V = services.map(x => x.longName || x.name);
  const A = offerings('aiSolutions').map(x => x.name);
  const extra = ['Certification & Training'];
  if (db.settings().showZoho && !services.some(x => isZohoPage(x.customUrl))) extra.push('Zoho Solutions');
  return [...S, ...V, ...A, ...extra, 'Careers', 'Other'];
}

function buildNav(s) {
  const nav = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about', blurb: 'Who we are, how we work and why organisations choose ' + (s.siteName || 'us') + ' as their technology partner.', items: [
      { label: 'About Trace Network', href: '/about', icon: 'building', d: 'Enterprise IT company since ' + (s.statSince || '2005') },
      { label: 'Awards & Accreditations', href: '/awards', icon: 'award', d: 'Recognition and partner accreditations' },
      { label: 'Case Studies', href: '/case-studies', icon: 'file', d: 'Projects and outcomes' },
      { label: 'Industries', href: '/#industries', icon: 'factory', d: 'Sectors we serve' },
      { label: 'Careers', href: '/careers', icon: 'userplus', d: 'Open roles and work with us' },
      { label: 'Contact Us', href: '/contact', icon: 'mail', d: 'Talk to our team' }] },
    { label: 'Solutions', href: KIND.solutions.base, blurb: KIND.solutions.blurb, items: menuItems('solutions') },
    { label: 'Services', href: KIND.services.base, blurb: KIND.services.blurb, items: menuItems('services') }
  ];
  nav.push(
    { label: 'Events & Blogs', href: '/insights', blurb: 'Workshops, ideas and announcements from the team.', items: [
      { label: 'Events', href: '/insights?tab=events', icon: 'calendar', d: 'Webinars and workshops' },
      { label: 'Blogs', href: '/insights?tab=blogs', icon: 'pen', d: 'Ideas from our engineers' },
      { label: 'News', href: '/insights?tab=news', icon: 'news', d: 'Company announcements' }] },
    { label: 'Partners', href: '/#partners' },
    { label: 'Training', href: '/#training' },
    { label: 'AI Solutions', cta: true, href: KIND.aiSolutions.base, blurb: KIND.aiSolutions.blurb, items: menuItems('aiSolutions') }
  );
  nav.forEach(n => { if (n.items && !n.items.length) delete n.items; });
  return nav;
}

function locals(req, res, next) {
  const s = siteSettings();
  const base = baseUrl(req);
  const offices = db.sorted('offices', true);
  const headOffice = offices.find(o => o.isHeadOffice) || offices[0] || null;
  Object.assign(res.locals, {
    s, icon, esc, paras, art, json, fmtDate, telHref, href, KIND,
    offices, headOffice,
    nav: buildNav(s),
    footer: {
      sol: offerings('solutions'), svc: offerings('services'), ai: offerings('aiSolutions')
    },
    chat: s.showChatbot ? { greeting: s.chatGreeting, rules: db.sorted('chatbotRules', true).map(r => ({ k: r.keywords.split(',').map(x => x.trim().toLowerCase()).filter(Boolean), r: r.reply })) } : null,
    path: req.path,
    baseUrl: base,
    canonical: base + req.path.toLowerCase(),
    absUrl: u => (/^https?:/i.test(u) ? u : base + u),
    noindex: false, sideMenu: null, crumbs: [], ld: [], faqs: [], ogImage: '', ogType: 'website',
    year: new Date().getFullYear(),
    pageTitle: s.metaTitle, pageDesc: s.metaDescription
  });
  next();
}

module.exports = { locals, paras, art, json, hotspots, href, customLink, offerings, sideMenu, baseUrl, KIND, serviceOptions, fmtDate };
