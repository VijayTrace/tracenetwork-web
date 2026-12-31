const express = require('express');
const db = require('../db');
const { hotspots, href, customLink, offerings, sideMenu, baseUrl, KIND, serviceOptions, paras } = require('../helpers');

const seo = require('../seo');
const { PAGE_TABS, MIN_TABS } = require('../navigation');
const { target } = require('../redirects');
const { TEXT_UPDATED } = require('../seo-content');
const EXTRA = require('../extra-pages');

const r = express.Router();
const P = col => db.sorted(col, true);
// Structured data is built when the page head renders, after the route has added its breadcrumb and page type.
r.use((req, res, next) => { res.locals.ldGraph = seo.graph; next(); });

const resolvePartnerHref = name => {
  const n = String(name || '').toLowerCase();
  if (n === 'zoho') return '/zoho';
  if (n === 'microsoft 365') return '/services/software-licensing-and-productivity';
  const p = EXTRA.partnerByName(name);
  return p ? '/partners/' + p.slug : '';
};

r.get('/', (req, res) => {
  const solutions = offerings('solutions');
  const allPartners = P('partners');
  const homePartners = allPartners
    .filter(p => p.showOnHomepage)
    .sort((a, b) => (Number(a.homeOrder) || 999) - (Number(b.homeOrder) || 999))
    .slice(0, 20);
  res.render('index', {
    faqs: seo.faqs('home'), slides: P('heroSlides'), solutions, services: offerings('services'), ai: offerings('aiSolutions'),
    spots: hotspots(solutions), floors: require('../floors'), leadership: EXTRA.LEADERSHIP,
    partnerHref: resolvePartnerHref,
    partners: homePartners, certs: P('certifications'), why: P('whyPoints'), industries: P('industries'),
    serviceOptions: serviceOptions(), preset: req.query.service || ''
  });
});

// Tabs for one page: only the parts it has content for
function pageTabs(item, text) {
  const has = { visual: true, what: true, included: (item.points || []).length, tech: (text.tech || []).length, who: text.who, problems: (text.problems || []).length, process: (text.process || []).length };
  return PAGE_TABS.map(t => ({ ...t, parts: t.parts.filter(p => has[p]) })).filter(t => t.parts.length);
}

function groupInsights(list) {
  return { events: list.filter(x => x.type === 'events'), blogs: list.filter(x => x.type === 'blogs'), news: list.filter(x => x.type === 'news') };
}

// Solutions / services / AI: one overview page each, plus a detail page per item
for (const kind of Object.keys(KIND)) {
  r.get(KIND[kind].base, (req, res, next) => {
    const list = offerings(kind);
    if (!list.length) return next();
    const { siteName } = res.locals.s, meta = KIND[kind];
    res.render('offerings', {
      kind, list, meta,
      pageTitle: `${meta.label} | ${siteName}`, ...seo.page(meta.base), crumbs: [[meta.label]], sideMenu: sideMenu(kind, meta.base),
      serviceOptions: serviceOptions(), preset: ''
    });
  });
  r.get(`${KIND[kind].base}/:slug`, (req, res, next) => {
    const list = offerings(kind);
    const item = list.find(x => x.slug === req.params.slug);
    if (!item) return next();
    const custom = customLink(kind, item);
    // Permanent for search engines, but not stored by browsers, because the link can be changed in the admin panel
    if (custom) return res.set('Cache-Control', 'no-cache').redirect(301, custom);
    const text = seo.item(kind, item, res.locals.s.siteName);
    const allCases = P('caseStudies');
    if (kind === 'solutions' && item.slug === 'cybersecurity') {
      const wantPartners = ['Sophos', 'Palo Alto Networks', 'GFI Software', 'Forcepoint', 'Safetica', 'ARCON', 'Cymmetri', 'Accops', 'Seceon', 'LogRhythm', 'Tenable', 'K7 Security'];
      const livePartners = P('partners');
      const securityPartners = wantPartners.map(name => {
        const hit = livePartners.find(p => p.name.toLowerCase() === name.toLowerCase());
        const hrefP = resolvePartnerHref(name);
        return hrefP ? { name, logo: hit ? hit.logo : '', href: hrefP } : null;
      }).filter(Boolean);
      const proofCase = allCases.find(c => Array.isArray(c.services) && c.services.includes('Cybersecurity')) || null;
      return res.render('cybersecurity', {
        kind, item, list, meta: KIND[kind], sideMenu: sideMenu(kind, href(kind, item)),
        ...text, securityPartners, proofCase,
        crumbs: [[KIND[kind].label, KIND[kind].base], [item.name]],
        ld: [seo.service(text.seo.h1, item.longName || item.name, text.seo.answer)],
        serviceOptions: serviceOptions(), preset: 'Cybersecurity'
      });
    }
    res.render('item', {
      kind, item, list, meta: KIND[kind], sideMenu: sideMenu(kind, href(kind, item)), tabs: pageTabs(item, text.seo), minTabs: MIN_TABS,
      ...text, hasCases: allCases.length > 0, casesHref: caseHrefForItem(kind, item.slug, allCases), ogImage: item.image,
      copilotRoles: item.slug === 'generative-ai-and-copilots' ? EXTRA.COPILOT_ROLES : [],
      subServices: EXTRA.subServicesOf(item.slug),
      crumbs: [[KIND[kind].label, KIND[kind].base], [item.name]],
      ld: [seo.service(text.seo.h1, item.longName || item.name, text.seo.answer)],
      serviceOptions: serviceOptions(), preset: item.longName || item.name
    });
  });
}

const CASE_FILTER_ORDER = [
  ['cybersecurity', 'Cybersecurity'],
  ['networking', 'Networking'],
  ['cloud-infrastructure', 'Cloud & Infrastructure'],
  ['microsoft-365', 'Microsoft 365'],
  ['zoho', 'Zoho'],
  ['ai', 'AI'],
  ['collaboration', 'Collaboration']
];
const caseFilterSlug = name => (CASE_FILTER_ORDER.find(([, label]) => label === name) || [])[0] || '';
const liveCaseFilters = cases => CASE_FILTER_ORDER.filter(([, label]) => cases.some(c => Array.isArray(c.services) && c.services.includes(label)));
const caseHrefForItem = (kind, slug, cases) => {
  const filters = liveCaseFilters(cases);
  const map = {
    cybersecurity: 'cybersecurity', 'security-audits': 'cybersecurity', vapt: 'cybersecurity', 'compliance-and-risk': 'cybersecurity',
    networking: 'networking',
    infrastructure: 'cloud-infrastructure',
    'software-licensing-and-productivity': 'microsoft-365',
    'zoho-solutions': 'zoho',
    collaboration: 'collaboration'
  };
  const key = kind === 'aiSolutions' ? 'ai' : map[slug];
  return key && filters.some(([s]) => s === key) ? '/case-studies?service=' + key : '/case-studies';
};

r.get('/zoho', (req, res, next) => {
  if (!res.locals.s.showZoho) return next();
  const apps = P('zohoApps');
  const cats = [];
  apps.forEach(a => { let c = cats.find(x => x.name === a.category); if (!c) cats.push(c = { name: a.category, color: a.color, apps: [] }); c.apps.push(a); });
  res.render('zoho', {
    ...seo.page('/zoho'), faqs: seo.faqs('zoho'), crumbs: [['Zoho Solutions']],
    twitterImage: true,
    ld: [c => ({ ...seo.service('Zoho Solutions', 'Zoho consulting, implementation, integration and support', res.locals.s.zohoLead)(c), areaServed: [{ '@type': 'City', name: 'Hyderabad' }, { '@type': 'Country', name: 'India' }] })],
    zsvc: P('zohoServices'), cats, apps,
    steps: P('zohoSteps')
  });
});

r.get('/insights', (req, res) => {
  const groups = groupInsights(P('insights'));
  const tab = ['events', 'blogs', 'news'].includes(req.query.tab) ? req.query.tab : 'events';
  const blogFilters = liveCaseFilters(groups.blogs);
  const raw = String(req.query.service || '').toLowerCase();
  const activeBlogFilter = blogFilters.some(([slug]) => slug === raw) ? raw : 'all';
  res.render('insights', {
    groups,
    tab,
    blogFilters: [['all', 'All'], ...blogFilters],
    activeBlogFilter,
    caseFilterSlug,
    ...seo.page('/insights'),
    crumbs: [['Events & Blogs']]
  });
});
r.get('/insights/:slug', (req, res, next) => {
  const list = P('insights');
  const post = list.find(x => x.slug === req.params.slug);
  if (!post) return next();
  res.render('insight', { post, more: list.filter(x => x.id !== post.id && x.type === post.type).slice(0, 3), ...seo.post(post, res.locals.s.siteName),
    ogImage: post.image, ogType: post.type === 'events' ? 'website' : 'article', ld: post.type === 'events' ? [] : [seo.article(post)],
    crumbs: [[post.type[0].toUpperCase() + post.type.slice(1), '/insights?tab=' + post.type], [post.title]] });
});

r.get('/services/:slug', (req, res, next) => {
  const x = EXTRA.EXTRA_SERVICES.find(i => i.slug === req.params.slug);
  if (!x) return next();
  const parentBase = x.parentSlug === 'compliance-and-risk' || x.parentSlug === 'software-licensing-and-productivity' ? '/services/' : '/solutions/';
  res.render('extra-item', {
    item: x, meta: { label: x.parentLabel },
    pageTitle: x.title, pageDesc: x.desc, ogImage: '',
    seo: { h1: x.h1, answer: x.answer },
    backLink: { href: parentBase + x.parentSlug, label: x.parentLabel },
    crumbs: [['Services', '/services'], [x.parentLabel, parentBase + x.parentSlug], [x.name]],
    ld: [seo.service(x.h1, x.name, x.answer)],
    serviceOptions: serviceOptions(), preset: x.name
  });
});

r.get('/partners', (req, res) => {
  res.render('partners', {
    partners: P('partners'),
    partnerHref: resolvePartnerHref,
    ...seo.page('/partners'),
    crumbs: [['Technology Partners']]
  });
});

r.get('/partners/:slug', (req, res, next) => {
  const p = EXTRA.PARTNERS.find(i => i.slug === req.params.slug);
  if (!p) return next();
  res.render('extra-item', {
    item: p, meta: { label: 'Technology Partner' },
    pageTitle: p.title, pageDesc: p.desc, ogImage: p.logo,
    seo: { h1: p.h1, answer: p.answer },
    backLink: { href: '/#partners', label: 'All technology partners' },
    crumbs: [['Partners', '/#partners'], [p.name]],
    ld: [seo.service(p.name, p.name + ' Solutions', p.answer)],
    serviceOptions: serviceOptions(), preset: p.name
  });
});

r.get('/about', (req, res) => {
  const allAwards = P('awards');
  const findImg = (year, needle) => {
    const n = needle.toLowerCase();
    const hit = allAwards.find(a => a.image && String(a.year || '').includes(String(year)) && a.title.toLowerCase().includes(n));
    return hit ? hit.image : '';
  };
  const awardTimeline = [
    { year: 2025, featured: true, recent: true, items: [{ title: 'Sophos Partner of the Year, India & SAARC', image: findImg(2025, 'partner of the year') || '/static/img/awards/sophos-partner-of-the-year-india-saarc.webp' }] },
    { year: 2024, recent: true, items: [{ title: 'Sophos Best Performing Partner', image: findImg(2024, 'best performing') }, { title: 'Aruba Best Partner', image: findImg(2024, 'aruba best partner') }] },
    { year: 2023, recent: true, items: [{ title: 'Sophos Best Solution Partner', image: findImg(2023, 'best solution') }, { title: 'Aruba Excellence Award', image: findImg(2023, 'excellence') }, { title: 'HPE Aruba Networking Core Champion', image: findImg(2023, 'core champion') }] },
    { year: 2022, recent: true, items: [{ title: 'HPE Aruba Accelerating Next', image: findImg(2022, 'accelerating next') }] },
    { year: 2020, recent: false, items: [{ title: 'Sophos Best Platinum Partner', image: findImg(2020, 'platinum') }, { title: 'Sophos Top Performer of the Region', image: findImg(2020, 'top performer') }] },
    { year: 2019, recent: false, items: [{ title: 'Sophos Best Top Performing Partner', image: findImg(2019, 'top performing') }] },
    { year: 2018, recent: false, items: [{ title: 'Sophos Best Solution Partner', image: findImg(2018, 'best solution') }, { title: 'Sophos Best Performing Partner', image: findImg(2018, 'best performing') }] },
    { year: 2017, recent: false, items: [{ title: 'Sophos Best Solution Partner', image: findImg(2017, 'best solution') }] },
    { year: 2016, recent: false, items: [{ title: 'Sophos Best Solution Partner', image: findImg(2016, 'best solution') }] },
    { year: 2015, recent: false, items: [{ title: 'Sophos Highest Achiever Business Partner', image: findImg(2015, 'highest achiever') }] }
  ];
  const allCases = P('caseStudies');
  const pickIds = ['f9dcbb57e8a20928', '01e472c1bda91fc9', 'b626b598c7de9989'];
  const selectedCases = pickIds.map(id => allCases.find(c => c.id === id)).filter(Boolean);
  const partners = P('partners');
  const aboutPartners = partners.filter(p => p.logo || p.name.toLowerCase() === 'zoho').slice(0, 12);
  res.render('about', {
    ...seo.page('/about'),
    crumbs: [['About']],
    awardTimeline,
    selectedCases,
    aboutPartners,
    ld: [c => ({ '@type': 'AboutPage', '@id': c.canonical + '#aboutpage', url: c.canonical, name: 'About Trace Network', mainEntity: { '@id': c.org }, inLanguage: 'en-IN' })]
  });
});

r.get('/careers', (req, res) => res.render('careers', { jobs: P('careers'), ...seo.page('/careers'), crumbs: [['Careers']], serviceOptions: serviceOptions(), preset: 'Careers' }));
r.get('/case-studies', (req, res) => {
  const cases = P('caseStudies');
  const serviceFilters = liveCaseFilters(cases);
  const raw = String(req.query.service || '').toLowerCase();
  const activeFilter = serviceFilters.some(([slug]) => slug === raw) ? raw : 'all';
  const filtersWithAll = [['all', 'All'], ...serviceFilters];
  res.render('cases', {
    cases,
    testimonials: EXTRA.TESTIMONIALS,
    serviceFilters: filtersWithAll,
    activeFilter,
    caseFilterSlug,
    ...seo.page('/case-studies'),
    crumbs: [['Case studies']]
  });
});
r.get('/awards', (req, res) => res.render('awards', { awards: P('awards'), ...seo.page('/awards'), crumbs: [['Awards & Accreditations']], serviceOptions: serviceOptions() }));
r.get('/contact', (req, res) => res.render('contact', { ...seo.page('/contact'), crumbs: [['Contact']], serviceOptions: serviceOptions(), preset: req.query.service || '', sent: req.query.sent === '1' }));
r.get('/privacy-policy', (req, res) => res.render('legal', { title: 'Privacy Policy', ...seo.page('/privacy-policy'), crumbs: [['Privacy Policy']], body: paras(res.locals.s.privacyPolicy) }));
r.get('/terms', (req, res) => res.render('legal', { title: 'Terms & Conditions', ...seo.page('/terms'), crumbs: [['Terms & Conditions']], body: paras(res.locals.s.terms) }));

// Search engines and AI assistants that look pages up for people: allowed, except admin and API addresses.
const SEARCH_BOTS = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot'];
// Bots that collect content for AI training or similar use: blocked, exactly as on the previous tracenetwork.in site.
// GPTBot, ClaudeBot and Google-Extended are the owner's decision: remove a name here to allow it.
const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Claude-Web', 'anthropic-ai', 'CCBot', 'Bytespider', 'Amazonbot', 'Applebot-Extended', 'Diffbot'];
r.get('/robots.txt', (req, res) => {
  const names = list => list.map(b => `User-agent: ${b}`).join('\n');
  res.type('text/plain').send(`${names([...SEARCH_BOTS, '*'])}\nAllow: /\nDisallow: /admin\nDisallow: /api\n\n${names(TRAINING_BOTS)}\nDisallow: /\n\nSitemap: ${baseUrl(req)}/sitemap.xml\n`);
});
// Built from the published content, so it is always current: new, hidden and deleted items need no manual change.
r.get('/sitemap.xml', (req, res) => {
  const b = baseUrl(req), day = v => String(v || '').slice(0, 10), latest = (...d) => d.map(day).sort().pop();
  const posts = P('insights'), cases = P('caseStudies'), jobs = P('careers');
  const newest = (list, ...more) => latest(...list.map(x => x.updatedAt), ...more);
  const urls = [['/', TEXT_UPDATED], ['/about', TEXT_UPDATED]];
  Object.keys(KIND).forEach(k => {
    const list = offerings(k);
    if (!list.length) return;
    urls.push([KIND[k].base, newest(list, TEXT_UPDATED)]);
    list.filter(x => !customLink(k, x)).forEach(x => urls.push([href(k, x), latest(x.updatedAt, TEXT_UPDATED)]));
  });
  if (res.locals.s.showZoho) urls.push(['/zoho', newest([...P('zohoApps'), ...P('zohoServices'), ...P('zohoSteps')], TEXT_UPDATED)]);
  if (cases.length) urls.push(['/case-studies', newest(cases)]); // listed once there is something to read
  if (P('awards').length) urls.push(['/awards', newest(P('awards'))]);
  urls.push(['/insights', newest(posts, TEXT_UPDATED)]);
  posts.forEach(x => urls.push(['/insights/' + encodeURIComponent(x.slug), day(x.updatedAt)]));
  urls.push(['/careers', newest(jobs, TEXT_UPDATED)], ['/contact', TEXT_UPDATED], ['/privacy-policy'], ['/terms']);
  urls.push(['/partners', TEXT_UPDATED]);
  EXTRA.PARTNERS.forEach(p => urls.push(['/partners/' + p.slug, TEXT_UPDATED]));
  EXTRA.EXTRA_SERVICES.forEach(x => urls.push(['/services/' + x.slug, TEXT_UPDATED]));
  const row = ([u, d]) => `  <url>\n    <loc>${b}${u}</loc>\n${d ? `    <lastmod>${d}</lastmod>\n` : ''}  </url>`;
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(row).join('\n')}\n</urlset>\n`);
});

// Addresses of the previous website: 301 to the matching page
r.get('*', (req, res, next) => { const t = target(req.path); return t ? res.redirect(301, t) : next(); });

module.exports = r;
