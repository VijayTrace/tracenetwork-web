// Addresses of the previous tracenetwork.in website -> matching page on this one (permanent 301).
// Checked only when no current page matches, so a live page always wins. Compare in lower case.
const SEC = '/solutions/cybersecurity', NET = '/solutions/networking', INF = '/solutions/infrastructure', VIS = '/solutions/visibility',
  COL = '/solutions/collaboration', MAN = '/services/managed-services', VAPT = '/services/vapt', GRC = '/services/compliance-and-risk';

const EXACT = {
  '/index.html': '/', '/company-profile': '/#about', '/awards&accreditations': '/awards', '/industries': '/#industries', '/industries-details': '/#industries',
  '/work-with-us': '/careers', '/contact-us': '/contact', '/partners': '/#partners', '/certificate': '/#training',
  '/events': '/insights?tab=events', '/blogs': '/insights?tab=blogs', '/news': '/insights?tab=news',
  '/advancedthreat': SEC, '/cloudsecurity': SEC, '/accesssecurity': SEC, '/datasolutions': SEC, '/data-security/it-asset-management': VIS,
  '/wireless-access-points': NET, '/cloud': INF, '/noc': MAN, '/fms': MAN, '/iso': GRC, '/grc': GRC, '/security-audits': '/services/security-audits',
  '/software-licensing-productivity-solutions': '/services/software-licensing-and-productivity', '/professional-services': '/services/professional-services', '/integration': '/services/professional-services',
  '/network-penetration-testing': VAPT, '/web-application-security-testing': VAPT, '/mobile-applications-security-testing': VAPT, '/cloud-penetration-testing': VAPT, '/secure-code-review': VAPT
};
// Whole sections, including pages below them
const SECTIONS = {
  '/network-security': SEC, '/data-security': SEC, '/access-security': SEC, '/networking': NET, '/infrastructure': INF, '/it-infrastructure': INF,
  '/visibility': VIS, '/collaboration': COL, '/security-testing': VAPT
};

function target(path) {
  let p = path.toLowerCase();
  try { p = decodeURIComponent(p); } catch (e) { /* keep as is */ }
  p = p.replace(/\/+$/, '') || '/';
  if (EXACT[p]) return EXACT[p];
  const s = Object.keys(SECTIONS).find(k => p === k || p.startsWith(k + '/'));
  return s ? SECTIONS[s] : null;
}

module.exports = { target, EXACT, SECTIONS };
