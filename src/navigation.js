// One shared place for the site's sections: used by the header menu, breadcrumbs, side menu and page tabs.
// The pages inside a section (name, icon, link, order) come from Admin > Solutions / Services / AI Solutions,
// so a page added there appears in the header menu, side menu, breadcrumb and sitemap by itself.

const KIND = {
  solutions: { base: '/solutions', label: 'Solutions', blurb: 'Secure, high-performance technology across your entire estate.', heading: 'solutionsHeading' },
  services: { base: '/services', label: 'Services', blurb: 'Expert services that assess, protect and run your environment.', heading: 'servicesHeading' },
  aiSolutions: { base: '/ai-solutions', label: 'AI Solutions', blurb: 'Infrastructure, cloud, security and labs for the AI era.', heading: 'aiHeading' }
};

// Side menu cards on the pages of each section, in order. A section that is not listed has no side menu.
// Switched off for now; for example { solutions: ['solutions'] } shows the Solutions card on Solutions pages.
const SIDE_CARDS = {};

// Tabs on Solutions, Services and AI Solutions pages. `parts` are the blocks of views/partials/item-part.ejs;
// a tab is shown only when the page has content for at least one of its parts.
const PAGE_TABS = [
  { id: 'overview', label: 'Overview', icon: 'file', parts: ['visual', 'what'] },
  { id: 'features', label: 'Key Features', icon: 'layers', parts: ['included', 'tech'] },
  { id: 'use-cases', label: 'Use Cases', icon: 'users', parts: ['who', 'problems'] },
  { id: 'process', label: 'Process', icon: 'gear', parts: ['process'] }
];
const MIN_TABS = 3; // with fewer, the content is shown without a tab bar

module.exports = { KIND, SIDE_CARDS, PAGE_TABS, MIN_TABS };
