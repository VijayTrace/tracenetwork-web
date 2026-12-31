// Single source of truth for the 4 isometric architecture floors on the homepage.
// Every label links strictly to a real page or section on this website.
// x, y: label position on the SVG version, in percent. obj, at: the 3D object (public/js/home3d/objects.js) and its place on the
// 520 x 520 platform. cubes: small accent cubes [right, left, size]. lines: extra data paths.
module.exports = [
  {
    id: 'foundation',
    title: 'IT Foundation',
    subtitle: 'Cybersecurity, networking, infrastructure, collaboration and visibility.',
    art: 'iso',
    cubes: [[60, 330, 26], [190, 320, 26]],
    labels: [
      { name: 'Cybersecurity', href: '/solutions/cybersecurity', icon: 'shield', x: 50.0, y: 8.2, obj: 'shield', at: [400, 400] },
      { name: 'Infrastructure', href: '/solutions/infrastructure', icon: 'server', x: 71.1, y: 20.5, obj: 'racks', at: [376, 136] },
      { name: 'Networking', href: '/solutions/networking', icon: 'network', x: 29.5, y: 29.8, obj: 'router', at: [141, 378] },
      { name: 'Collaboration', href: '/solutions/collaboration', icon: 'video', x: 50.0, y: 30.5, obj: 'meeting', at: [260, 260] },
      { name: 'Visibility', href: '/solutions/visibility', icon: 'eye', x: 49.2, y: 54.0, obj: 'monitor', at: [112, 116] }
    ]
  },
  {
    id: 'services',
    title: 'Cloud & Data',
    subtitle: 'Managed services, security audits, compliance, licensing and VAPT.',
    art: 'iso2',
    cubes: [[58, 332, 22], [194, 322, 20], [412, 198, 18], [192, 130, 18]],
    labels: [
      { name: 'Security Audits', href: '/services/security-audits', icon: 'search', x: 50.0, y: 6.5, obj: 'audit', at: [400, 400] },
      { name: 'Compliance & Risk', href: '/services/compliance-and-risk', icon: 'clip', x: 69.1, y: 30.7, obj: 'checklist', at: [357, 135] },
      { name: 'Software Licensing & Productivity', href: '/services/software-licensing-and-productivity', icon: 'key', x: 27.6, y: 30.9, obj: 'laptop', at: [143, 378] },
      { name: 'Managed Services', href: '/services/managed-services', icon: 'activity', x: 49.8, y: 31.3, obj: 'pulse', at: [260, 260] },
      { name: 'VAPT', href: '/services/vapt', icon: 'target', x: 49.2, y: 53.1, obj: 'target', at: [112, 116] }
    ]
  },
  {
    id: 'ai',
    title: 'AI',
    subtitle: 'AI agents, infrastructure, security, cloud and automations.',
    art: 'iso4',
    cubes: [[58, 332, 22], [194, 322, 20], [440, 262, 18], [192, 130, 18]],
    lines: [[[460, 60], [360, 60], [360, 140]]],
    labels: [
      { name: 'AI Security', href: '/ai-solutions/ai-security', icon: 'scan', x: 50.0, y: 6.1, obj: 'eye', at: [400, 400] },
      { name: 'AI Agents', href: '/ai-solutions/ai-agents', icon: 'spark', x: 69.2, y: 30.8, obj: 'chip', at: [360, 138] },
      { name: 'AI Automations', href: '/ai-solutions/ai-automations', icon: 'zap', x: 30.6, y: 32.7, obj: 'automation', at: [135, 359] },
      { name: 'AI Infrastructure', href: '/ai-solutions/ai-infrastructure', icon: 'cpu', x: 49.9, y: 27.0, obj: 'aiServer', at: [260, 260] },
      { name: 'AI Cloud', href: '/ai-solutions/ai-cloud', icon: 'cloud', x: 49.4, y: 55.1, obj: 'cloud', at: [113, 120] },
      { name: 'AI Labs', href: '/ai-solutions/ai-labs', icon: 'flask', x: 84.6, y: 32.3, obj: 'flask', at: [460, 60] }
    ]
  },
  {
    id: 'apps',
    title: 'Business Apps',
    subtitle: 'Zoho apps for sales, finance, HR, service and analytics.',
    art: 'iso3',
    cubes: [[58, 332, 22], [194, 322, 20], [412, 198, 18], [192, 130, 18]],
    labels: [
      { name: 'IT & Security', href: '/zoho#zoho-it-security', icon: 'trend', x: 50.0, y: 8.4, obj: 'analytics', at: [400, 400] },
      { name: 'Human Resources', href: '/zoho#zoho-human-resources', icon: 'users', x: 69.1, y: 30.7, obj: 'people', at: [357, 135] },
      { name: 'Finance', href: '/zoho#zoho-finance', icon: 'file', x: 30.5, y: 32.8, obj: 'invoice', at: [134, 359] },
      { name: 'Sales', href: '/zoho#zoho-sales', icon: 'layers', x: 49.8, y: 31.0, obj: 'funnel', at: [260, 260] },
      { name: 'Service', href: '/zoho#zoho-service', icon: 'chat', x: 49.4, y: 56.0, obj: 'headset', at: [113, 120] }
    ]
  }
];
