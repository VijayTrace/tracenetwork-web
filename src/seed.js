// Starting content for a fresh install (taken from Template 8). Everything here is editable in the admin panel.
const crypto = require('crypto');
const { slugify } = require('./schema');

const id = () => crypto.randomBytes(8).toString('hex');
const T = new Date().toISOString();
const col = (arr) => arr.map((x, i) => ({ id: id(), order: i + 1, published: true, createdAt: T, updatedAt: T, ...x }));
const withSlug = arr => arr.map(x => ({ slug: slugify(x.name), ...x }));

const solutions = withSlug([
  { name: 'Cybersecurity', icon: 'shield', art: 'shield', diagramSpot: 'security', shortDesc: 'Protect endpoints, networks and cloud', description: 'Layered protection across endpoints, networks, email and cloud, designed and tuned around how your business actually runs.', points: ['Next-generation firewalls and endpoint protection', 'Email and web security', 'SIEM, XDR and threat response'] },
  { name: 'Networking', icon: 'network', art: 'topo', diagramSpot: 'network', shortDesc: 'Wired, wireless and SD-WAN', description: 'Wired, wireless and SD-WAN networks engineered for speed, segmentation and uptime across every site.', points: ['Campus and branch switching', 'Enterprise Wi-Fi', 'SD-WAN and network access control'] },
  { name: 'Infrastructure', icon: 'server', art: 'rack', diagramSpot: 'racks', shortDesc: 'Compute, storage and backup', description: 'Compute, storage, hyperconverged and backup platforms that scale with your workloads, on-premise or hybrid.', points: ['Servers and storage', 'Hyperconverged infrastructure', 'Backup and disaster recovery'] },
  { name: 'Visibility', icon: 'eye', art: 'radar', diagramSpot: 'monitor', shortDesc: 'Monitoring and analytics', description: 'Monitoring and analytics that show what is happening across your network and applications before users notice.', points: ['Network and application monitoring', 'Log management and analytics', 'Vulnerability and exposure insight'] },
  { name: 'Collaboration', icon: 'video', art: 'collab', diagramSpot: 'desk', shortDesc: 'Video, voice and productivity', description: 'Video, voice and productivity platforms that keep distributed teams connected, productive and secure.', points: ['Video conferencing', 'Unified communications', 'Productivity suites'] }
]);

const services = withSlug([
  { name: 'Managed Services', icon: 'activity', art: 'topo', shortDesc: 'Monitoring, maintenance and support', description: 'Ongoing monitoring, maintenance and support of your IT estate under a clearly defined service agreement.', points: ['Proactive monitoring', 'Patch and change management', 'Service desk support'] },
  { name: 'Security Audits', icon: 'search', art: 'neural', shortDesc: 'Posture and configuration reviews', description: 'Structured reviews of your security posture, configurations and policies against recognised frameworks.', points: ['Configuration reviews', 'Policy and process assessment', 'Prioritised findings report'] },
  { name: 'Compliance & Risk', icon: 'clip', art: 'shield', shortDesc: 'Standards, gaps and roadmaps', description: 'Gap assessments and remediation roadmaps aligned to the regulatory and industry standards you answer to.', points: ['Gap assessment', 'Risk register and treatment plans', 'Audit readiness support'] },
  { name: 'Software Licensing & Productivity', icon: 'key', art: 'collab', shortDesc: 'Microsoft 365 and more', description: 'Right-sized licensing for Microsoft 365 and other platforms, with deployment and adoption support.', points: ['Licence advisory', 'Deployment and migration', 'Renewals management'] },
  { name: 'VAPT', longName: 'Vulnerability Assessment & Penetration Testing', icon: 'target', art: 'radar', shortDesc: 'Vulnerability assessment and pen testing', description: 'Vulnerability Assessment and Penetration Testing that finds exploitable weaknesses before attackers do.', points: ['External and internal testing', 'Web and application testing', 'Remediation guidance and retest'] },
  { name: 'Professional Services', icon: 'brief', art: 'rack', shortDesc: 'Design, deployment and migration', description: 'Design, deployment, migration and integration delivered by experienced engineers.', points: ['Architecture and design', 'Implementation and migration', 'Health checks and optimisation'] },
  { name: 'Zoho Solutions', longName: 'Zoho Solutions – End-to-End Implementation', icon: 'apps', art: 'collab', customUrl: '/zoho', shortDesc: 'Consulting to ongoing support', description: 'End-to-end Zoho delivery: consulting, implementation, customisation, integration, migration, automation, training and support.', points: ['Consulting and implementation', 'Customisation, integration and migration', 'Automation, training and support'] }
]);

const aiSolutions = withSlug([
  { name: 'AI Infrastructure', icon: 'cpu', art: 'chip', shortDesc: 'Compute for training and inference', description: 'GPU-ready compute, storage and networking designed for training and inference workloads.', points: ['GPU servers and accelerators', 'High-throughput storage', 'Low-latency fabric networking'] },
  { name: 'AI Cloud', icon: 'cloud', art: 'cloud', shortDesc: 'Run and scale AI workloads', description: 'Hybrid and cloud platforms to run, scale and govern AI workloads securely.', points: ['Hybrid AI platforms', 'Workload orchestration', 'Cost and usage governance'] },
  { name: 'AI Security', icon: 'scan', art: 'shield', shortDesc: 'Secure models and data', description: 'Protection for models, data pipelines and AI-enabled endpoints against emerging threats.', points: ['Data protection for AI', 'Model and API access control', 'AI usage policy and monitoring'] },
  { name: 'AI Labs', icon: 'flask', art: 'neural', shortDesc: 'Prototype and evaluate use cases', description: 'Hands-on environments to prototype and evaluate AI use cases before you commit.', points: ['Proof-of-concept environments', 'Use-case workshops', 'Evaluation and sizing'] },
  { name: 'AI Automations', icon: 'zap', art: 'topo', shortDesc: 'Automate workflows and business processes', description: 'Intelligent workflow automation that eliminates repetitive tasks, connects systems and accelerates operations across teams.', points: ['End-to-end workflow and process automation', 'Document processing and data extraction', 'System integrations across CRM, ERP and IT tools'] },
  { name: 'AI Agents', icon: 'spark', art: 'neural', shortDesc: 'Autonomous agents for support and ops', description: 'Custom AI agents that reason over your business data, trigger actions across apps and assist customers and teams 24/7.', points: ['Customer support and internal helpdesk agents', 'Multi-step task execution with human-in-the-loop', 'Tool and API integration with enterprise guardrails'] },
  { name: 'Generative AI & Copilots', icon: 'chat', art: 'collab', shortDesc: 'Enterprise copilots and knowledge bots', description: 'Private generative AI assistants and enterprise copilots grounded in your internal documents, policies and knowledge bases.', points: ['RAG-powered enterprise knowledge assistants', 'Microsoft 365 and Zoho AI copilot enablement', 'Role-based access and source citation'] }
]);

const ZC = { r: '#E42527', g: '#089949', b: '#226DB4', y: '#E8A40C' };
const zcat = [
  ['Sales & Marketing', ZC.r, ['One view of every lead and customer', 'Faster follow-ups through automation'], [
    ['Zoho CRM', 'CRM', 'Manage leads, deals and customer relationships across the whole sales cycle.', ['Lead, contact and deal pipelines', 'Sales workflows and assignment rules', 'Reports, dashboards and forecasting']],
    ['Zoho Campaigns', 'CA', 'Design, send and track email marketing campaigns.', ['Email templates and editor', 'Audience lists and segmentation', 'Campaign performance reports']],
    ['Zoho SalesIQ', 'SQ', 'Live chat and visitor tracking to engage website visitors in real time.', ['Live chat and chatbots', 'Website visitor tracking', 'Lead scoring']],
    ['Zoho Forms', 'FO', 'Build online forms to collect data and route it into your workflows.', ['Drag-and-drop form builder', 'Approvals and conditional logic', 'Push entries into CRM and other apps']]]],
  ['Customer Support', ZC.g, ['Faster, more consistent responses', 'Full customer context for every agent'], [
    ['Zoho Desk', 'DE', 'Help desk software to manage customer tickets across channels.', ['Multichannel ticketing', 'SLAs, assignment and automation', 'Knowledge base and self-service portal']],
    ['Zoho Assist', 'AS', 'Remote support and unattended access for customers and staff devices.', ['Remote support sessions', 'Unattended device access', 'Session logs and reports']]]],
  ['Finance & Inventory', ZC.b, ['Accurate books with less manual entry', 'Stock and invoices that stay in sync'], [
    ['Zoho Books', 'BO', 'Online accounting for invoicing, expenses, banking and financial reporting.', ['Invoices, quotes and payments', 'Bank feeds and reconciliation', 'Financial statements and reports']],
    ['Zoho Inventory', 'IN', 'Track stock, orders and fulfilment across warehouses and sales channels.', ['Multi-warehouse stock control', 'Sales and purchase orders', 'Serial and batch tracking']],
    ['Zoho Expense', 'EX', 'Capture receipts, manage expense reports and reimburse employees.', ['Receipt capture', 'Policies and approval flows', 'Reimbursement tracking']],
    ['Zoho Billing', 'BI', 'Recurring and subscription billing with automated invoicing.', ['Plans, add-ons and coupons', 'Recurring invoices', 'Payment reminders and dunning']]]],
  ['Human Resources', ZC.y, ['Less HR paperwork', 'Self-service for employees and managers'], [
    ['Zoho People', 'PE', 'HR management for employee records, attendance, leave and performance.', ['Employee database', 'Attendance and leave', 'Performance and self-service']],
    ['Zoho Recruit', 'RE', 'Applicant tracking to source, screen and hire candidates.', ['Job openings and career pages', 'Candidate pipelines', 'Interview scheduling']],
    ['Zoho Payroll', 'PA', 'Payroll processing with salary components, payslips and statutory deductions.', ['Salary structures', 'Payslips and payouts', 'Statutory deductions and reports']]]],
  ['Development & Automation', ZC.b, ['Apps built around your exact process', 'Data and workflows connected end to end'], [
    ['Zoho Creator', 'CR', 'Low-code platform to build custom business applications.', ['Drag-and-drop app builder', 'Deluge scripting', 'Web and mobile apps']],
    ['Zoho Flow', 'FL', 'Connect apps and automate workflows across Zoho and third-party tools.', ['Pre-built connectors', 'Triggers and multi-step flows', 'Monitoring and logs']],
    ['Zoho Analytics', 'AN', 'Business intelligence: reports and dashboards across your data sources.', ['Data connectors', 'Interactive dashboards', 'Scheduled and shared reports']]]],
  ['Collaboration & Productivity', ZC.g, ['Teams working from one secure workspace', 'Less time chasing files and updates'], [
    ['Zoho Workplace', 'WP', 'An integrated suite for email, documents, chat and meetings.', ['Mail, docs and file storage', 'Team chat and meetings', 'Central administration']],
    ['Zoho Projects', 'PR', 'Plan, track and deliver projects with tasks, timelines and collaboration.', ['Tasks and milestones', 'Gantt charts and timesheets', 'Issue tracking']],
    ['Zoho Mail', 'MA', 'Secure business email hosting on your own domain.', ['Custom domain email', 'Admin controls and policies', 'Calendar and contacts']],
    ['Zoho WorkDrive', 'WD', 'Team file storage, sharing and collaboration.', ['Team folders', 'Granular sharing permissions', 'Version history']]]],
  ['Complete Business Management', ZC.r, ['One licence across departments', 'A connected platform for the whole business'], [
    ['Zoho One', 'ONE', 'Zoho’s suite of business applications brought together under one licence.', ['Sales, finance, HR and operations apps', 'Unified administration and single sign-on', 'Built-in integrations across apps']]]]
];
const zohoApps = zcat.flatMap(([category, color, benefits, apps]) => apps.map(([name, abbreviation, description, features]) => ({ name, abbreviation, category, color, description, features, benefits })));

module.exports = function seed() {
  return {
    version: 1,
    settings: {
      siteName: 'Trace Network',
      legalName: 'Trace Network & Engineering Pvt Ltd',
      tagline: 'Securing Today. Engineering Tomorrow.',
      logo: '', logoFooter: '', favicon: '',
      email: 'connect@tracenetwork.in',
      phone: '90003 14411',
      whatsapp: '919000314411',
      address: 'Flat No. 101 and 102, Plot No. 809, Venkoti Building, near 100 Ft Road, Ayyappa Society, Madhapur, Hyderabad, Telangana 500081',
      mapUrl: 'https://maps.app.goo.gl/AmK3hzMGiGkuMDZk9',
      mapLat: 17.4507773,
      mapLng: 78.3919787,
      buildingPhoto: '',
      mapEmbed: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s17.4507773,78.3919787!6i17',
      hours: 'Mon – Sat, 9:30 AM – 6:30 PM',
      profile: 'Trace Network & Engineering Pvt Ltd is an award-winning Indian IT and cybersecurity company in business since 2005, serving enterprises and institutions. With over 80 people, 20+ certified technical experts and ISO 27001-certified processes, we partner with 40+ technology manufacturers across Hyderabad, Bengaluru, Chennai, Vijayawada and Visakhapatnam.',
      aboutHeading: 'Built on two decades of engineering.',
      statYears: 21, statSince: 2005,
      cpHeading: 'Built for enterprise',
      cpSub: 'Security, networks and cloud for finance, healthcare, education and government.',
      cpStat1Num: '30,000+', cpStat1Label: 'users on one campus network', cpStat1Href: '/case-studies#cs-f9dcbb57e8a20928',
      cpStat2Num: '5,000+', cpStat2Label: 'users onboarded to Microsoft 365 for one enterprise (client-reported)', cpStat2Href: '/case-studies#cs-01e472c1bda91fc9',
      cpStat3Num: '24x7', cpStat3Label: 'network and security monitoring', cpStat3Href: '/services/managed-services',
      cpStat4Num: '40+', cpStat4Label: 'technology partners', cpStat4Href: '/#partners',
      heroProof: 'Enterprise IT since 2005 | ISO 27001-certified processes | Sophos Partner of the Year 2025, India & SAARC',
      footerBlurb: 'Award-winning Indian IT and cybersecurity company in business since 2005, serving enterprises and institutions with 80+ people, 40+ technology manufacturers and ISO 27001-certified processes across five offices in India.',
      heroTag: 'IT Solutions & Cybersecurity Company in Hyderabad',
      solutionsHeading: 'Five systems, drawn to fit together.',
      servicesHeading: 'Services, specified.',
      aiHeading: 'Building the Future with Intelligent Technology.',
      aiSub: 'From AI-ready infrastructure to autonomous agents and intelligent automation.',
      partnersHeading: 'Technology partners',
      partnersSub: 'We work with leading technology vendors to design, deliver and support complete solutions.',
      trainingHeading: 'Certification & training',
      trainingSub: 'Training tracks for engineers preparing for leading vendor certifications.',
      contactHeading: 'Let’s talk about your next project',
      contactSub: 'Tell us what you are planning. A Trace specialist will get back to you.',
      marketplaceUrl: 'https://firewall-store.com/',
      showZoho: true, showChatbot: true,
      chatGreeting: 'Hi, I’m the Trace assistant. Ask about solutions, VAPT, training or how to reach us.',
      zohoTitle: 'Zoho Solutions Built Around Your Business',
      zohoLead: 'We help businesses in Hyderabad and across India choose, set up, connect and support the right Zoho apps.',
      linkedin: '', facebook: '', instagram: '', youtube: '', x: '',
      googleBusinessProfile: '', crunchbase: '', wikipedia: '', wikidata: '',
      designrush: 'https://www.designrush.com/agency/profile/trace-network-engineering-pvt-ltd',
      goodfirms: 'https://www.goodfirms.co/company/trace-network-engineering-pvt-ltd',
      indiamart: 'https://www.indiamart.com/tracenetwork-engineering/',
      otherProfile: '',
      metaTitle: 'IT Solutions & Cybersecurity Company in Hyderabad | Trace',
      metaDescription: 'Trace Network & Engineering is an IT solutions company in Hyderabad for cybersecurity, networking, infrastructure, managed services, VAPT, Zoho and AI.',
      privacyPolicy: 'This privacy policy explains how Trace Network & Engineering Pvt. Ltd. collects and uses information submitted through this website.\n\nInformation you submit through our forms (name, company, email, phone and message) is used only to respond to your enquiry and is not sold to third parties.\n\nReplace this text with your approved privacy policy from the admin panel (Settings › Legal pages).',
      terms: 'By using this website you agree to these terms.\n\nReplace this text with your approved terms & conditions from the admin panel (Settings › Legal pages).',
      notifyEmail: ''
    },
    collections: {
      heroSlides: col([
        { title: 'Securing Today. Engineering Tomorrow.', subtitle: 'Empowering enterprises with secure, intelligent, and scalable technology solutions.', label: 'Securing today' },
        { title: 'Since 2005. One Trusted Partner.', subtitle: 'Two decades of designing, securing and supporting enterprise IT, from first network to AI-ready infrastructure.', label: 'One trusted partner' },
        { title: 'Enterprises & Institutions Trust Trace.', subtitle: 'Growing teams and large enterprises rely on Trace to keep their technology secure, available and moving forward.', label: 'Trusted across India' },
        { title: 'Networks Built for Tomorrow, Delivered Today.', subtitle: 'Wired, wireless and SD-WAN networks engineered for performance, segmentation and scale.', label: 'Networks for tomorrow' },
        { title: 'Stop Breaches Before They Start.', subtitle: 'Layered security, continuous visibility and expert testing that close gaps before attackers find them.', label: 'Stop breaches' }
      ]),
      solutions: col(solutions),
      services: col(services),
      aiSolutions: col(aiSolutions),
      whyPoints: col([
        { icon: 'layers', title: 'End-to-end delivery', description: 'Design, deployment and ongoing support from one accountable team.' },
        { icon: 'shieldc', title: 'Security built in', description: 'Every network, platform and service is engineered with protection in mind.' },
        { icon: 'handshake', title: 'Leading vendor partners', description: 'Solutions built on technologies from the industry’s most trusted brands.' },
        { icon: 'pin', title: 'Rooted in Hyderabad', description: 'A local team that knows your business and can be on site when it matters.' }
      ]),
      industries: col([
        { name: 'Banking & financial services', icon: 'bank', description: 'Banks, lenders and financial firms handle sensitive customer data, need systems that stay available and must be ready for audits. We help protect that data, connect branches securely and keep records in order.', points: ['Firewalls, endpoint and email security', 'Secure links between branches with SD-WAN', 'VAPT, security audits and audit readiness support', 'Log management, backup and disaster recovery'] },
        { name: 'Healthcare', icon: 'hospital', description: 'Hospitals, clinics and diagnostic centres depend on fast access to patient information at all hours. We help keep records private, Wi-Fi dependable and important systems recoverable if something goes wrong.', points: ['Protection for patient data and devices', 'Reliable Wi-Fi across wards and departments', 'Backup and disaster recovery', 'Monitoring to find problems early'] },
        { name: 'Manufacturing', icon: 'factory', description: 'Factories need networks that keep working across shop floors, warehouses and offices. We help connect sites, separate production systems from office traffic and reduce the risk of downtime.', points: ['Wired and wireless networks for plants and warehouses', 'Network segmentation for production systems', 'Servers, storage and backup', 'Managed IT support across sites'] },
        { name: 'Education', icon: 'grad', description: 'Schools, colleges and universities support many users and devices on one campus. We help provide steady Wi-Fi, safer internet access and classrooms equipped for online and hybrid learning.', points: ['Campus Wi-Fi and network design', 'Web security and access control', 'Video conferencing for classrooms', 'Email and productivity software licensing'] },
        { name: 'Government & public sector', icon: 'building', description: 'Public sector organisations need secure, well-documented systems that serve many users and last for years. We help plan, deploy and support IT with security and clear records from the start.', points: ['Network and data centre infrastructure', 'Security audits and gap assessments', 'Monitoring and log management', 'Documentation and handover for every project'] },
        { name: 'IT & ITeS', icon: 'monitor', description: 'Technology and service companies rely on uptime, secure remote access and proof of good security for their customers. We help teams scale their systems and prepare for customer security reviews.', points: ['Secure access for remote and hybrid teams', 'VAPT for networks and applications', 'Hyperconverged, cloud and AI infrastructure', 'Compliance and risk support'] },
        { name: 'Retail', icon: 'cart', description: 'Retailers run many locations that all need working billing, internet and stock systems. We help connect stores to head office, protect payment and customer data, and bring sales and service into one view.', points: ['SD-WAN and Wi-Fi for stores', 'Network and endpoint security', 'Zoho apps for sales, stock and customer support', 'Remote monitoring and IT support'] },
        { name: 'Pharma & life sciences', icon: 'flask', description: 'Pharma and research organisations must protect valuable data and keep reliable records. We help secure research and production systems, control who can reach them and keep information recoverable.', points: ['Data protection and access control', 'Network segmentation for labs and plants', 'Storage, backup and disaster recovery', 'Compliance gap assessments and risk registers'] }
      ]),
      caseStudies: [],
      awards: col([
        { title: 'Sophos Partner of the Year – India & SAARC', type: 'Award', issuer: 'Sophos', year: '2025', image: '/static/img/awards/sophos-partner-of-the-year-india-saarc.webp', description: '' },
        { title: 'Aruba Best Partner', type: 'Award', issuer: 'Aruba', year: '2024', image: '', description: '' },
        { title: 'Aruba Excellence Award', type: 'Award', issuer: 'Aruba', year: '2023', image: '', description: '' },
        { title: 'Best Solution Partner', type: 'Award', issuer: 'Sophos', year: '2016, 2017, 2018 and 2023', image: '', description: '' },
        { title: 'Top Performer of the Region', type: 'Award', issuer: 'Sophos', year: '2020', image: '', description: '' },
        { title: 'Best Platinum Partner', type: 'Award', issuer: 'Sophos', year: '2020', image: '', description: '' },
        { title: 'Best Top Performing Partner', type: 'Award', issuer: 'Sophos', year: '2019', image: '', description: '' },
        { title: 'Best Performing Partner', type: 'Award', issuer: 'Sophos', year: '2018', image: '', description: '' },
        { title: 'Highest Achiever Business Partner', type: 'Award', issuer: 'Sophos', year: '2015', image: '', description: '' },
        { title: 'SD-WAN Professional', type: 'Certification', issuer: 'HPE Aruba Networking', year: '', image: '/static/img/awards/sd-wan-professional.webp', description: '' },
        { title: 'Switching Professional (ACSP)', type: 'Certification', issuer: 'HPE Aruba Networking', year: '', image: '/static/img/awards/switching-professional-acsp.webp', description: '' },
        { title: 'Networking Solutions Professional (Sales)', type: 'Certification', issuer: 'HPE Aruba Networking', year: '', image: '/static/img/awards/networking-solutions-professional-sales.webp', description: '' },
        { title: 'Campus Access Professional', type: 'Certification', issuer: 'HPE Aruba Networking', year: '', image: '/static/img/awards/campus-access-professional.webp', description: '' },
        { title: 'Campus Access Associate', type: 'Certification', issuer: 'HPE Aruba Networking', year: '', image: '/static/img/awards/campus-access-associate.webp', description: '' },
        { title: 'Network Security Associate', type: 'Certification', issuer: 'HPE Aruba Networking', year: '', image: '/static/img/awards/network-security-associate.webp', description: '' },
        { title: 'Product Specialist: Central', type: 'Certification', issuer: 'HPE Aruba Networking', year: '', image: '/static/img/awards/product-specialist-central.webp', description: '' },
        { title: 'Product Specialist: CX 10000 Switch', type: 'Certification', issuer: 'HPE Aruba Networking', year: '', image: '/static/img/awards/product-specialist-cx-10000-switch.webp', description: '' },
        { title: 'Sophos Endpoint Architect', type: 'Certification', issuer: 'Sophos', year: '', image: '/static/img/awards/sophos-endpoint-architect.webp', description: '' },
        { title: 'Sophos Endpoint Engineer', type: 'Certification', issuer: 'Sophos', year: '', image: '/static/img/awards/sophos-endpoint-engineer.webp', description: '' },
        { title: 'Sophos Endpoint Technician', type: 'Certification', issuer: 'Sophos', year: '', image: '/static/img/awards/sophos-endpoint-technician.webp', description: '' },
        { title: 'Sophos Firewall Engineer', type: 'Certification', issuer: 'Sophos', year: '', image: '/static/img/awards/sophos-firewall-engineer.webp', description: '' },
        { title: 'Sophos Firewall Technician', type: 'Certification', issuer: 'Sophos', year: '', image: '/static/img/awards/sophos-firewall-technician.webp', description: '' },
        { title: 'Detection and Response Engineer', type: 'Certification', issuer: 'Sophos', year: '', image: '/static/img/awards/detection-and-response-engineer.webp', description: '' },
        { title: 'Workspace Protection Engineer', type: 'Certification', issuer: 'Sophos', year: '', image: '/static/img/awards/workspace-protection-engineer.webp', description: '' },
        { title: 'Palo Alto Networks PCNSE', type: 'Certification', issuer: 'Palo Alto Networks', year: '', image: '/static/img/awards/palo-alto-networks-pcnse.webp', description: '' },
        { title: 'Certified Ethical Hacker (CEH)', type: 'Certification', issuer: '', year: '', image: '/static/img/awards/certified-ethical-hacker-ceh.webp', description: '' },
        { title: 'Cisco CCNA', type: 'Certification', issuer: 'Cisco', year: '', image: '/static/img/awards/cisco-ccna.webp', description: '' },
        { title: 'Seceon Certified Professional', type: 'Certification', issuer: 'Seceon', year: '', image: '/static/img/partners/seceon.png', description: '' },
        { title: 'ManageEngine Specialist', type: 'Certification', issuer: 'ManageEngine', year: '', image: '/static/img/partners/manageengine.png', description: '' }
      ]),
      careers: [],
      partners: col([
        ['Sophos', 'sophos.svg'],
        ['HPE Aruba Networking', 'aruba.svg'],
        ['Nutanix', 'nutanix.svg'],
        ['Veeam', 'veeam.svg'],
        ['Tenable', 'tenable.svg'],
        ['Hewlett Packard Enterprise', 'hpe.svg'],
        ['Zoho', 'zoho.svg'],
        ['Seceon', 'seceon.png'],
        ['K7 Security', 'k7.png'],
        ['PeopleLink', 'peoplelink.png'],
        ['HP', 'hp.svg'],
        ['Lenovo', 'lenovo.svg'],
        ['Dell Technologies', 'dell.svg'],
        ['Motadata', 'motadata.svg'],
        ['Accops', 'accops.svg'],
        ['Apple', 'apple.svg'],
        ['Jio', 'jio.svg'],
        ['Safetica', 'safetica.svg'],
        ['LogRhythm', 'logrhythm.svg'],
        ['ManageEngine', 'manageengine.png'],
        ['Microsoft 365', 'm365.svg'],
        ['Microsoft Azure', 'azure.svg'], ['42Gears', '42gears.png'], ['Arcon', 'arcon.png'], ['Cymmetri', 'cymmetri.svg'], ['GFI Software', 'gfi.png'], ['Poly', 'poly.svg'], ['Palo Alto Networks', 'paloalto.svg'], ['Forcepoint', 'forcepoint.svg'], ['VMware by Broadcom', 'vmware.svg'], ['SolarWinds', 'solarwinds.png'], ['Sify', 'sify.png'], ['Everest IMS', 'everest.svg'], ['greytHR', 'greythr.svg']
      ].map(([name, file]) => ({ name, logo: file ? '/static/img/partners/' + file : '', url: '' }))),
      certifications: col([
        { brand: 'Sophos', title: 'Sophos Certified Engineer & Security Architect', description: 'Deploy, configure and manage Sophos firewall and endpoint protection, then design multi-site Sophos security architectures.', topics: ['Firewall deployment and policy design', 'Endpoint and server protection', 'Centralised management', 'Multi-site security architecture'] },
        { brand: 'HPE Aruba Networking', title: 'Aruba Certified Mobility & Switching Specialist', description: 'Build and manage Aruba wireless and switching networks, from WLAN configuration to campus switching.', topics: ['WLAN design and configuration', 'Campus switching', 'Roles, policies and security', 'Troubleshooting'] },
        { brand: 'Nutanix', title: 'Nutanix Certified Professional (NCP) & HCI Specialist', description: 'Deploy, manage and optimise Nutanix hyperconverged clusters and the workloads that run on them.', topics: ['Cluster deployment', 'Prism management', 'Storage and data protection', 'Performance and lifecycle'] },
        { brand: 'Qualys', title: 'Qualys Certified Vulnerability Management & VMDR', description: 'Discover, assess, prioritise and remediate vulnerabilities using Qualys VM and VMDR.', topics: ['Asset discovery', 'Scanning and reporting', 'Prioritisation with VMDR', 'Remediation workflows'] }
      ]),
      insights: col([
        { type: 'events', title: 'Securing hybrid work: a practical workshop', meta: 'Workshop · date to be announced', art: 'shield', excerpt: 'A hands-on session on protecting users, devices and data across office and remote work.' },
        { type: 'events', title: 'Zero trust networking in practice', meta: 'Webinar · date to be announced', art: 'topo', excerpt: 'How to move from perimeter security to identity-aware, segmented networks.' },
        { type: 'events', title: 'Backup and recovery readiness clinic', meta: 'Clinic · date to be announced', art: 'rack', excerpt: 'Test your backup strategy against real recovery scenarios with our engineers.' },
        { type: 'blogs', title: 'What a VAPT engagement looks like, step by step', meta: 'Security', art: 'radar', excerpt: 'From scoping to retest: what to expect when you commission vulnerability assessment and penetration testing.' },
        { type: 'blogs', title: 'Choosing between HCI and a traditional three-tier stack', meta: 'Infrastructure', art: 'rack', excerpt: 'The trade-offs in cost, scale and operations between hyperconverged and three-tier infrastructure.' },
        { type: 'blogs', title: 'Five signs your Wi-Fi needs a redesign', meta: 'Networking', art: 'topo', excerpt: 'Dead zones, roaming drops and slow peaks: the signals that a wireless refresh is due.' },
        { type: 'news', title: 'Partner and certification updates', meta: 'News', art: 'globe', excerpt: 'The latest on our vendor partnerships and team certifications.' },
        { type: 'news', title: 'Team and office announcements', meta: 'News', art: 'neural', excerpt: 'News from the Trace team in Hyderabad.' },
        { type: 'news', title: 'Launches and customer milestones', meta: 'News', art: 'chip', excerpt: 'New services, launches and milestones.' }
      ].map(x => ({ slug: slugify(x.title), date: '', image: '', body: '', registerUrl: '', ...x }))),
      zohoServices: col([
        { name: 'Zoho Consulting', icon: 'compass', description: 'Understand your business first, then choose and shape the right Zoho applications around it.', points: ['Business requirement analysis', 'Application selection', 'Business process optimization', 'Digital transformation consulting'] },
        { name: 'Zoho Implementation', icon: 'gear', description: 'Set up, configure and roll out Zoho applications so teams can start work on day one.', points: ['Application setup and configuration', 'User and role management', 'Workflow configuration', 'End-to-end deployment'] },
        { name: 'Zoho Customization', icon: 'sliders', description: 'Tailor Zoho to the way you work, from fields and layouts to fully custom apps.', points: ['Custom modules and fields', 'Custom dashboards', 'Blueprint configuration', 'Deluge scripting', 'Custom business applications'] },
        { name: 'Zoho Integration', icon: 'plug', description: 'Connect Zoho applications with each other and with the systems you already use.', points: ['Integration between Zoho applications', 'Third-party application integration', 'REST API integration', 'Data synchronization'] },
        { name: 'Zoho Migration', icon: 'db', description: 'Move data and processes from existing applications into Zoho safely and accurately.', points: ['Migration from existing business applications', 'Data mapping and validation', 'Legacy system migration'] },
        { name: 'Zoho Automation', icon: 'zap', description: 'Remove repetitive work with rules, approvals and automated hand-offs.', points: ['Workflow automation', 'Approval processes', 'Automated notifications', 'Business process automation'] },
        { name: 'Zoho Training', icon: 'grad', description: 'Role-based training and user guides, so your teams are comfortable with the new way of working.', points: ['Role-based training', 'User guides', 'Early-life support after go-live'] },
        { name: 'Zoho Support & Maintenance', icon: 'life', description: 'Keep your Zoho environment healthy, optimised and well adopted after go-live.', points: ['Technical support', 'Troubleshooting', 'Application optimization', 'User training', 'Ongoing maintenance'] }
      ]),
      zohoApps: col(zohoApps),
      zohoWhy: col([
        { icon: 'sliders', title: 'Customized business solutions', description: 'Zoho configured around your processes, not the other way round.' },
        { icon: 'layers', title: 'End-to-end implementation', description: 'From requirements to go-live under one accountable team.' },
        { icon: 'plug', title: 'Seamless application integration', description: 'Zoho apps and your existing systems sharing the same data.' },
        { icon: 'zap', title: 'Business process automation', description: 'Approvals, alerts and hand-offs that run themselves.' },
        { icon: 'trend', title: 'Scalable solutions', description: 'Start with one app and extend as teams and needs grow.' },
        { icon: 'life', title: 'Technical support', description: 'Help when something breaks or needs to change.' },
        { icon: 'grad', title: 'User training', description: 'Role-based training so teams adopt the new way of working.' }
      ]),
      zohoSteps: col([
        { name: 'Requirement Analysis', icon: 'search', description: 'Workshops with your teams to map current processes, pain points and goals.', output: 'Requirements document' },
        { name: 'Solution Design', icon: 'compass', description: 'Choose the right Zoho apps and design modules, workflows and integrations.', output: 'Solution blueprint' },
        { name: 'Setup, Integration & Testing', icon: 'sliders', description: 'Configure and customise your apps, connect Zoho with other systems, migrate your data and test end to end.', output: 'Test sign-off' },
        { name: 'Training, Go-Live & Support', icon: 'grad', description: 'Go live with role-based training and user guides, then keep improving with ongoing support.', output: 'Trained users and support plan' }
      ]),
      chatbotRules: col([
        { keywords: 'vapt, pen test, pentest, penetration, vulnerab', reply: 'Our VAPT service covers external, internal and application testing, with remediation guidance and a retest. Want to send an enquiry?' },
        { keywords: 'train, cert, course, sophos, aruba, nutanix, qualys', reply: 'We offer certification training tracks for Sophos, Aruba, Nutanix and Qualys. See Certification & Training on the homepage for details.' },
        { keywords: 'contact, phone, call, email, address, office, where', reply: 'You can reach Trace at connect@tracenetwork.in or +91 90003 14411. Head office: Venkoti Building, Madhapur, Hyderabad 500081.' },
        { keywords: 'partner, vendor, brand', reply: 'Trace works with vendors including Sophos, HPE Aruba Networking, Nutanix, Veeam, Tenable and Microsoft 365.' },
        { keywords: 'ai, gpu, machine learning, artificial, agent, automation, copilot, generative', reply: 'Our AI Solutions cover AI Infrastructure, AI Cloud, AI Security, AI Labs, AI Automations, AI Agents, and Generative AI & Copilots.' },
        { keywords: 'zoho, crm, books, desk, creator', reply: 'Trace offers Zoho consulting, implementation, customisation, integration, migration, automation and support. Open Zoho Solutions in the menu.' },
        { keywords: 'price, cost, quote, budget', reply: 'Pricing depends on scope. Share your requirement through the contact form and the team will follow up.' },
        { keywords: 'solution, firewall, network, wifi, backup, server', reply: 'Our solutions cover Cybersecurity, Networking, Infrastructure, Visibility and Collaboration. Which area are you exploring?' }
      ])
    },
    users: [],
    enquiries: []
  };
};
