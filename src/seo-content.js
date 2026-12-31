// Search text for every page: main keyword, related phrases, title, description, H1 and page content.
// Keywords are suggestions: check volumes in Google Keyword Planner before relying on them.
// Questions and answers are in src/faqs.js.
// Admin > Solutions / Services / AI Solutions can override heading, title and description per item.

// Date shown to search engines in sitemap.xml. Change it when you edit the text here or in src/faqs.js.
const TEXT_UPDATED = '2026-12-28';

const PAGES = {
  '/': {
    kw: 'IT solutions company in Hyderabad', rel: ['IT company in Madhapur', 'cybersecurity company in Hyderabad', 'IT infrastructure company Hyderabad', 'enterprise IT partner Hyderabad']
    // Title and description: Admin > Site settings > SEO. H1: Admin > Site settings > Homepage > Hero kicker.
  },
  '/about': {
    kw: 'enterprise IT company Hyderabad', rel: ['Trace Network company profile', 'IT and cybersecurity company Hyderabad', 'managed IT and networking partner South India'],
    title: 'About Trace Network | Enterprise IT Company, Hyderabad',
    desc: 'Hyderabad-headquartered since 2005: 80+ people, 20+ certified experts and 5 offices in South India designing, implementing and supporting enterprise IT.',
    h1: 'Enterprise IT, built and supported by one accountable team.'
  },
  '/solutions': {
    kw: 'enterprise IT solutions', rel: ['business IT solutions Hyderabad', 'IT solutions provider', 'network and security solutions', 'IT infrastructure and collaboration solutions'],
    title: 'Enterprise IT Solutions Provider in Hyderabad | Trace',
    desc: 'Explore enterprise IT solutions from Trace in Hyderabad: cybersecurity, networking, infrastructure, monitoring and collaboration, designed to work together.',
    h1: 'Enterprise IT Solutions in Hyderabad',
    answer: 'Trace designs, deploys and supports enterprise IT solutions for organisations from its base in Hyderabad. The five solution areas, cybersecurity, networking, infrastructure, visibility and collaboration, are planned together so they work as one system.'
  },
  '/services': {
    kw: 'IT services company in Hyderabad', rel: ['IT support services Hyderabad', 'IT consulting services', 'IT security services Hyderabad', 'outsourced IT services'],
    title: 'IT Services Company in Hyderabad for Businesses | Trace',
    desc: 'Trace provides IT services in Hyderabad: managed IT, security audits, VAPT, compliance, Microsoft 365 licensing, migration projects and Zoho implementation.',
    h1: 'IT Services for Businesses in Hyderabad',
    answer: 'Trace is an IT services company in Hyderabad that assesses, protects and runs technology for organisations. Choose a single service, such as a security audit, or combine several under one team, from first assessment to day-to-day support.'
  },
  '/ai-solutions': {
    kw: 'enterprise AI solutions Hyderabad', rel: ['AI solutions company in Hyderabad', 'AI infrastructure and cloud', 'AI adoption for business', 'secure AI for enterprises'],
    title: 'AI Solutions in Hyderabad | Trace Network',
    desc: 'Choose a useful AI task, prepare data and access, test with real users and expand when value is clear. Discuss your AI use case.',
    h1: 'Practical AI, built on a secure foundation',
    answer: 'We help organisations choose a useful AI task, prepare the right data and access, test it with real users and expand only when the benefit is clear.',
    cta: 'Discuss your AI use case'
  },
  '/zoho': {
    kw: 'Zoho implementation services Hyderabad', rel: ['Zoho consultant in Hyderabad', 'Zoho CRM implementation', 'Zoho customization services', 'Zoho migration services', 'Zoho One implementation'],
    title: 'Zoho Implementation & Consulting in Hyderabad | Trace',
    desc: 'Zoho consulting, implementation, integration and support in Hyderabad. Find the right Zoho apps for sales, finance, HR and service. Talk to our team.'
  },
  '/insights': {
    kw: 'IT and cybersecurity events Hyderabad', rel: ['IT blog for businesses', 'cybersecurity workshops Hyderabad', 'networking webinars', 'IT infrastructure articles'],
    title: 'IT & Cybersecurity Events, Blogs and News | Trace',
    desc: 'Read IT and cybersecurity articles, find workshops and webinars, and follow company news from the engineers at Trace Network & Engineering in Hyderabad.'
  },
  '/careers': {
    kw: 'IT jobs at Trace Hyderabad', rel: ['network engineer jobs Hyderabad', 'cybersecurity jobs Hyderabad', 'IT careers in Madhapur', 'system engineer openings'],
    title: 'IT & Cybersecurity Careers in Hyderabad | Trace',
    desc: 'See open roles at Trace Network & Engineering in Madhapur, Hyderabad, and send your CV to join a team that designs, secures and supports business technology.'
  },
  '/case-studies': {
    kw: 'IT project case studies', rel: ['cybersecurity case study', 'network upgrade case study', 'IT infrastructure project examples'],
    title: 'IT & Cybersecurity Project Case Studies | Trace',
    desc: 'See how Trace Network & Engineering approaches IT, networking and cybersecurity projects for customers: the challenge, the solution and the outcome of each one.'
  },
  '/partners': {
    kw: 'technology partners Hyderabad', rel: ['IT OEM partners India', 'cybersecurity partners Hyderabad', 'HPE Aruba Sophos Microsoft partner'],
    title: 'Technology Partners | Trace Network, Hyderabad',
    desc: 'Explore all 34 technology partners Trace Network works with across cybersecurity, networking, cloud, servers, storage, monitoring and productivity.',
    h1: 'Technology partners'
  },
  '/awards': {
    kw: 'Trace awards and certifications', rel: ['Sophos partner Hyderabad', 'Aruba partner Hyderabad', 'certified network engineers Hyderabad', 'certified cybersecurity team'],
    title: 'Awards, Accreditations & Certifications | Trace',
    desc: 'See the partner awards Trace Network & Engineering in Hyderabad has received from Sophos and Aruba, and the networking and security certifications we hold.'
  },
  '/contact': {
    kw: 'contact Trace Network & Engineering', rel: ['Trace Network Hyderabad address', 'Trace Network phone number', 'IT company in Madhapur contact'],
    title: 'Contact Trace Network & Engineering, Hyderabad',
    desc: 'Call or WhatsApp 90003 14411, email connect@tracenetwork.in, or reach our offices in Hyderabad, Bengaluru, Chennai, Vijayawada and Visakhapatnam.',
    h1: 'Contact Trace in Hyderabad'
  },
  '/privacy-policy': {
    kw: '(none: legal page)', rel: [],
    title: 'Privacy Policy | Trace Network & Engineering Pvt. Ltd.',
    desc: 'Read how Trace Network & Engineering Pvt. Ltd. in Hyderabad collects, uses and protects the information you submit through the enquiry forms on this website.'
  },
  '/terms': {
    kw: '(none: legal page)', rel: [],
    title: 'Terms & Conditions | Trace Network & Engineering',
    desc: 'Read the terms and conditions that apply when you use the website of Trace Network & Engineering Pvt. Ltd., a technology solutions company based in Hyderabad.'
  },

  // ---- posts: used only while the post keeps the title in `for`; new posts use their own title and excerpt ----
  '/insights/securing-hybrid-work-a-practical-workshop': { for: 'Securing hybrid work: a practical workshop', kw: 'hybrid work security workshop', rel: ['remote work security training', 'secure remote access workshop', 'cybersecurity workshop Hyderabad'],
    title: 'Hybrid Work Security: A Practical Workshop | Trace', desc: 'Join a hands-on workshop from Trace in Hyderabad on protecting users, devices and data across office and remote work. The date will be announced on this page.' },
  '/insights/zero-trust-networking-in-practice': { for: 'Zero trust networking in practice', kw: 'zero trust networking webinar', rel: ['zero trust network access', 'identity-based access', 'network segmentation webinar'],
    title: 'Zero Trust Networking in Practice: Webinar | Trace', desc: 'A webinar from Trace in Hyderabad on moving from perimeter security to identity-aware, segmented networks. The date will be announced here on this event page.' },
  '/insights/backup-and-recovery-readiness-clinic': { for: 'Backup and recovery readiness clinic', kw: 'backup recovery testing', rel: ['disaster recovery readiness', 'backup strategy review', 'recovery drill'],
    title: 'Backup & Recovery Readiness Clinic for IT Teams | Trace', desc: 'Test your backup strategy against real recovery scenarios with engineers from Trace in Hyderabad. The date for this clinic will be announced on this event page.' },
  '/insights/what-a-vapt-engagement-looks-like-step-by-step': { for: 'What a VAPT engagement looks like, step by step', kw: 'VAPT process steps', rel: ['penetration testing process', 'VAPT scoping', 'VAPT retest'],
    title: 'What a VAPT Engagement Looks Like, Step by Step | Trace', desc: 'From scoping to retest: what to expect when you commission a vulnerability assessment and penetration test, explained by the security team at Trace, Hyderabad.' },
  '/insights/choosing-between-hci-and-a-traditional-three-tier-stack': { for: 'Choosing between HCI and a traditional three-tier stack', kw: 'HCI vs three-tier architecture', rel: ['hyperconverged vs traditional infrastructure', 'HCI cost comparison', 'when to choose HCI'],
    title: 'HCI vs Traditional Three-Tier Infrastructure | Trace', desc: 'Compare hyperconverged (HCI) and traditional three-tier infrastructure: the trade-offs in cost, scale and day-to-day operations, from the engineers at Trace.' },
  '/insights/five-signs-your-wi-fi-needs-a-redesign': { for: 'Five signs your Wi-Fi needs a redesign', kw: 'signs office Wi-Fi needs upgrade', rel: ['Wi-Fi dead zones office', 'slow office Wi-Fi', 'wireless network redesign'],
    title: 'Five Signs Your Office Wi-Fi Needs a Redesign | Trace', desc: 'Dead zones, roaming drops and slow peak hours: learn the signals that your office Wi-Fi needs a redesign, from the networking engineers at Trace in Hyderabad.' },
  '/insights/partner-and-certification-updates': { for: 'Partner and certification updates', kw: 'Trace partner news', rel: ['Trace vendor partnerships', 'Trace team certifications'],
    title: 'Partner and Certification Updates | Trace Hyderabad', desc: 'Follow the latest updates on technology vendor partnerships and team certifications at Trace Network & Engineering, the IT solutions company in Hyderabad.' },
  '/insights/team-and-office-announcements': { for: 'Team and office announcements', kw: 'Trace company announcements', rel: ['Trace Hyderabad office news', 'Trace team news'],
    title: 'Team and Office Announcements | Trace Hyderabad', desc: 'News and announcements from the Trace Network & Engineering team and its office in Madhapur, Hyderabad, including updates on our people and our workplace.' },
  '/insights/launches-and-customer-milestones': { for: 'Launches and customer milestones', kw: 'Trace service launches', rel: ['new services from Trace', 'Trace milestones'],
    title: 'Service Launches and Customer Milestones | Trace', desc: 'Read about new services, launches and milestones at Trace Network & Engineering, a cybersecurity, networking and IT solutions company based in Hyderabad.' }
};

// Detail pages. `tech` names are shown only if they are also published under Admin > Technology partners.
const ITEMS = {
  'solutions/cybersecurity': {
    kw: 'cybersecurity company in Hyderabad', rel: ['endpoint security solutions', 'firewall solutions Hyderabad', 'email security for business', 'SIEM and XDR solutions', 'network security company'],
    title: 'Cybersecurity Company in Hyderabad | Trace Network',
    desc: 'Enterprise cybersecurity in Hyderabad: firewall, endpoint, VAPT, SOC, MDR, data protection and ISO 27001 support from one accountable team.',
    h1: 'Enterprise cybersecurity, from firewall to 24x7 response.',
    answer: 'One team to assess your risk, protect your systems, watch for threats and help you recover.',
    cta: 'Book a security consultation',
    proof: 'Sophos Partner of the Year 2025, India & SAARC | Sophos Platinum Partner | 1,000+ Sophos deployments | ISO 27001-certified processes',
    what: 'Each project begins with internet speed, users, branches, existing rules and inspection needs. Unused rules are cleaned, documentation and administrator control remain with the client.',
    process: [
      ['Assess', 'find your biggest risks.'],
      ['Design', 'choose the right controls.'],
      ['Pilot', 'test with a small group.'],
      ['Deploy', 'roll out in stages.'],
      ['Support', 'monitor and improve.']
    ],
    tech: ['Sophos', 'Palo Alto Networks', 'GFI Software', 'Forcepoint', 'Safetica', 'ARCON', 'Cymmetri', 'Accops', 'Seceon', 'LogRhythm', 'Tenable', 'K7 Security'],
    related: [['services/vapt', 'VAPT services to test your defences'], ['services/security-audits', 'IT security audits and configuration reviews'], ['services/managed-services', 'SOC as a Service and Managed Detection and Response'], ['services/compliance-and-risk', 'ISO 27001, DPDP readiness and GRC']]
  },
  'solutions/networking': {
    kw: 'enterprise networking solutions Hyderabad', rel: ['SD-WAN solutions', 'enterprise Wi-Fi installation', 'campus network design', 'network switching solutions', 'network access control'],
    title: 'Enterprise Networking Solutions in Hyderabad | Trace',
    desc: 'Design and deploy wired, wireless and SD-WAN networks with Trace in Hyderabad. Campus switching, enterprise Wi-Fi and access control for offices and branches.',
    h1: 'Enterprise Networking Solutions in Hyderabad',
    answer: 'Trace designs, installs and supports business networks from Hyderabad. We build wired, wireless and SD-WAN networks for organisations that need fast, segmented and reliable connections across offices, campuses and branches.',
    what: 'An enterprise network covers the switches that connect your devices, the Wi-Fi people rely on, the links between sites and the rules that decide who can reach what. Planning them together avoids bottlenecks and weak points.',
    who: 'Offices, campuses, factories, hospitals and multi-branch businesses that are moving, expanding or replacing ageing network equipment.',
    problems: ['Wi-Fi dead zones and dropped calls', 'Slow or costly links between branches', 'Flat networks where any device can reach any system', 'Outages caused by a single point of failure'],
    process: [['Survey', 'Check the site, coverage, cabling and current traffic.'], ['Design', 'Plan capacity, segmentation and resilience.'], ['Install', 'Configure and migrate with minimum disruption.'], ['Verify', 'Test coverage and failover, then hand over documentation.']],
    tech: ['HPE Aruba Networking', 'Hewlett Packard Enterprise', 'Sophos'],
    related: [['solutions/visibility', 'Network monitoring solutions'], ['solutions/cybersecurity', 'Cybersecurity solutions for your network'], ['services/managed-services', 'Managed IT services for ongoing support']]
  },
  'solutions/infrastructure': {
    kw: 'IT infrastructure solutions Hyderabad', rel: ['server and storage solutions', 'hyperconverged infrastructure', 'backup and disaster recovery Hyderabad', 'data centre solutions', 'Nutanix HCI'],
    title: 'IT Infrastructure Solutions in Hyderabad | Trace',
    desc: 'Servers, storage, hyperconverged infrastructure, backup and disaster recovery from Trace in Hyderabad, sized for your workloads and run on-premise or hybrid.',
    h1: 'IT Infrastructure Solutions in Hyderabad',
    answer: 'Trace supplies, deploys and supports IT infrastructure for organisations from its base in Hyderabad. We size servers, storage, hyperconverged platforms and backup around your workloads, whether they stay on-premise or run in a hybrid setup.',
    what: 'IT infrastructure is the compute, storage and backup your applications depend on. The right design balances performance, growth, resilience and running cost, instead of simply replacing old hardware with newer hardware.',
    who: 'Organisations refreshing servers, running out of storage, consolidating a server room, or needing a recovery plan they can rely on.',
    problems: ['Servers and storage near end of support', 'Backups that have never been tested', 'Slow applications caused by overloaded hardware', 'Complex platforms that few people can manage'],
    process: [['Measure', 'Record current usage, growth and dependencies.'], ['Size', 'Compare options and recommend a right-sized design.'], ['Migrate', 'Move workloads in planned stages with a way back.'], ['Protect', 'Set up backup and run a recovery test.']],
    tech: ['Nutanix', 'Hewlett Packard Enterprise', 'Dell Technologies', 'Lenovo', 'Veeam', 'HP'],
    related: [['ai-solutions/ai-infrastructure', 'GPU-ready AI infrastructure'], ['services/professional-services', 'IT implementation and migration services'], ['solutions/networking', 'Enterprise networking solutions']]
  },
  'solutions/visibility': {
    kw: 'network monitoring solutions', rel: ['application performance monitoring', 'log management solution', 'IT monitoring tools Hyderabad', 'vulnerability visibility', 'infrastructure monitoring'],
    title: 'Network Monitoring & Log Analytics Solutions | Trace',
    desc: 'See problems before users do. Trace in Hyderabad sets up network and application monitoring, log management and vulnerability insight for growing IT teams.',
    h1: 'Network Monitoring & Visibility Solutions',
    answer: 'Trace is a Hyderabad-based technology company that sets up monitoring and analytics for IT teams. We bring network, application, log and vulnerability data into clear views, so problems are found and fixed before users report them.',
    what: 'Visibility means knowing the state of your network, servers, applications and security in one place. Monitoring tools collect the data. Good thresholds and dashboards turn it into something your team can act on.',
    who: 'IT teams that look after many devices or sites, organisations that must keep logs for audits, and businesses where downtime has a direct cost.',
    problems: ['Learning about outages from users', 'Too many alerts and no clear priority', 'Logs spread across systems and hard to search', 'Unknown devices and unpatched weaknesses'],
    process: [['Discover', 'List the devices, applications and logs that matter.'], ['Connect', 'Set up collection and secure access.'], ['Tune', 'Set thresholds so alerts are useful.'], ['Hand over', 'Build dashboards and train your team.']],
    tech: ['Motadata', 'ManageEngine', 'LogRhythm', 'Tenable', 'Seceon'],
    related: [['solutions/networking', 'Enterprise networking solutions'], ['services/managed-services', 'Managed IT services with proactive monitoring'], ['solutions/cybersecurity', 'Cybersecurity solutions with SIEM and XDR']]
  },
  'solutions/collaboration': {
    kw: 'video conferencing solutions Hyderabad', rel: ['unified communications solutions', 'meeting room setup', 'boardroom video conferencing', 'business productivity suites', 'hybrid work solutions'],
    title: 'Video Conferencing Solutions in Hyderabad | Trace',
    desc: 'Set up video conferencing, unified communications and productivity suites with Trace in Hyderabad, for meeting rooms, hybrid teams and multi-branch offices.',
    h1: 'Video Conferencing & Collaboration Solutions in Hyderabad',
    answer: 'Trace sets up video conferencing, voice and productivity platforms for organisations from its base in Hyderabad. We equip meeting rooms and hybrid teams so people can meet, call and share work securely from any location.',
    what: 'Collaboration solutions connect the tools people use to work together: meeting room video, business calling, messaging, email and shared documents. They work best when rooms, network and software are planned as one project.',
    who: 'Businesses with hybrid or multi-site teams, boardrooms and training rooms that need dependable video, and organisations bringing scattered tools onto one platform.',
    problems: ['Meetings that start late because equipment is difficult to use', 'Poor audio or video for remote participants', 'Teams using different, unmanaged apps', 'Company files shared through personal accounts'],
    process: [['Understand', 'Review rooms, teams and the tools in use.'], ['Design', 'Match cameras, audio, displays and software to each room.'], ['Set up', 'Install, connect and secure the platform.'], ['Adopt', 'Show users how to start and run meetings.']],
    tech: ['PeopleLink', 'Microsoft 365', 'Zoho', 'HP'],
    related: [['services/software-licensing-and-productivity', 'Microsoft 365 and software licensing'], ['solutions/networking', 'Enterprise Wi-Fi and networking solutions'], ['zoho', 'Zoho implementation services']]
  },
  'services/managed-services': {
    kw: 'managed IT services Hyderabad', rel: ['IT support company Hyderabad', 'managed service provider', 'IT AMC services', 'remote IT monitoring', 'service desk support'],
    title: 'Managed IT Services & Support in Hyderabad | Trace',
    desc: 'Hand day-to-day IT to Trace in Hyderabad. Managed IT services cover proactive monitoring, patching, change management and service desk support, on clear terms.',
    h1: 'Managed IT Services in Hyderabad',
    answer: 'Trace is a managed IT services provider in Hyderabad. We monitor, maintain and support IT systems for organisations that want dependable day-to-day operations without building a large in-house team, under a clearly defined service agreement.',
    what: 'With managed IT services, an outside team takes ongoing responsibility for agreed parts of your IT, such as monitoring, updates and user support. The scope, response targets and reporting are written into the agreement.',
    who: 'Growing businesses without a full IT department, and in-house IT teams that want routine work covered so they can focus on projects.',
    problems: ['Systems that are fixed only after they fail', 'Missed updates and undocumented changes', 'Users waiting too long for help', 'Dependence on one person who knows everything'],
    process: [['Review', 'List systems, risks and open issues.'], ['Agree', 'Define scope, responsibilities and response targets.'], ['Take over', 'Document, connect monitoring and brief your users.'], ['Run and report', 'Support, maintain and review the service with you.']],
    tech: ['ManageEngine', 'Motadata', 'Sophos', 'Veeam'],
    related: [['solutions/visibility', 'Network and application monitoring'], ['services/security-audits', 'IT security audits'], ['services/professional-services', 'IT implementation and migration projects']]
  },
  'services/security-audits': {
    kw: 'IT security audit Hyderabad', rel: ['cybersecurity audit services', 'firewall configuration review', 'security posture assessment', 'information security audit'],
    title: 'IT Security Audit Services in Hyderabad | Trace',
    desc: 'Find gaps in your configurations, policies and processes with an IT security audit from Trace in Hyderabad. You get prioritised findings and practical fixes.',
    h1: 'IT Security Audit Services in Hyderabad',
    answer: 'Trace carries out IT security audits for organisations from its base in Hyderabad. We review your configurations, policies and processes against recognised frameworks and give you a prioritised list of what to fix first.',
    what: 'A security audit is a structured review of how your systems are set up and how security is managed. It looks for weak settings, missing controls and gaps between written policy and daily practice.',
    who: 'Organisations preparing for a customer or regulatory review, teams that have grown quickly, and management that wants an independent view of security.',
    problems: ['Not knowing where the biggest security gaps are', 'Default or outdated settings on firewalls and servers', 'Policies that exist only on paper', 'Security budgets spent without clear priorities'],
    process: [['Scope', 'Agree the systems, sites and framework.'], ['Review', 'Check configurations, documents and practice.'], ['Report', 'Rank findings by risk and effort.'], ['Follow up', 'Explain the results and plan the fixes.']],
    tech: ['Tenable', 'Sophos'],
    related: [['services/vapt', 'Vulnerability assessment and penetration testing'], ['services/compliance-and-risk', 'IT compliance and risk consulting'], ['solutions/cybersecurity', 'Cybersecurity solutions to close the gaps']]
  },
  'services/compliance-and-risk': {
    kw: 'IT compliance consulting Hyderabad', rel: ['ISO 27001 gap assessment', 'GRC consulting services', 'IT risk assessment', 'audit readiness support', 'DPDP Act readiness'],
    title: 'IT Compliance & Risk Consulting in Hyderabad | Trace',
    desc: 'Prepare for audits with IT compliance and risk consulting from Trace in Hyderabad: gap assessments, risk registers, treatment plans and audit readiness support.',
    h1: 'IT Compliance & Risk Consulting in Hyderabad',
    answer: 'Trace is a Hyderabad-based technology company that helps organisations understand and meet their IT compliance obligations. We assess gaps against the standards you answer to, record the risks and build a practical plan to become audit-ready.',
    what: 'IT compliance work compares how you operate today with what a standard, regulation or customer contract requires. Risk management then decides which gaps matter most and who will deal with them.',
    who: 'Organisations facing a certification audit, a customer security questionnaire or new regulatory duties, especially in sectors that handle sensitive data.',
    problems: ['Unclear which requirements apply', 'Evidence scattered across teams', 'Risks known but not recorded or owned', 'Last-minute preparation before every audit'],
    process: [['Identify', 'Confirm the standards and systems in scope.'], ['Assess', 'Compare current practice with each requirement.'], ['Plan', 'Build the risk register and treatment plan.'], ['Prepare', 'Collect evidence and get ready for the audit.']],
    tech: [],
    related: [['services/security-audits', 'IT security audit services'], ['services/vapt', 'VAPT testing for compliance evidence'], ['solutions/visibility', 'Log management and monitoring']]
  },
  'services/software-licensing-and-productivity': {
    kw: 'Microsoft 365 licensing Hyderabad', rel: ['software licensing company Hyderabad', 'Microsoft 365 migration', 'software renewals management', 'business productivity software'],
    title: 'Microsoft 365 & Software Licensing in Hyderabad | Trace',
    desc: 'Buy the right licences and use them well. Trace in Hyderabad advises on Microsoft 365 and other software, with deployment, migration and renewals support.',
    h1: 'Microsoft 365 & Software Licensing in Hyderabad',
    answer: 'Trace helps organisations choose, deploy and renew business software from its base in Hyderabad. We right-size licences for Microsoft 365 and other platforms, then support migration and adoption so you use what you pay for.',
    what: 'Software licensing advice matches each user to the plan they need and keeps renewals under control. It covers what to buy, how to deploy it and how to avoid paying for licences nobody uses.',
    who: 'Businesses moving to cloud email and documents, companies with a mix of old and new licences, and finance or IT teams that want predictable renewals.',
    problems: ['Paying for unused or wrong licences', 'Renewals missed or handled in a rush', 'Email and files spread across old systems', 'Staff not using the tools already paid for'],
    process: [['Review', 'Compare users, needs and current licences.'], ['Recommend', 'Match plans to roles and budget.'], ['Deploy', 'Set up accounts and migrate email and files.'], ['Manage', 'Track renewals and adjust as teams change.']],
    tech: ['Microsoft'],
    related: [['solutions/collaboration', 'Video conferencing and collaboration solutions'], ['services/professional-services', 'IT implementation and migration projects'], ['services/managed-services', 'Managed IT services and user support']]
  },
  'services/vapt': {
    kw: 'VAPT services in Hyderabad', rel: ['penetration testing company Hyderabad', 'vulnerability assessment services', 'web application penetration testing', 'network penetration testing'],
    title: 'VAPT Services in India & Hyderabad | Trace Network',
    desc: 'VAPT for networks, web, mobile apps, cloud and source code with ranked findings, repair guidance and a retest at no extra charge. Contact Trace today.',
    h1: 'VAPT Services in Hyderabad',
    answer: 'Trace Network provides vulnerability assessment and penetration testing across networks, web applications, mobile apps, cloud and source code. Critical findings are reported early, and a retest of fixes is included at no extra charge.',
    what: 'A vulnerability assessment finds and ranks known weaknesses across your systems. A penetration test goes further and safely attempts to exploit them, to show the real impact on your business.',
    who: 'Businesses launching or changing an application, organisations asked for a test report by a customer or auditor, and IT teams that want proof their defences work.',
    problems: ['Unknown weaknesses in internet-facing systems', 'Applications released without security testing', 'Long scan reports with no clear priorities', 'No confirmation that fixes worked'],
    process: [['Scope', 'Agree targets, test type, timing and rules.'], ['Test', 'Combine scanning with manual testing.'], ['Report', 'Rank findings with evidence and clear fixes.'], ['Retest', 'Confirm that weaknesses are closed.']],
    tech: ['Tenable'],
    related: [['services/security-audits', 'IT security audits and policy reviews'], ['services/compliance-and-risk', 'Compliance and risk consulting'], ['solutions/cybersecurity', 'Cybersecurity solutions to strengthen weak areas']]
  },
  'services/professional-services': {
    kw: 'IT implementation services', rel: ['IT migration services Hyderabad', 'network implementation', 'server migration services', 'IT project consultants', 'IT health check'],
    title: 'IT Implementation & Migration Services | Trace Hyderabad',
    desc: 'Plan and deliver IT projects with Trace in Hyderabad: architecture and design, implementation, migration, integration, and health checks by skilled engineers.',
    h1: 'IT Implementation & Migration Services',
    answer: 'Trace is a Hyderabad-based technology company whose engineers design, deploy and migrate IT systems. We take on defined projects for organisations that need specialist skills for a rollout, upgrade, office move or migration.',
    what: 'Professional services are project-based. Instead of ongoing support, you get engineers for a specific outcome with an agreed scope, plan and handover.',
    who: 'IT teams with a deadline and limited spare capacity, businesses opening or moving offices, and organisations replacing core systems.',
    problems: ['Projects delayed because the team is busy with daily work', 'Migrations with no way back if something fails', 'New systems installed without documentation', 'Platforms that have drifted from good practice'],
    process: [['Plan', 'Define the outcome, scope and constraints.'], ['Design', 'Document the architecture and migration steps.'], ['Deliver', 'Build, test and move in agreed stages.'], ['Hand over', 'Provide documentation and knowledge transfer.']],
    tech: ['Nutanix', 'HPE Aruba Networking', 'Sophos', 'Veeam', 'Dell Technologies'],
    related: [['solutions/infrastructure', 'Servers, storage and HCI solutions'], ['solutions/networking', 'Enterprise network design and installation'], ['services/managed-services', 'Managed IT services after go-live'], ['zoho', 'Zoho implementation and data migration']]
  },
  'ai-solutions/ai-infrastructure': {
    kw: 'AI infrastructure solutions', rel: ['GPU server solutions India', 'AI servers for training', 'AI inference infrastructure', 'high-performance storage for AI'],
    title: 'AI Infrastructure in Hyderabad | Trace Network',
    desc: 'GPU computing, storage, networking, power and cooling sized for your AI workload and verified with a pilot. Discuss your AI use case.',
    h1: 'AI infrastructure sized for your workload',
    answer: 'AI needs GPU computing, storage, networking, power and cooling that work together. We size each part around your model and number of users, then confirm performance with a pilot before a major purchase.',
    cta: 'Discuss your AI use case',
    what: 'Balancing compute, storage throughput, network latency and site readiness prevents bottlenecks and avoids paying for capacity your workloads do not use.',
    cards: [
      ['cpu', 'GPU servers', 'Capacity matched to training, tuning or running models.'],
      ['network', 'Storage and network', 'Balanced speeds, so data keeps up with computing.'],
      ['zap', 'Power and cooling', 'Site needs checked before equipment arrives.'],
      ['flask', 'Pilot testing', 'A representative workload guides the final size.']
    ],
    who: 'Research, computer vision, language tools, analytics and teams that need local control of sensitive data.',
    benefits: ['Balanced performance', 'On-site data control', 'Spending based on real workloads'],
    problems: ['GPUs waiting for slow storage or networks', 'Unclear whether a workload needs one GPU or many', 'Server rooms not ready for the power and heat', 'Data that cannot leave your premises'],
    process: [
      ['Assess', 'Agree the AI workload, model, users, data and site risks.'],
      ['Design', 'Choose GPU servers, storage, networking, access and limits.'],
      ['Pilot', 'Test a representative AI workload and measure performance.'],
      ['Deploy', 'Install infrastructure in stages with administrator training.'],
      ['Support', 'Review hardware health, usage, security and running cost.']
    ],
    tech: ['Hewlett Packard Enterprise', 'Dell Technologies', 'Lenovo', 'Nutanix'],
    related: [
      ['ai-solutions/ai-cloud', 'AI cloud platforms for pilot workloads'],
      ['ai-solutions/ai-labs', 'AI labs for learning and real projects'],
      ['ai-solutions/ai-security', 'AI security to protect prompts and data'],
      ['solutions/infrastructure', 'Enterprise server, storage and HCI solutions']
    ]
  },
  'ai-solutions/ai-cloud': {
    kw: 'hybrid AI cloud platform', rel: ['AI cloud services', 'run AI workloads in cloud', 'AI workload orchestration', 'AI cost governance'],
    title: 'AI Cloud in Hyderabad | Trace Network',
    desc: 'Run AI in the cloud without buying hardware first. We plan data, access, cost limits and testing for your pilot. Discuss your AI use case.',
    h1: 'Run AI in the cloud without buying hardware first',
    answer: 'Cloud platforms provide computing and ready models for a defined pilot. We plan data, access, cost limits and testing, so you can prove a useful case before expanding it.',
    cta: 'Discuss your AI use case',
    what: 'Starting in the cloud lets teams validate a single business problem quickly with clear governance, budget caps and an objective comparison against on-site options.',
    cards: [
      ['target', 'Use case selection', 'One business problem with a clear measure of success.'],
      ['lock', 'Secure setup', 'Approved data and named users.'],
      ['sliders', 'Cost control', 'Spending limits set before testing starts.'],
      ['layers', 'Platform comparison', 'Cloud, local and ready-made tools compared fairly.']
    ],
    who: 'Businesses starting with AI, changing workloads and teams comparing options.',
    benefits: ['Quick start', 'Controlled spending', 'Evidence before larger investment'],
    problems: ['AI spending that is hard to predict', 'Every team choosing a different platform', 'Sensitive data sent to unapproved services', 'Experiments that cannot scale to daily use'],
    process: [
      ['Assess', 'Agree the cloud AI task, users, approved data and risks.'],
      ['Design', 'Choose the cloud platform, access rules and spending limits.'],
      ['Pilot', 'Test with real examples and measure results and cost.'],
      ['Deploy', 'Roll out approved cloud AI services in stages with training.'],
      ['Support', 'Review output quality, usage, security and monthly cost.']
    ],
    tech: ['Nutanix', 'Hewlett Packard Enterprise'],
    related: [
      ['ai-solutions/ai-infrastructure', 'On-site AI infrastructure and GPU servers'],
      ['ai-solutions/ai-security', 'AI security and data protection controls'],
      ['ai-solutions/ai-labs', 'AI labs for courses and pilot projects'],
      ['solutions/infrastructure', 'Hybrid infrastructure and cloud solutions']
    ]
  },
  'ai-solutions/ai-security': {
    kw: 'AI security solutions', rel: ['secure AI adoption', 'AI data protection', 'AI usage policy', 'generative AI security', 'LLM security'],
    title: 'AI Security in Hyderabad | Trace Network',
    desc: 'See which AI tools staff use, set clear rules and protect sensitive prompts, files and agents from data leaks. Discuss your AI use case.',
    h1: 'Use AI while protecting your business data',
    answer: 'Employees may already share prompts and files with AI tools. We help you see which tools are used, set practical rules and protect sensitive information.',
    cta: 'Discuss your AI use case',
    what: 'AI security brings visibility to shadow AI tools, defines what data may be shared, monitors uploads and keeps permissions tight on every internal agent.',
    cards: [
      ['search', 'AI tool discovery', 'Identify tools, users and possible exposure.'],
      ['file', 'AI usage policy', 'A clear list of approved tools and permitted data.'],
      ['shieldc', 'Data protection', 'Monitor or block sensitive prompts and uploads.'],
      ['key', 'Agent access control', 'Limited permissions and a named owner for every agent.']
    ],
    who: 'Organisations protecting customer data, source code, financial records or business plans.',
    benefits: ['Safe use of approved tools', 'Fewer data leaks', 'Clear oversight'],
    problems: ['Staff sharing confidential data with public AI tools', 'No approved list of AI services', 'AI applications with excessive access to company data', 'No record of how AI is being used'],
    process: [
      ['Assess', 'Agree active AI tools, users, sensitive data and risks.'],
      ['Design', 'Choose approved tools, access rules, DLP policies and limits.'],
      ['Pilot', 'Test prompt and upload controls with real examples.'],
      ['Deploy', 'Roll out AI security policies in stages with user training.'],
      ['Support', 'Review alerts, usage, policy gaps, security and cost.']
    ],
    tech: ['Safetica', 'Accops', 'Sophos'],
    related: [
      ['ai-solutions/ai-agents', 'AI agents with clear access limits'],
      ['ai-solutions/generative-ai-and-copilots', 'Microsoft Copilot readiness and Purview setup'],
      ['solutions/cybersecurity', 'Enterprise cybersecurity and DLP solutions'],
      ['services/compliance-and-risk', 'IT compliance and risk consulting']
    ]
  },
  'ai-solutions/ai-labs': {
    kw: 'AI proof of concept services', rel: ['AI lab setup', 'AI labs for colleges', 'shared GPU lab', 'AI pilot project'],
    title: 'AI Labs in Hyderabad | Trace Network',
    desc: 'AI labs for learning and real projects with shared GPUs, workstations, storage, software and faculty training. Discuss your AI use case.',
    h1: 'AI labs for learning and real projects',
    answer: 'We plan AI labs with suitable GPUs, workstations, storage, software and access. The design follows your courses, projects and number of users.',
    cta: 'Discuss your AI use case',
    what: 'A well-planned AI lab lets students, researchers or project teams share GPU power fairly with ready software, safe access controls and practical guidance.',
    cards: [
      ['grid', 'Lab design', 'Equipment, power, cooling and noise planned together.'],
      ['cpu', 'Shared GPU access', 'Scheduling lets many users share resources.'],
      ['db', 'Software and data', 'Ready datasets and simple models for first projects.'],
      ['grad', 'Training', 'Practical guidance for faculty and administrators.']
    ],
    who: 'Colleges, universities, training centres and company skill programmes.',
    benefits: ['Hands-on learning', 'Better use of GPUs', 'Room to grow'],
    problems: ['Every workstation buying underused GPU hardware', 'Power, cooling and noise overlooked in lab rooms', 'No scheduling or fair sharing across cohorts', 'Lack of starter datasets and faculty readiness'],
    process: [
      ['Assess', 'Agree courses or projects, learners, data and lab risks.'],
      ['Design', 'Choose lab layout, shared GPUs, storage, access and limits.'],
      ['Pilot', 'Test starter datasets and models with real lab examples.'],
      ['Deploy', 'Roll out the AI lab in stages with faculty training.'],
      ['Support', 'Review lab quality, GPU usage, security and running cost.']
    ],
    tech: [],
    related: [
      ['ai-solutions/ai-infrastructure', 'AI infrastructure and GPU server sizing'],
      ['ai-solutions/ai-cloud', 'AI cloud options for flexible capacity'],
      ['solutions/infrastructure', 'Servers, storage and HCI infrastructure']
    ]
  },
  'ai-solutions/ai-automations': {
    kw: 'AI automation services Hyderabad', rel: ['business process automation', 'AI workflow automation', 'document and data handling'],
    title: 'AI Automations in Hyderabad | Trace Network',
    desc: 'Automate repeated work across sales, finance, HR and support while keeping approvals and decisions with people. Discuss your AI use case.',
    h1: 'Automate repeated work, keep people in control',
    answer: 'We find repeated tasks across sales, finance, HR and support, then connect the right applications and approvals. Important decisions stay with your people.',
    cta: 'Discuss your AI use case',
    what: 'Practical automation starts with clear process steps, links the tools your teams already use and keeps error handling, limits and human approval points intact.',
    cards: [
      ['search', 'Process review', 'Find delays, repeated entry and unclear ownership.'],
      ['spark', 'Document and data handling', 'Capture, sort and route information from forms, emails and files.'],
      ['plug', 'Connected workflows', 'Link CRM, accounts, support and other systems.'],
      ['shieldc', 'Safe automation', 'Tested steps with approvals, limits and error handling.']
    ],
    who: 'Teams handling repeated enquiries, approvals, reports, invoices or support requests.',
    benefits: ['Less repeated work', 'Consistent processes', 'Faster follow-up'],
    problems: ['Manual copy-pasting between disconnected tools', 'Slow document processing and approval bottlenecks', 'Inconsistent follow-ups across sales and support', 'High error rates in repetitive operational tasks'],
    process: [
      ['Assess', 'Agree the repeated task, users, system data and risks.'],
      ['Design', 'Choose the automation platform, approvals, access and limits.'],
      ['Pilot', 'Test workflows with real examples and measure results.'],
      ['Deploy', 'Roll out automations in stages with user training.'],
      ['Support', 'Review run quality, usage, security and cost.']
    ],
    tech: ['Zoho', 'Microsoft 365'],
    related: [
      ['ai-solutions/ai-agents', 'AI agents for approved tasks and answers'],
      ['ai-solutions/generative-ai-and-copilots', 'Microsoft Copilot for daily work'],
      ['zoho', 'Zoho implementation and workflow automation']
    ]
  },
  'ai-solutions/ai-agents': {
    kw: 'AI agents services Hyderabad', rel: ['Copilot Studio agents', 'enterprise AI agent development', 'internal policy agent'],
    title: 'AI Agents in Hyderabad | Trace Network',
    desc: 'Build Microsoft Copilot Studio AI agents with a clear job, approved data, named owners and human handover. Discuss your AI use case.',
    h1: 'AI agents with a clear job and clear limits',
    answer: 'AI agents answer from approved information or complete defined tasks. We build them with Microsoft Copilot Studio, starting with a narrow purpose, a named owner and handover to a person.',
    cta: 'Discuss your AI use case',
    what: 'Each agent is scoped to approved knowledge sources, tested for accuracy and unknown questions, and configured to hand complex or sensitive requests to a person.',
    cards: [
      ['file', 'Policy agent', 'Answers common employee questions from approved policies.'],
      ['life', 'IT support agent', 'Helps with routine requests and guidance.'],
      ['brief', 'Sales information agent', 'Finds approved product and customer information.'],
      ['search', 'Document search agent', 'Finds answers in selected company documents.']
    ],
    who: 'HR, IT, sales and support teams that answer the same questions often.',
    benefits: ['Quicker answers', 'Consistent information', 'More time for complex work'],
    problems: ['Support teams overloaded by repetitive tickets', 'Slow hand-offs across knowledge bases and ticketing tools', 'Uncontrolled AI tools without audit logs or approvals', 'After-hours queries waiting until the next working day'],
    process: [
      ['Assess', 'Agree the agent task, users, approved sources and risks.'],
      ['Design', 'Choose Copilot Studio setup, access, handover and limits.'],
      ['Pilot', 'Test with real questions and measure answer accuracy.'],
      ['Deploy', 'Roll out the agent in stages with owner training.'],
      ['Support', 'Review answer quality, usage, security and cost.']
    ],
    tech: ['Microsoft 365', 'Zoho'],
    related: [
      ['ai-solutions/generative-ai-and-copilots', 'Microsoft Copilot readiness and rollout'],
      ['ai-solutions/ai-security', 'AI security and agent access control'],
      ['ai-solutions/ai-automations', 'AI automations for connected workflows'],
      ['services/software-licensing-and-productivity', 'Microsoft 365 licensing and productivity']
    ]
  },
  'ai-solutions/generative-ai-and-copilots': {
    kw: 'Microsoft Copilot implementation India', rel: ['generative AI for business', 'Microsoft Copilot readiness assessment', 'Copilot Studio agent development'],
    title: 'Generative AI & Copilots in Hyderabad | Trace Network',
    desc: 'Prepare Microsoft Copilot with licence planning, permissions review, Purview protection, pilots and training. Discuss your AI use case.',
    h1: 'Microsoft Copilot, prepared and adopted properly',
    answer: 'Copilot helps people draft, summarise, analyse and find information in Microsoft 365. We prepare licences, permissions, data protection and training, then measure results with a pilot.',
    cta: 'Discuss your AI use case',
    what: 'Good preparation ensures Copilot respects your access boundaries, protects confidential data with Microsoft Purview and links paid licences to real daily use.',
    cards: [
      ['clip', 'Readiness assessment', 'Review licences, identity, devices and sharing.'],
      ['key', 'Permissions review', 'Correct broad access before rollout.'],
      ['shieldc', 'Data protection', 'Sensitivity labels and rules with Microsoft Purview.'],
      ['flask', 'Pilot programme', 'Measure selected tasks with a small group.'],
      ['users', 'Training', 'Practical examples for each department.'],
      ['activity', 'Ongoing support', 'Review usage, licences, access and prompts.']
    ],
    who: 'Leadership, sales, finance, HR, operations and IT teams using Microsoft 365.',
    benefits: ['Faster first drafts', 'Easier information search', 'Licences linked to real use'],
    problems: ['Staff pasting sensitive content into public AI tools', 'Hard-to-find answers buried in scattered documents', 'Copilot licences deployed without governance or adoption', 'Broad SharePoint or Teams access exposing files'],
    process: [
      ['Assess', 'Agree Copilot tasks, users, Microsoft 365 data and risks.'],
      ['Design', 'Choose licences, permissions, Purview controls and limits.'],
      ['Pilot', 'Test selected tasks with a small group and measure results.'],
      ['Deploy', 'Roll out Copilot in stages with department training.'],
      ['Support', 'Review prompt quality, usage, security and licence cost.']
    ],
    tech: ['Microsoft 365', 'Zoho', 'Safetica'],
    related: [
      ['ai-solutions/ai-agents', 'Copilot Studio AI agents for teams'],
      ['ai-solutions/ai-security', 'AI security and data protection'],
      ['services/software-licensing-and-productivity', 'Microsoft 365 licensing and migration']
    ]
  }
};

module.exports = { PAGES, ITEMS, TEXT_UPDATED };
