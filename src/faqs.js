// Frequently asked questions, shown directly above the footer and repeated word for word in the FAQPage JSON-LD.
// Links: [visible text](solutions/networking), [visible text](zoho) or [visible text](contact).
// A sentence containing [ADD DETAIL] is never shown on the website. Replace the marker with the real fact to publish it.
const FAQS = {
  home: [
    ['What services does Trace provide?', 'Trace provides cybersecurity, networking, IT infrastructure, monitoring and collaboration solutions, along with managed IT services, security audits, VAPT, compliance consulting and software licensing. We also deliver [Zoho implementation](zoho) and [enterprise AI solutions](ai-solutions). You can choose one service or combine several under one team. See the full list on our [IT services page](services).'],
    ['Which industries and business sizes do you work with?', 'We work with both growing teams and large enterprises across banking and financial services, healthcare, manufacturing, education, government, IT and ITeS, retail, and pharma and life sciences. Each project is planned around your users, sites, existing systems and the rules your sector must follow, so the size of the solution matches the size of your organisation.'],
    ['Which locations do you serve?', 'We serve organisations across India through offices in Hyderabad (head office in Madhapur), Bengaluru, Chennai, Vijayawada and Visakhapatnam. Remote services and planned site visits support customers elsewhere in India. If your office is in another city, [contact us](contact) with the location and scope so we can confirm coverage.'],
    ['How much do cybersecurity services cost?', 'The cost depends on the number of users, devices and sites, existing tools and the level of protection required. Equipment, licences, setup, training and support are separated clearly so total cost is easier to understand. Options include outright purchase, phased spending and managed services. Share your environment for a written [cybersecurity proposal](solutions/cybersecurity).'],
    ['How long does a typical project take?', 'It depends on the scope, the number of sites and whether data or systems must be moved. Deployment follows agreed stages, work periods, backup, testing and approval, and a pilot or proof of concept can be used where it reduces risk. Dates and responsibilities are agreed after the initial assessment.'],
    ['What does your process look like?', 'We follow five stages: assess, design, deploy, optimise and support. We review what already exists, design a right-sized plan, deploy in tested stages, tune settings using real performance and feedback, and support faults, maintenance, renewals and planned changes after launch.'],
    ['Do you provide training and support after launch?', 'Yes, we offer both. After launch, [managed IT services](services/managed-services) can cover 24x7 NOC, SOC as a service, on-site facility management, monitoring, updates and support under a clearly defined agreement. Zoho and Microsoft Copilot projects include role-based user training, and we run certification training tracks on Sophos, HPE Aruba Networking, Nutanix and Qualys.'],
    ['How do I get started?', 'Call or WhatsApp 90003 14411, email connect@tracenetwork.in, or [contact our team](contact) with the business need, number of users, locations, current system and any target date. Trace Network begins with a short discussion and advises whether a site visit, assessment, proof of concept or quotation is the right next step.']
  ],
  zoho: [
    ['Which Zoho application should we start with?', 'Start with the application that removes the most manual work today. Sales teams usually begin with Zoho CRM, finance teams with Zoho Books and support teams with Zoho Desk. During requirement analysis we look at your processes and priorities, then recommend a first step that is useful on its own and easy to extend later.'],
    ['Should we choose Zoho One or individual apps?', 'Choose Zoho One if several departments will use Zoho, because it brings many business apps under one licence. If only one or two teams need software now, individual apps or a smaller bundle may fit better. You can add more later. We also provide [software licensing advice](services/software-licensing-and-productivity) if you are comparing Zoho with other platforms.'],
    ['Can you move our existing data into Zoho?', 'Yes, data migration is one of our Zoho services. We map the fields in your current system, clean up the data with your team and move it into the matching Zoho application. The result is tested before go-live, so your users can check that records such as customers, deals or invoices are complete and correct.'],
    ['Can Zoho connect to the software we already use?', 'In many cases, yes. Zoho applications connect with each other, and with other systems through ready-made connectors or APIs. During solution design we list the systems involved, check what each one supports and decide which data should move between them. Larger integration projects can be combined with our [implementation and migration services](services/professional-services).'],
    ['Will our team be trained to use Zoho?', 'Yes, user training is part of our Zoho services. Training is based on roles, so each person learns the tasks they will actually perform, supported by user guides. After go-live, we provide early support and can continue with ongoing maintenance and improvements as your business grows. Ask about training needs when you [contact us](contact).'],
    ['Is Zoho Zia included in every Zoho plan?', 'No. Features vary by product and edition. We check your current plan before recommending anything.']
  ],
  'solutions/cybersecurity': [
    ['What does a cybersecurity company do?', 'Assesses risk, installs protection, watches for threats and helps with recovery and compliance.'],
    ['Do we need to replace our current firewall?', 'Not always. We review it first and keep suitable equipment.'],
    ['What is the difference between EDR, XDR and MDR?', 'EDR watches devices, XDR connects evidence from more systems, and MDR adds specialists who investigate and respond.'],
    ['Is VAPT the same as an audit?', 'No. VAPT tests for weaknesses an attacker could use. An audit checks settings, processes and evidence.'],
    ['Can you work with our IT team?', 'Yes. Roles, contacts and approvals are agreed at the start.'],
    ['Where do you provide on-site support?', 'Across South India, including Hyderabad and Chennai. Remote services are available elsewhere in India.']
  ],
  'solutions/networking': [
    ['What is SD-WAN and do we need it?', 'SD-WAN is technology that manages several links between your sites and sends each application over the best one. It is worth considering if you have multiple branches, rely on cloud applications or pay for costly private links. If you have a single office with one internet connection, you probably do not need it yet.'],
    ['Why is our office Wi-Fi slow even with a fast internet line?', 'The internet line is often not the cause. Common reasons are badly placed access points, too many devices on each one, interference between channels and old switches behind the wireless network. A site survey measures coverage and traffic to show which of these applies, so you fix the real problem instead of only buying more bandwidth.'],
    ['Can you upgrade our network without stopping work?', 'Most upgrades can be planned to keep disruption low. Work can be staged floor by floor, or the final changeover can happen outside working hours. Before any change, we agree the plan, the timing and a way to return to the old setup if needed. Very short interruptions may still happen, and we tell you when to expect them.'],
    ['What is network segmentation?', 'Network segmentation means dividing one network into separate zones, such as staff, guests, CCTV and servers. Rules decide which zones can talk to each other. If one device is infected or misused, the problem cannot easily spread everywhere. It is one of the most useful ways to connect networking with [cybersecurity](solutions/cybersecurity).']
  ],
  'solutions/infrastructure': [
    ['What is hyperconverged infrastructure (HCI)?', 'Hyperconverged infrastructure combines computing, storage and virtualisation in one platform managed by software. Instead of looking after separate servers and storage arrays, you manage a group of similar units called nodes. To grow, you add another node. This makes daily administration simpler, especially for smaller IT teams that run many applications.'],
    ['Should we choose HCI or separate servers and storage?', 'Choose HCI if you want simple management and expect steady growth. Separate servers and storage can be the better option when your storage needs grow much faster than your computing needs, or the other way round. We compare both options using your current usage, your growth plans and the total cost over several years.'],
    ['How often should backups be tested?', 'Test your backups regularly, and always after a major change to your systems. A backup is only useful if you can restore from it within the time your business can accept. A good test restores a real system or a set of files, records how long it took and lists what needs to be improved.'],
    ['Should we move to the cloud or stay on-premise?', 'The right choice depends on the workload, data rules, connectivity and cost over several years. Many organisations use a mix, keeping some systems on-premise and running others in the cloud. We review each application separately, because moving everything at once is rarely necessary. Our [implementation and migration services](services/professional-services) can handle the move.']
  ],
  'solutions/visibility': [
    ['What should a business monitor first?', 'Start with the systems that stop work when they fail. For most businesses these are internet links, core switches, firewalls, key servers and the main business applications. Once these alerts are reliable, add other devices and services. Starting small keeps the number of alerts manageable and helps your team trust what the monitoring tells them.'],
    ['What is the difference between monitoring and SIEM?', 'Monitoring tracks whether systems are available and performing well, while SIEM looks for security events. SIEM stands for security information and event management. It collects logs from many systems and searches them for signs of an attack. The two answer different questions, so many organisations use them side by side as part of their [cybersecurity](solutions/cybersecurity).'],
    ['How do we reduce alert overload?', 'Set alert limits based on your normal activity instead of default values. Then group related alerts, remove those nobody acts on and send each type to the person who can fix it. We recommend reviewing the settings after the first few weeks, when real data shows which alerts are useful and which are only noise.'],
    ['How long should we keep logs?', 'The right period depends on the regulations, contracts and internal policies that apply to your organisation. Some require logs to be kept for a set time, while others leave it to you. We confirm the requirement first, then plan storage to match. If you are unsure what applies, our [compliance and risk service](services/compliance-and-risk) can help.']
  ],
  'solutions/collaboration': [
    ['What equipment does a meeting room need?', 'A basic meeting room needs a display, a camera that covers every seat, and microphones and speakers that suit the size of the room. A wired network connection is recommended, because it is more stable than Wi-Fi. Larger rooms may need several microphones, a second display or a simple touch controller for starting meetings.'],
    ['Can one room be used with different meeting platforms?', 'Often, yes, but it depends on the room system you choose. Some systems are built for one platform, while others allow a laptop to use the room camera and audio with any service. List the platforms used by your team and your customers before selecting equipment, so the room works for both.'],
    ['What is unified communications?', 'Unified communications brings calling, video meetings, messaging and availability status into one system. Staff can use the same identity and contacts on a desk phone, laptop or mobile. It replaces several separate tools, which makes daily work simpler and gives IT one place to manage users, settings and security.'],
    ['Why does our video call quality drop?', 'The usual causes are weak Wi-Fi, a busy internet link or a network that gives calls no priority. Older cameras and microphones can also affect the experience. We check the room equipment and the connection together, because replacing one will not help if the other is the problem. See our [networking solutions](solutions/networking) for more.']
  ],
  'services/managed-services': [
    ['What is included in managed IT services?', 'Managed IT services cover 24x7 managed NOC monitoring, SOC as a service, on-site IT facility management, patching, maintenance and user support for an agreed fee. Scope, support hours, response targets, reports and contacts are written into the agreement, and documentation and administrator access remain with you.'],
    ['Can you work alongside our in-house IT team?', 'Yes. Many IT teams keep strategy and projects in-house and pass on routine work such as monitoring, patching or user support. Responsibilities are agreed in writing at the start, including who approves changes and who speaks to users. This gives your team more time without taking away control of your systems.'],
    ['How are managed IT services priced?', 'Pricing is confirmed in a written proposal based on scope, number of users, devices and locations, required support hours and internal skills. Equipment, licences, setup, training and ongoing support are separated so total cost is clear.'],
    ['What happens when we switch from another provider?', 'We begin by collecting documentation, access details and a list of open issues. Next, we connect monitoring and check that nothing important is missing. A handover date is then agreed with you, and with your current provider where possible, so there is no gap in support. Your users are told how to ask for help from that day.']
  ],
  'services/security-audits': [
    ['What is the difference between a security audit and VAPT?', 'A security audit reviews settings, policies and processes, while VAPT actively tests systems for weaknesses. The audit tells you how well security is managed. VAPT shows what an attacker could actually do. Many organisations start with an audit and then use [VAPT services](services/vapt) to test the systems that matter most.'],
    ['What do you need from us before an audit?', 'We need a list of the systems in scope and a contact person for each area. We also ask for read-only access or exported configurations, along with any existing security policies and network diagrams. If some documents do not exist, that is not a problem. It simply becomes one of the points in the report.'],
    ['Will the audit disrupt our work?', 'Disruption is usually low, because most of the work is reviewing documents and settings and talking to the people responsible. Technical checks on live systems are scheduled with you in advance. We agree the timing, the contact person and any systems to be left alone before the audit starts, so your teams can continue as normal.'],
    ['How often should we have a security audit?', 'Once a year is a common starting point for most organisations. You should also plan a review after a major change, such as a new office, a move to the cloud, a new core application or a security incident. Some standards and customer contracts set their own schedule, so check those requirements as well.']
  ],
  'services/compliance-and-risk': [
    ['Which standards can a gap assessment cover?', 'A gap assessment can be built around the standard, regulation or customer requirement you must meet. Common examples are ISO 27001, PCI DSS and India’s Digital Personal Data Protection Act. Tell us which ones apply to your organisation and we will confirm the scope before starting. If you are not sure, that is the first question we help you answer.'],
    ['Do you issue compliance certificates?', 'No, certificates are issued by independent certification bodies. Our role is to help you prepare. We compare your current practice with each requirement, help you close the gaps and organise the evidence an auditor will ask for. Keeping these roles separate matters, because the organisation that prepares you should not also be the one that certifies you.'],
    ['What is a risk register?', 'A risk register is a list of the risks your organisation has identified. For each one it records how likely it is, the possible impact, who is responsible and what will be done about it. Auditors often ask to see it. It also helps management decide where to spend time and money first.'],
    ['How long does it take to become audit-ready?', 'It depends on the size of the scope, how many gaps are found and how quickly your teams can make changes. An organisation with good documentation will move faster than one starting from nothing. The gap assessment gives you a realistic plan, so complete it before you book a date with an auditor.']
  ],
  'services/software-licensing-and-productivity': [
    ['Which Microsoft 365 plan is right for our business?', 'The right plan depends on whether your users need desktop apps, how much security and device management you want, and how many people you have. Many businesses mix plans, giving office staff a fuller plan and occasional users a lighter one. We review your roles and current licences, then recommend a combination that avoids paying for unused features.'],
    ['Can you move our email to Microsoft 365?', 'Yes, deployment and migration are part of this service. Mailboxes are usually moved in stages, with a planned date for switching mail delivery to the new system. Calendars, contacts and files can be included in the plan. Before the move, we check your domain settings, mailbox sizes and any devices that send email automatically.'],
    ['Can you review the licences we already have?', 'Yes, licence advice starts with what you already own. We compare your users, their roles and your current licences, then point out gaps, overlaps and plans that no longer fit. You receive a recommendation matched to your needs and budget. To begin, [contact us](contact) with your number of users and a list of the software you use.'],
    ['How do we stop paying for unused licences?', 'Compare your assigned licences with your active users before every renewal. Remove licences from people who have left, move light users to a smaller plan and check whether two tools are doing the same job. Our renewals management service keeps track of dates, so these decisions are made in good time and not in a rush.']
  ],
  'services/vapt': [
    ['What is the difference between vulnerability assessment and penetration testing?', 'A vulnerability assessment finds and ranks weaknesses, while a penetration test tries to use them. The assessment gives you broad coverage across many systems. The penetration test shows how far an attacker could get and what the damage could be. VAPT combines both, so you know what is weak and what matters most.'],
    ['Will penetration testing affect our live systems?', 'Testing is planned to keep the risk low, although no active test is completely free of risk. Before we begin, we agree the timing, the systems to be left out and an emergency contact. Sensitive tests can be run outside working hours or on a test environment that matches your live system.'],
    ['How often should VAPT be done?', 'At least once a year is a common starting point. You should also test after important changes, such as launching a new application, redesigning your network or moving to the cloud. Some customers and regulations set their own schedule. If you handle sensitive data, more frequent testing of internet-facing systems is worth considering.'],
    ['What do we receive after a VAPT engagement?', 'You receive a report with a management summary, technical evidence, ranked findings and clear repair guidance. Critical findings are reported without waiting for the final document, and a retest of your fixes is included at no extra charge.'],
    ['How much does VAPT cost?', 'Cost depends on the systems, IP addresses, applications, mobile apps, cloud accounts or source code in scope and the agreed test depth. Share your scope through a short call or [contact us](contact) for a written quotation.']
  ],
  'services/professional-services': [
    ['What is the difference between professional and managed services?', 'Professional services deliver a defined project with an end date, such as a migration or an office move. [Managed IT services](services/managed-services) provide ongoing monitoring and support with no fixed end. Many organisations use the first to build a new system and the second to keep it running well afterwards.'],
    ['Can you complete a project another supplier started?', 'Yes, once we have reviewed the current position. We check what has been installed, what is documented, which licences and access details you hold, and what still needs to be done. You then receive a clear scope for finishing the work, including anything that should be corrected before the project continues.'],
    ['How do you reduce downtime during a migration?', 'We reduce downtime by testing first, moving in stages and choosing quiet hours for the final switch. A plan for returning to the old system stays in place until the new one is confirmed to be working. Your users are told in advance what will change, when it will happen and whom to contact.'],
    ['What is an IT health check?', 'An IT health check is a short review of an existing platform, such as your network, servers or backup system, against good practice. You receive a list of risks and suggested improvements for performance, reliability and support. It is a useful first step before planning an upgrade or renewing a support contract.']
  ],
  'ai-solutions/ai-infrastructure': [
    ['Do we need the largest GPU?', 'Not always. The right choice depends on the model, users and type of work.'],
    ['Can AI run on our own premises?', 'Yes. On-site systems can help meet strict privacy needs.'],
    ['Can we test first?', 'Yes. We recommend a pilot before a major purchase.']
  ],
  'ai-solutions/ai-cloud': [
    ['How do we avoid surprise costs?', 'Limits, reviews and named owners are agreed before the pilot.'],
    ['What data should we use?', 'Start with approved data that suits the task.'],
    ['Is cloud better than on-site AI?', 'It depends on privacy, usage, cost and skills. We compare both.']
  ],
  'ai-solutions/ai-security': [
    ['Should we block all AI tools?', 'Usually, approved tools with clear limits are more practical.'],
    ['Can uploads be checked?', 'Yes. Suitable controls can monitor or block sensitive content.'],
    ['Who should own AI risk?', 'Business, IT and security owners should share defined responsibilities.']
  ],
  'ai-solutions/ai-labs': [
    ['Does every student need a GPU computer?', 'No. Shared GPU resources can serve many users.'],
    ['Can an existing lab be upgraded?', 'We first review what can remain in use.'],
    ['Do you train faculty?', 'Yes. Faculty training can be included in the plan.']
  ],
  'ai-solutions/ai-automations': [
    ['Where should we start?', 'With one frequent task that has clear rules and an owner.'],
    ['Will automation replace approvals?', 'No. Important actions can still need a person’s approval.'],
    ['Can you connect our current software?', 'Often, yes. We check version, licence and technical access first.']
  ],
  'ai-solutions/ai-agents': [
    ['What happens if an agent doesn’t know?', 'It can pass the question to a person.'],
    ['Can an agent see all our files?', 'Access should be limited to approved sources and permissions.'],
    ['Does an agent need maintenance?', 'Yes. Sources, answers, usage and cost need regular review.']
  ],
  'ai-solutions/generative-ai-and-copilots': [
    ['Can Copilot show files a user can’t open?', 'It uses existing permissions, so broad sharing should be corrected first.'],
    ['Does everyone need a paid licence?', 'No. Start with people whose work can benefit most.'],
    ['Can we trust every answer?', 'No. People must check facts, figures and decisions.']
  ]
};

module.exports = FAQS;
