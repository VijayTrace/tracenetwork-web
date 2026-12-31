// Titles, descriptions, headings and structured data (JSON-LD) for the public pages.
// The text itself lives in src/seo-content.js. JSON-LD only repeats facts that are visible on the page.
const { PAGES, ITEMS } = require('./seo-content');
const FAQS = require('./faqs');
const { esc } = require('./icons');
const db = require('./db');
const { KIND, href, offerings, paras } = require('./helpers');
const partnersByName = names => { const live = db.sorted('partners', true).map(p => p.name); return (names || []).filter(n => live.includes(n)); };

// ---------- page text ----------
function page(path) {
  const p = PAGES[path] || {};
  const out = {};
  if (p.title) out.pageTitle = p.title;
  if (p.desc) out.pageDesc = p.desc;
  return { ...out, seo: { ...p, related: links(p.related) } };
}

// "solutions/networking" -> live link; items that are unpublished or removed are dropped.
function links(list) {
  return (list || []).map(([ref, text]) => {
    const [base, slug] = ref.split('/');
    if (!slug) return ref === 'zoho' && !db.settings().showZoho ? null : { href: '/' + ref, text };
    const kind = Object.keys(KIND).find(k => KIND[k].base === '/' + base);
    const item = kind && offerings(kind).find(x => x.slug === slug);
    return item ? { href: href(kind, item), text } : null;
  }).filter(Boolean);
}

// Questions for one page: `html` for the page, `text` (the same words) for the structured data.
// Sentences still marked [ADD DETAIL] are left out; links to unpublished pages become plain text.
function faqs(key) {
  return (FAQS[key] || []).map(([q, a]) => {
    const parts = a.replace(/\s*\[ADD DETAIL[^\]]*\]/g, '').trim().split(/(\[[^\]]+\]\([^)]+\))/).map(s => {
      const m = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/), to = m && links([[m[2], m[1]]])[0];
      return { text: m ? m[1] : s, html: to ? `<a href="${esc(to.href)}">${esc(m[1])}</a>` : esc(m ? m[1] : s) };
    });
    return { q, text: parts.map(p => p.text).join(''), html: parts.map(p => p.html).join('') };
  }).filter(f => f.text);
}

function item(kind, x, siteName) {
  const c = ITEMS[KIND[kind].base.slice(1) + '/' + x.slug] || {};
  const name = x.longName || x.name;
  return {
    pageTitle: x.seoTitle || c.title || `${name} | ${siteName}`,
    pageDesc: x.seoDescription || c.desc || x.description,
    faqs: faqs(KIND[kind].base.slice(1) + '/' + x.slug),
    seo: {
      ...c, h1: x.seoHeading || c.h1 || name, answer: c.answer || x.description,
      related: links(c.related), tech: partnersByName(c.tech)
    }
  };
}

function post(x, siteName) {
  const p = PAGES['/insights/' + x.slug], c = p && p.for === x.title ? p : {};
  return { pageTitle: x.seoTitle || c.title || `${x.title} | ${siteName}`, pageDesc: x.seoDescription || c.desc || x.excerpt };
}

// ---------- structured data ----------
const DAYS = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };
// "Mon – Sat, 9:30 AM – 6:30 PM" -> opening hours; any other wording is left out rather than guessed.
function hours(text) {
  const m = String(text || '').match(/^(\w{3})\w*\s*[–-]\s*(\w{3})\w*,\s*(\d{1,2}):(\d\d)\s*(AM|PM)\s*[–-]\s*(\d{1,2}):(\d\d)\s*(AM|PM)$/i);
  if (!m) return null;
  const keys = Object.keys(DAYS), a = keys.indexOf(m[1].toLowerCase()), b = keys.indexOf(m[2].toLowerCase());
  if (a < 0 || b < a) return null;
  const t = (h, mi, ap) => String((+h % 12) + (/pm/i.test(ap) ? 12 : 0)).padStart(2, '0') + ':' + mi;
  return { '@type': 'OpeningHoursSpecification', dayOfWeek: keys.slice(a, b + 1).map(k => DAYS[k]), opens: t(m[3], m[4], m[5]), closes: t(m[6], m[7], m[8]) };
}
// "…, Madhapur, Hyderabad, Telangana – 500081"
function address(text) {
  const m = String(text || '').replace(/\s+/g, ' ').trim().match(/^(.*),\s*([^,]+),\s*([^,–-]+?)\s*[–-]\s*(\d{6})$/);
  return m ? { '@type': 'PostalAddress', streetAddress: m[1], addressLocality: m[2], addressRegion: m[3], postalCode: m[4], addressCountry: 'IN' }
    : { '@type': 'PostalAddress', streetAddress: String(text || ''), addressCountry: 'IN' };
}

const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== '' && !(Array.isArray(v) && !v.length)));

const ORG_BASE = 'https://tracenetwork.in';
const ORG_URL = ORG_BASE + '/';
const ORG_ID = ORG_BASE + '/#organization';
const ORG_NAME = 'Trace Network & Engineering Pvt. Ltd.';
const ORG_LEGAL_NAME = 'Trace Network & Engineering Private Limited';
const ORG_ALT_NAME = 'Trace Network';
const FULL_ORG_PATHS = new Set(['/', '/about', '/contact']);
const SAME_AS_KEYS = [
  'linkedin', 'facebook', 'instagram', 'youtube', 'x',
  'googleBusinessProfile', 'crunchbase', 'wikipedia', 'wikidata',
  'designrush', 'goodfirms', 'indiamart', 'otherProfile'
];

function validHttpsUrl(raw) {
  const s = String(raw || '').trim();
  if (!s || /\s/.test(s) || !/^https:\/\//i.test(s)) return '';
  try {
    const u = new URL(s);
    if (u.protocol !== 'https:' || !u.hostname || !u.hostname.includes('.')) return '';
    return s;
  } catch { return ''; }
}

function buildSameAs(s) {
  const seen = new Set();
  const out = [];
  for (const k of SAME_AS_KEYS) {
    const u = validHttpsUrl(s[k]);
    if (!u) continue;
    const key = u.replace(/\/+$/, '').toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(u);
  }
  return out;
}

function orgAbs(u) {
  const v = String(u || '').trim();
  if (!v) return '';
  return /^https?:\/\//i.test(v) ? v : ORG_BASE + (v.startsWith('/') ? v : '/' + v);
}

function officeAddress(o) {
  return clean({
    '@type': 'PostalAddress',
    streetAddress: String(o.address || '').replace(/\s+/g, ' ').trim(),
    addressLocality: o.city,
    addressRegion: o.state,
    postalCode: o.pin,
    addressCountry: 'IN'
  });
}

function awardText(a) {
  const t = String(a.title || '').trim();
  if (!t) return '';
  const iss = String(a.issuer || '').trim();
  const head = iss && !t.toLowerCase().includes(iss.toLowerCase()) ? `${iss} ${t}` : t;
  return a.year ? `${head} (${a.year})` : head;
}

function buildKnowsAbout() {
  const seen = new Set();
  const out = [];
  for (const kind of ['solutions', 'services', 'aiSolutions']) {
    for (const x of offerings(kind)) {
      const label = String(x.longName || x.name || '').trim();
      const key = label.toLowerCase();
      if (!label || seen.has(key)) continue;
      seen.add(key);
      out.push(label);
    }
  }
  return out;
}

function buildAreaServed(officeList) {
  const seen = new Set();
  const out = [];
  for (const o of officeList) {
    const city = String(o.city || '').trim();
    const key = city.toLowerCase();
    if (!city || seen.has(key)) continue;
    seen.add(key);
    out.push({ '@type': 'City', name: city });
  }
  out.push({ '@type': 'Country', name: 'India' });
  return out;
}

function graph(L) {
  const { s, baseUrl: base, canonical, absUrl } = L;
  const org = ORG_ID;
  const normPath = String(L.path || '/').replace(/\/+$/, '') || '/';
  const isFullOrg = FULL_ORG_PATHS.has(normPath);
  const out = [];

  if (isFullOrg) {
    const officeList = Array.isArray(L.offices) ? L.offices : [];
    const head = L.headOffice || officeList.find(o => o.isHeadOffice) || officeList[0] || null;
    const otherOffices = officeList.filter(o => o !== head && !o.isHeadOffice);
    const subOffices = otherOffices.map(o => {
      const slug = String(o.city || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return clean({
        '@type': 'LocalBusiness',
        '@id': ORG_BASE + '/contact#office-' + slug,
        name: `${ORG_NAME} — ${o.city}`,
        url: ORG_BASE + '/contact#office-' + slug,
        telephone: o.phone || s.phone,
        email: o.email || s.email,
        address: officeAddress(o),
        hasMap: validHttpsUrl(o.mapUrl),
        openingHoursSpecification: hours(o.hours),
        parentOrganization: { '@id': org }
      });
    });
    const logoUrl = orgAbs(s.logo || '/static/img/Trace%20logo.png');
    const awardsList = db.sorted('awards', true).filter(a => a.type === 'Award').map(awardText).filter(Boolean);
    const knowsAbout = buildKnowsAbout();
    const sameAs = buildSameAs(s);
    out.push(clean({
      '@type': ['Organization', 'LocalBusiness'],
      '@id': org,
      name: ORG_NAME,
      legalName: ORG_LEGAL_NAME,
      alternateName: ORG_ALT_NAME,
      url: ORG_URL,
      logo: logoUrl,
      image: logoUrl,
      foundingDate: String(s.statSince || '2005'),
      email: (head && head.email) || s.email,
      telephone: (head && head.phone) || s.phone,
      address: head ? officeAddress(head) : address(s.address),
      hasMap: validHttpsUrl((head && head.mapUrl) || s.mapUrl),
      openingHoursSpecification: hours((head && head.hours) || s.hours),
      areaServed: buildAreaServed(officeList),
      department: subOffices.length ? subOffices : undefined,
      award: awardsList.length ? awardsList : undefined,
      knowsAbout: knowsAbout.length ? knowsAbout : undefined,
      sameAs: sameAs.length ? sameAs : undefined
    }));
  }

  if (normPath === '/') {
    out.push({ '@type': 'WebSite', '@id': ORG_BASE + '/#website', url: ORG_URL, name: ORG_NAME, alternateName: ORG_ALT_NAME, inLanguage: 'en-IN', publisher: { '@id': org } });
  }
  if (L.crumbs.length) {
    out.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ...L.crumbs].map(([name, path], i) => clean({ '@type': 'ListItem', position: i + 1, name, item: path ? base + path : canonical }))
    });
  }
  if (L.faqs.length) {
    out.push({ '@type': 'FAQPage', '@id': canonical + '#faq', mainEntity: L.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.text } })) });
  }
  L.ld.forEach(x => out.push(typeof x === 'function' ? x({ org, base, canonical, absUrl, s }) : x));

  if (!isFullOrg && !JSON.stringify(out).includes(org)) {
    out.push(clean({
      '@type': 'WebPage',
      '@id': canonical + '#webpage',
      url: canonical,
      name: L.pageTitle || s.metaTitle,
      inLanguage: 'en-IN',
      publisher: { '@id': org }
    }));
  }
  return { '@context': 'https://schema.org', '@graph': out };
}

const service = (name, type, description) => c => ({
  '@type': 'Service', '@id': c.canonical + '#service', name, serviceType: type, description, url: c.canonical,
  provider: { '@id': c.org }, areaServed: { '@type': 'City', name: 'Hyderabad' }
});
const article = x => c => clean({
  '@type': x.type === 'news' ? 'NewsArticle' : 'BlogPosting', '@id': c.canonical + '#article', headline: x.title.slice(0, 110), description: x.excerpt,
  mainEntityOfPage: c.canonical, inLanguage: 'en-IN', datePublished: x.date, articleSection: x.meta,
  image: x.image ? c.absUrl(x.image) : '', wordCount: paras(x.body).join(' ').split(/\s+/).filter(Boolean).length || null,
  author: { '@id': c.org }, publisher: { '@id': c.org }
});

module.exports = { page, item, faqs, post, graph, service, article };
