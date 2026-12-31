// Content model. The admin panel builds every form and list from this file,
// and the API validates input against it. Add a field here and it appears in the admin.
const { ICON_NAMES } = require('./icons');

const ART_NAMES = ['shield', 'topo', 'rack', 'radar', 'collab', 'neural', 'chip', 'cloud', 'globe'];
const DIAGRAM_SPOTS = ['', 'security', 'racks', 'network', 'desk', 'monitor'];

const CASE_SERVICES = ['Cybersecurity', 'Networking', 'Cloud & Infrastructure', 'Microsoft 365', 'Zoho', 'AI', 'Collaboration'];

const F = {
  text: (name, label, o = {}) => ({ name, label, type: 'text', ...o }),
  area: (name, label, o = {}) => ({ name, label, type: 'textarea', ...o }),
  long: (name, label, o = {}) => ({ name, label, type: 'longtext', ...o }),
  list: (name, label, o = {}) => ({ name, label, type: 'list', help: 'One item per line', ...o }),
  icon: (o = {}) => ({ name: 'icon', label: 'Icon', type: 'icon', options: ICON_NAMES, required: true, default: 'spark', ...o }),
  art: (o = {}) => ({ name: 'art', label: 'Illustration', type: 'select', options: ART_NAMES, required: true, default: 'topo', ...o }),
  image: (name, label, o = {}) => ({ name, label, type: 'image', ...o }),
  url: (name, label, o = {}) => ({ name, label, type: 'url', ...o }),
  num: (name, label, o = {}) => ({ name, label, type: 'number', ...o }),
  sel: (name, label, options, o = {}) => ({ name, label, type: 'select', options, ...o }),
  color: (name, label, o = {}) => ({ name, label, type: 'color', ...o }),
  bool: (name, label, o = {}) => ({ name, label, type: 'checkbox', ...o }),
  date: (name, label, o = {}) => ({ name, label, type: 'date', ...o })
};

// Page copy with a built-in default: leaving the field empty restores the default text.
const copy = (name, label, def) => F.text(name, label, { default: def, help: 'Leave empty to use the default text.' });

// How the page appears in Google results. Empty = built-in text from src/seo-content.js
const SEO_FIELDS = [
  F.text('seoTitle', 'Google title (optional)', { max: 70, help: 'About 50–60 characters. Empty = built-in text.' }),
  F.area('seoDescription', 'Google description (optional)', { max: 200, help: 'About 140–160 characters. Empty = built-in text.' })
];

const offering = (extra = []) => [
  F.text('name', 'Name', { required: true }),
  F.text('slug', 'URL slug', { help: 'Left empty = generated from the name. Used in the page address.' }),
  F.text('longName', 'Full name (optional)', { help: 'e.g. "Vulnerability Assessment & Penetration Testing" for VAPT' }),
  F.icon(),
  F.art(),
  F.text('shortDesc', 'Short description (menu)', { required: true, max: 80 }),
  F.area('description', 'Description (cards)', { required: true }),
  F.list('points', 'Key points / features', { required: true }),
  F.long('body', 'Detail page content', { help: 'Shown on the item’s own page. Blank line = new paragraph.' }),
  F.image('image', 'Detail page image (optional)'),
  F.url('customUrl', 'Custom page link (optional)', { help: 'e.g. /zoho. Menus and cards open this page instead of the standard detail page.' }),
  F.text('seoHeading', 'Page main heading (optional)', { help: 'Say what you offer and where, e.g. “VAPT Services in Hyderabad”. Empty = built-in text.' }),
  ...SEO_FIELDS,
  ...extra
];

const COLLECTIONS = [
  { key: 'heroSlides', label: 'Hero slides', singular: 'Slide', group: 'Homepage', title: 'title', list: ['label'],
    fields: [
      F.text('title', 'Headline', { required: true }),
      F.area('subtitle', 'Supporting text', { required: true }),
      F.text('label', 'Short label (slide dots)', { required: true, max: 40 })
    ] },
  { key: 'solutions', label: 'Solutions', singular: 'Solution', group: 'Offerings', title: 'name', list: ['shortDesc'], slug: true,
    fields: offering([F.sel('diagramSpot', 'Position on hero diagram', DIAGRAM_SPOTS, { help: 'Where the label sits on the isometric hero drawing (one solution per spot).' })]) },
  { key: 'services', label: 'Services', singular: 'Service', group: 'Offerings', title: 'name', list: ['shortDesc'], slug: true, fields: offering() },
  { key: 'aiSolutions', label: 'AI Solutions', singular: 'AI solution', group: 'Offerings', title: 'name', list: ['shortDesc'], slug: true, fields: offering() },

  { key: 'whyPoints', label: 'Why choose us', singular: 'Point', group: 'Company', title: 'title',
    fields: [F.icon(), F.text('title', 'Title', { required: true }), F.area('description', 'Description', { required: true })] },
  { key: 'industries', label: 'Industries', singular: 'Industry', group: 'Company', title: 'name',
    fields: [
      F.text('name', 'Industry name', { required: true }), F.icon({ default: 'building', required: false }),
      F.text('proof', 'Large proof figure or phrase', { help: 'e.g. 30,000+ or Audit-ready' }),
      F.bool('isWord', 'Word proof (smaller display size than numbers)', { default: false }),
      F.text('proofLabel', 'Proof label'),
      F.area('problem', 'The problem'),
      F.area('solution', 'What we do'),
      F.text('ctaLabel', 'Link label (e.g. Read the case study)'),
      F.url('ctaHref', 'Link URL'),
      F.area('description', 'Short info (optional)'),
      F.list('points', 'How we can help (optional)')
    ] },
  { key: 'caseStudies', label: 'Case studies', singular: 'Case study', group: 'Company', title: 'title', list: ['client', 'industry'], toggle: true,
    fields: [
      F.text('title', 'Title', { required: true }), F.text('client', 'Client name'), F.text('industry', 'Industry'),
      { name: 'services', label: 'Services', type: 'multiselect', options: CASE_SERVICES, help: 'Select every service used in this project.' },
      F.image('image', 'Image'), F.area('challenge', 'Challenge', { required: true }), F.area('solution', 'Solution', { required: true }),
      F.area('outcome', 'Outcome', { required: true })
    ] },
  { key: 'awards', label: 'Awards & accreditations', singular: 'Award', group: 'Company', title: 'title', list: ['type', 'issuer', 'year'], toggle: true,
    fields: [F.text('title', 'Title', { required: true }), F.sel('type', 'Type', ['Award', 'Certification'], { required: true, default: 'Award', help: 'Awards and team certifications are shown in separate groups on the Awards page.' }), F.text('issuer', 'Issued by'), F.text('year', 'Year'), F.image('image', 'Logo / certificate image'), F.area('description', 'Description')] },
  { key: 'offices', label: 'Offices', singular: 'Office', group: 'Company', title: 'city', list: ['state', 'pin', 'phone'], toggle: true,
    fields: [
      F.text('city', 'City', { required: true }),
      F.text('state', 'State', { required: true }),
      F.bool('isHeadOffice', 'Head office'),
      F.area('address', 'Address', { required: true }),
      F.text('pin', 'PIN code', { max: 12 }),
      F.text('phone', 'Phone'),
      F.text('email', 'Email'),
      F.text('hours', 'Opening hours (optional)'),
      F.url('mapUrl', 'Google Maps link (optional)'),
      F.image('image', 'Office photo (optional)'),
      F.area('supports', 'What this office supports')
    ] },
  { key: 'careers', label: 'Careers', singular: 'Job opening', group: 'Company', title: 'title', list: ['location', 'type'], toggle: true,
    fields: [
      F.text('title', 'Job title', { required: true }), F.text('department', 'Department'),
      F.text('location', 'Location', { required: true, default: 'Hyderabad' }),
      F.sel('type', 'Employment type', ['Full-time', 'Part-time', 'Contract', 'Internship'], { required: true, default: 'Full-time' }),
      F.text('experience', 'Experience', { help: 'e.g. 2–4 years' }),
      F.area('description', 'Description', { required: true }), F.list('requirements', 'Requirements')
    ] },

  { key: 'partners', label: 'Technology partners', singular: 'Partner', group: 'Partners & training', title: 'name', list: ['showOnHomepage', 'homeOrder', 'url'], toggle: true,
    fields: [
      F.text('name', 'Partner name', { required: true }),
      F.image('logo', 'Logo (name shows if empty)'),
      F.url('url', 'Website'),
      F.bool('showOnHomepage', 'Show on homepage', { default: false }),
      F.num('homeOrder', 'Homepage order (1–20)', { help: 'Controls order on the homepage Technology Partners section (max 20).' })
    ] },
  { key: 'certifications', label: 'Certification & training', singular: 'Training track', group: 'Partners & training', title: 'title', list: ['brand'], toggle: true,
    fields: [
      // "section" splits the form into titled blocks that follow the website layout
      F.image('certImage', 'Certificate photo', { section: 'On the card', help: 'Shown at the top of the card and large in the pop-up. PNG, JPG or WebP, up to 5 MB. Until you add one, the vendor logo is shown.' }),
      F.text('brand', 'Vendor / brand', { required: true, help: 'Same name as a technology partner = that partner’s logo is used automatically.' }), F.text('title', 'Certification title', { required: true }),
      F.area('description', 'Description', { required: true }),
      F.image('logo', 'Vendor logo (optional)', { help: 'Replaces the vendor name tag, and the partner logo when there is no certificate photo.' }),
      F.list('topics', 'Course outline / topics', { required: true, section: 'In the “View Certification Details” pop-up' }),
      F.text('duration', 'Duration', { help: 'e.g. 5 days' }), F.text('mode', 'Mode', { help: 'e.g. Classroom / Online' }), F.text('fee', 'Fee (optional)')
    ] },

  { key: 'insights', label: 'Events, blogs & news', singular: 'Post', group: 'Events & blogs', title: 'title', list: ['type', 'date'], slug: 'title',
    fields: [
      F.sel('type', 'Type', ['events', 'blogs', 'news'], { required: true, default: 'blogs' }),
      { name: 'services', label: 'Services (for Blogs filter)', type: 'multiselect', options: CASE_SERVICES, help: 'Used by the service filter on the Blogs tab.' },
      F.text('title', 'Title', { required: true }), F.text('slug', 'URL slug', { help: 'Left empty = generated from the title' }),
      F.text('meta', 'Label line', { help: 'e.g. "Webinar · 12 Jan 2027" or "Security"' }), F.date('date', 'Date'),
      F.art({ required: false }), F.image('image', 'Cover image (optional, replaces illustration)'),
      F.area('excerpt', 'Excerpt', { required: true }), F.long('body', 'Full content', { help: 'Blank line = new paragraph' }),
      F.url('registerUrl', 'Registration link (events)'),
      ...SEO_FIELDS
    ] },

  { key: 'zohoServices', label: 'Zoho services', singular: 'Zoho service', group: 'Zoho', title: 'name',
    fields: [F.text('name', 'Name', { required: true }), F.icon(), F.area('description', 'Description', { required: true }), F.list('points', 'What is included', { required: true })] },
  { key: 'zohoApps', label: 'Zoho applications', singular: 'Zoho app', group: 'Zoho', title: 'name', list: ['category'],
    fields: [
      F.text('name', 'App name', { required: true, help: 'e.g. Zoho CRM' }), F.text('abbreviation', 'Tile letters', { required: true, max: 4 }),
      F.text('category', 'Category', { required: true, help: 'Apps with the same category are grouped in one tab' }),
      F.color('color', 'Tile colour', { required: true, default: '#226DB4' }),
      F.area('description', 'Description', { required: true }), F.list('features', 'Key features', { required: true }), F.list('benefits', 'Business benefits')
    ] },
  { key: 'zohoWhy', label: 'Zoho – why Trace', singular: 'Point', group: 'Zoho', title: 'title',
    fields: [F.icon(), F.text('title', 'Title', { required: true }), F.area('description', 'Description', { required: true })] },
  { key: 'zohoSteps', label: 'Zoho – process steps', singular: 'Step', group: 'Zoho', title: 'name',
    fields: [F.text('name', 'Step name', { required: true }), F.icon(), F.area('description', 'Description', { required: true }), F.text('output', 'Output / deliverable')] },

  { key: 'chatbotRules', label: 'Chatbot answers', singular: 'Answer', group: 'Site', title: 'keywords',
    fields: [F.text('keywords', 'Trigger keywords', { required: true, help: 'Comma separated, e.g. vapt, pen test, vulnerability' }), F.area('reply', 'Reply', { required: true })] }
];

const SETTINGS = [
  { group: 'General', fields: [
    F.text('siteName', 'Short company name', { required: true }),
    F.text('legalName', 'Legal company name', { required: true }),
    F.text('tagline', 'Tagline'),
    F.image('logo', 'Logo (header)', { help: 'PNG/SVG, transparent background. ~ 380×130 px works well.' }),
    F.image('logoFooter', 'Logo (footer, dark background)', { help: 'Leave empty to use the header logo' }),
    F.image('favicon', 'Favicon')
  ] },
  { group: 'Contact', fields: [
    F.text('email', 'Email', { required: true }),
    F.text('phone', 'Phone (display)', { required: true }),
    F.text('whatsapp', 'WhatsApp number', { required: true, help: 'Digits with country code, no + or spaces, e.g. 919000314411' }),
    F.area('address', 'Head office address', { required: true }),
    F.url('mapUrl', 'Google Maps directions link'),
    F.num('mapLat', 'Office latitude (3D map)', { help: 'Decimal degrees, e.g. 17.4507773. Leave empty to show the map illustration.' }),
    F.num('mapLng', 'Office longitude (3D map)', { help: 'Decimal degrees, e.g. 78.3919787. Leave empty to show the map illustration.' }),
    F.image('buildingPhoto', 'Building photo (3D map popup)', { help: 'Shown inside the 3D map pin card only when uploaded.' }),
    F.url('mapEmbed', 'Google Maps embed URL (optional)', { help: 'From Google Maps › Share › Embed a map › copy only the src="…" URL' }),
    F.text('hours', 'Office hours')
  ] },
  { group: 'Company', fields: [
    F.area('profile', 'Company profile', { required: true }),
    F.text('aboutHeading', 'About heading', { required: true }),
    F.num('statYears', 'Years of experience', { required: true }),
    F.num('statSince', 'Serving since (year)', { required: true }),
    F.num('cpMilestoneYear', 'Timeline milestone year', { default: 2025 }),
    F.text('cpMilestoneLabel', 'Timeline milestone text', { default: 'AI introduced' }),
    F.text('cpHeading', 'Enterprise panel heading', { required: true, default: 'Built for enterprise' }),
    F.area('cpSub', 'Enterprise panel text', { required: true, default: 'Security, networks and cloud for finance, healthcare, education and government.' }),
    F.text('cpStat1Num', 'Figure 1 number', { required: true, default: '30,000+' }),
    F.text('cpStat1Label', 'Figure 1 label', { required: true, default: 'users on one campus network' }),
    F.url('cpStat1Href', 'Figure 1 link', { default: '/case-studies#cs-f9dcbb57e8a20928' }),
    F.text('cpStat2Num', 'Figure 2 number', { required: true, default: '5,000+' }),
    F.text('cpStat2Label', 'Figure 2 label', { required: true, default: 'users onboarded to Microsoft 365 for one enterprise (client-reported)' }),
    F.url('cpStat2Href', 'Figure 2 link', { default: '/case-studies#cs-01e472c1bda91fc9' }),
    F.text('cpStat3Num', 'Figure 3 number', { required: true, default: '24x7' }),
    F.text('cpStat3Label', 'Figure 3 label', { required: true, default: 'network and security monitoring' }),
    F.url('cpStat3Href', 'Figure 3 link', { default: '/services/managed-services' }),
    F.text('cpStat4Num', 'Figure 4 number', { required: true, default: '40+' }),
    F.text('cpStat4Label', 'Figure 4 label', { required: true, default: 'technology partners' }),
    F.url('cpStat4Href', 'Figure 4 link', { default: '/#partners' }),
    F.area('footerBlurb', 'Footer text', { required: true }),
    F.url('linkedin', 'LinkedIn URL', { help: 'Optional full https:// company profile URL for schema sameAs.' }),
    F.url('facebook', 'Facebook URL'),
    F.url('instagram', 'Instagram URL'),
    F.url('youtube', 'YouTube URL'),
    F.url('x', 'X (Twitter) URL'),
    F.url('googleBusinessProfile', 'Google Business Profile URL'),
    F.url('crunchbase', 'Crunchbase URL'),
    F.url('wikipedia', 'Wikipedia URL'),
    F.url('wikidata', 'Wikidata URL'),
    F.url('designrush', 'DesignRush URL'),
    F.url('goodfirms', 'GoodFirms URL'),
    F.url('indiamart', 'IndiaMART URL'),
    F.url('otherProfile', 'Other profile URL')
  ] },
  { group: 'About page', fields: [
    F.text('aboutHeroH1', 'Opening heading (H1)', { default: 'Enterprise IT, built and supported by one accountable team.' }),
    F.area('aboutHeroText', 'Opening text', { default: 'Trace Network & Engineering Pvt. Ltd. is a Hyderabad-headquartered technology company, in business since 2005. We design, implement and support networks, cybersecurity, cloud, AI and business software.' }),
    F.text('aboutStatement', 'About statement', { default: 'One team, from first design to daily support.' }),
    F.long('aboutStory', 'About paragraphs', { default: "Large organisations need networks, security and cloud that work together and stay available. Since 2005, our certified engineers have designed, implemented and supported these systems for education, finance, healthcare, government, technology and pharmaceutical organisations.\n\nWe start with the problem: a system that fails, an audit that raises difficult questions or growth that has outrun the network. We assess what exists, keep sound equipment where possible and take responsibility from design to daily support." }),
    F.text('aboutPillar1Title', 'Key pillar 1 heading', { default: 'End to end' }),
    F.text('aboutPillar1Text', 'Key pillar 1 text', { default: 'Design, implementation and support from one team' }),
    F.url('aboutPillar1Href', 'Key pillar 1 link', { default: '#how-we-work' }),
    F.text('aboutPillar2Title', 'Key pillar 2 heading', { default: 'Always on' }),
    F.text('aboutPillar2Text', 'Key pillar 2 text', { default: '24x7 network and security monitoring' }),
    F.url('aboutPillar2Href', 'Key pillar 2 link', { default: '/services/managed-services' }),
    F.text('aboutPillar3Title', 'Key pillar 3 heading', { default: 'Certified' }),
    F.text('aboutPillar3Text', 'Key pillar 3 text', { default: 'ISO 27001-certified security processes' }),
    F.url('aboutPillar3Href', 'Key pillar 3 link', { default: '#certifications' }),
    F.text('aboutPillar4Title', 'Key pillar 4 heading', { default: 'Award-winning' }),
    F.text('aboutPillar4Text', 'Key pillar 4 text', { default: 'Sophos Partner of the Year 2025, India & SAARC' }),
    F.url('aboutPillar4Href', 'Key pillar 4 link', { default: '#awards' }),
    F.bool('aboutFounderApproved', 'Show founder message (approved)', { default: false, help: 'Draft is saved below and stays hidden on /about until approved here.' }),
    F.long('aboutFounderMessage', 'Founder message (draft)'),
    F.text('aboutFounderName', 'Founder name', { default: 'Suresh Babu Nissankara' }),
    F.text('aboutFounderRole', 'Founder role', { default: 'Founder and Managing Director' }),
    F.image('aboutFounderPhoto', 'Founder portrait photo (optional — initials shown if empty)'),
    F.text('aboutPromise1', 'Promise 1', { default: 'Clear advice: recommendations based on your risk, users and budget.' }),
    F.text('aboutPromise2', 'Promise 2', { default: 'Dependable delivery: agreed stages, tested changes and proper handover.' }),
    F.text('aboutPromise3', 'Promise 3', { default: 'Support people can reach: monitoring, maintenance and improvement after launch.' }),
    F.text('aboutCultureHeading', 'People & culture heading', { default: 'Skilled people stay with the problem' }),
    F.area('aboutCultureText', 'People & culture text', { default: 'Our people grow through mentoring, certification support, hands-on SOC and NOC labs and an annual learning allowance.' }),
    F.image('aboutTeamPhoto', 'Team photo (optional — text only if empty)'),
    F.text('aboutClosingHeading', 'Closing heading', { default: 'What needs fixing first?' }),
    F.text('aboutClosingText', 'Closing text', { default: 'Tell us the problem. An engineer will suggest the right next step.' })
  ] },
  { group: 'Homepage', fields: [
    F.text('heroTag', 'Hero kicker', { required: true }),
    F.text('heroProof', 'Hero proof line', { default: 'Enterprise IT since 2005 | ISO 27001-certified processes | Sophos Partner of the Year 2025, India & SAARC' }),
    F.text('solutionsHeading', 'Solutions heading', { required: true }),
    F.text('servicesHeading', 'Services heading', { required: true }),
    F.text('aiHeading', 'AI section heading', { required: true }),
    F.text('aiSub', 'AI section sub-heading'),
    F.text('partnersHeading', 'Partners heading', { required: true }),
    F.text('partnersSub', 'Partners sub-heading'),
    F.text('trainingHeading', 'Training heading', { required: true }),
    F.text('trainingSub', 'Training sub-heading'),
    F.text('contactHeading', 'Contact heading', { required: true }),
    F.text('contactSub', 'Contact sub-heading'),
    F.url('marketplaceUrl', 'Marketplace link (optional)'),
    F.bool('showZoho', 'Show Zoho Solutions page'),
    F.bool('showChatbot', 'Show chatbot'),
    F.text('chatGreeting', 'Chatbot greeting')
  ] },
  { group: 'Zoho page', fields: [
    F.text('zohoTitle', 'Main heading (H1)', { required: true }),
    F.area('zohoLead', 'Sub-heading', { required: true }),
    copy('zohoServicesHeading', 'Services heading', 'Our Zoho Services'),
    copy('zohoServicesSub', 'Services sub-heading', 'Services that take you from first conversation to a well-run Zoho environment.'),
    copy('zohoWhyHeading', 'Why us heading', 'About Trace'),
    copy('zohoProcessHeading', 'Process heading', 'Our implementation process.'),
    copy('zohoProcessSub', 'Process sub-heading', 'Clear stages, from understanding your business to optimising after go-live.'),
    copy('zohoFormHeading', 'Consultation heading', 'Request a free Zoho consultation.'),
    copy('zohoFormSub', 'Consultation text', 'Tell us about your business and the applications you are considering. A Trace Zoho specialist will get back to you.')
  ] },
  { group: 'Page text', fields: [
    copy('whyHeading', 'Why choose us heading', 'Why choose Trace'),
    copy('industriesHeading', 'Industries heading', 'Industries we serve'),
    copy('awardsHeading', 'Awards heading', 'Awards & Accreditations'),
    copy('awardsSub', 'Awards intro', 'Recognition Trace has received from technology partners, and the certifications our team holds in networking and cybersecurity.'),
    copy('casesHeading', 'Case studies heading', 'Enterprise projects, proven in practice.'),
    copy('casesSub', 'Case studies intro', 'See the problem, what we did and the result, across security, networks, cloud and business software.'),
    copy('careersHeading', 'Careers heading', 'IT & Cybersecurity Careers in Hyderabad'),
    copy('careersSub', 'Careers intro', 'Join a team that designs, secures and supports technology for businesses across industries.'),
    copy('insightsHeading', 'Events & blogs heading', 'IT & Cybersecurity Events, Blogs & News'),
    copy('insightsSub', 'Events & blogs intro', 'Workshops, engineering notes and company updates.')
  ] },
  { group: 'SEO', fields: [
    F.text('metaTitle', 'Default page title', { required: true }),
    F.area('metaDescription', 'Meta description', { required: true, max: 300 }),
    F.text('googleSiteVerification', 'Google Search Console verification code', { help: 'Only the content value from the verification meta tag. Added to the homepage only when filled.' })
  ] },
  { group: 'Legal pages', fields: [
    F.long('privacyPolicy', 'Privacy policy', { required: true }),
    F.long('terms', 'Terms & conditions', { required: true })
  ] },
  { group: 'Notifications', fields: [
    F.text('notifyEmail', 'Send new enquiries to (email)', { help: 'Needs SMTP settings in the .env file. Comma separate several addresses.' })
  ] }
];

const ENQUIRY_STATUSES = ['new', 'contacted', 'qualified', 'closed', 'spam'];

const slugify = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'item';

function coerce(field, v) {
  switch (field.type) {
    case 'multiselect': {
      const arr = Array.isArray(v) ? v : (v ? [v] : []);
      return arr.map(x => String(x).trim()).filter(x => (field.options || []).includes(x));
    }
    case 'list':
      if (Array.isArray(v)) return v.map(x => String(x).trim()).filter(Boolean).slice(0, 50);
      return String(v ?? '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 50);
    case 'number': { if (v === '' || v == null) return null; const n = Number(v); return Number.isFinite(n) ? n : null; }
    case 'checkbox': return v === true || v === 'true' || v === 'on' || v === 1 || v === '1';
    case 'select': case 'icon': { const s = String(v ?? ''); return field.options.includes(s) ? s : (field.default ?? ''); }
    case 'color': { const s = String(v ?? ''); return /^#[0-9a-f]{6}$/i.test(s) ? s : (field.default || '#226DB4'); }
    case 'url': case 'image': {
      const s = String(v ?? '').trim();
      if (!s) return '';
      if (field.type === 'image' && s.startsWith('/uploads/')) return s;
      return /^https?:\/\//i.test(s) || s.startsWith('/') ? s.slice(0, 2000) : '';
    }
    default: return String(v ?? '').trim().slice(0, field.type === 'longtext' ? 50000 : field.type === 'textarea' ? 5000 : (field.max || 500));
  }
}

function validate(fields, input) {
  const out = {}; const errors = {};
  for (const f of fields) {
    const v = coerce(f, input[f.name]);
    out[f.name] = v;
    const empty = v === '' || v == null || (Array.isArray(v) && !v.length);
    if (f.required && empty) errors[f.name] = `${f.label} is required.`;
    if (f.max && typeof v === 'string' && v.length > f.max) errors[f.name] = `${f.label} must be at most ${f.max} characters.`;
  }
  return { data: out, errors };
}

const getCollection = key => COLLECTIONS.find(c => c.key === key);
const settingsFields = () => SETTINGS.flatMap(g => g.fields);

module.exports = { COLLECTIONS, SETTINGS, ART_NAMES, DIAGRAM_SPOTS, ENQUIRY_STATUSES, getCollection, settingsFields, validate, slugify };
