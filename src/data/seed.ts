import type { Internship } from '../types';

// Re-exported so P0-era imports (`import type { Internship } from '../data/seed'`) keep compiling.
export type { Internship } from '../types';

/**
 * Demo/sample internship listings for the InternConnect prototype.
 * Companies are fictional and illustrative — they do not imply live hiring.
 * All deadlines are after Oct 2026 (Nov 2026 – Jan 2027).
 */
export const internships: Internship[] = [
  {
    id: 'fe-paperplane-2026',
    title: 'Frontend Intern',
    company: 'Paperplane Health',
    companyAbout:
      'Paperplane Health builds appointment and follow-up software used by 400+ clinics across Karnataka.',
    description:
      'Join the patient-facing web team to ship accessible, fast interfaces for appointment booking and visit summaries. You will work with a senior frontend engineer who reviews every PR within a day.',
    responsibilities: [
      'Build responsive React screens from Figma designs',
      'Fix accessibility issues flagged by our audit checklist',
      'Write unit tests for new components with Vitest',
      'Join daily standups and demo progress every Friday',
    ],
    category: 'frontend',
    skills: ['React', 'TypeScript', 'CSS', 'Git', 'Figma'],
    location: 'Bengaluru',
    mode: 'hybrid',
    stipendMonthly: 35000,
    durationWeeks: 12,
    experienceRequired: 'beginner',
    deadline: '2026-12-15',
    perks: ['Mentor pairing', 'Hybrid flexibility', 'Letter of recommendation'],
  },
  {
    id: 'be-chargegrid-2026',
    title: 'Backend Intern (Java)',
    company: 'ChargeGrid',
    companyAbout:
      'ChargeGrid operates EV-charging station software for fleet operators in Pune and Mumbai.',
    description:
      'Help scale the telemetry ingestion service that processes charger heartbeats. Real production exposure with guardrails: feature flags, code review, and staged rollouts.',
    responsibilities: [
      'Add REST endpoints in Spring Boot for station metadata',
      'Write SQL queries and Flyway migrations for PostgreSQL',
      'Add structured logging to the ingestion pipeline',
      'Document APIs in OpenAPI for the mobile team',
    ],
    category: 'backend',
    skills: ['Java', 'SQL', 'Git', 'REST APIs', 'PostgreSQL'],
    location: 'Pune',
    mode: 'onsite',
    stipendMonthly: 30000,
    durationWeeks: 16,
    experienceRequired: 'beginner',
    deadline: '2026-11-30',
    perks: ['Free lunch', 'Production on-call shadowing'],
  },
  {
    id: 'da-kisaansetu-2026',
    title: 'Data Analyst Intern',
    company: 'KisaanSetu',
    companyAbout:
      'KisaanSetu is an agri-supply startup connecting farmer collectives in Maharashtra to city buyers.',
    description:
      'Turn messy mandi price and logistics data into weekly dashboards the ops team actually opens. Fully remote with async check-ins twice a week.',
    responsibilities: [
      'Clean price datasets in Python (pandas) and SQL',
      'Maintain the weekly ops dashboard in Metabase',
      'Write one insight memo per week for the founders',
      'Validate data quality checks before release day',
    ],
    category: 'data',
    skills: ['Python', 'SQL', 'Excel', 'Metabase'],
    location: 'Remote',
    mode: 'remote',
    stipendMonthly: 28000,
    durationWeeks: 12,
    experienceRequired: 'beginner',
    deadline: '2026-11-20',
    perks: ['Fully remote', 'Flexible hours', 'Certificate'],
  },
  {
    id: 'ml-bhashamind-2026',
    title: 'Machine Learning Intern',
    company: 'BhashaMind',
    companyAbout:
      'BhashaMind builds Marathi and Hindi voice assistants for rural banking correspondents.',
    description:
      'Fine-tune small speech models and evaluate them on field-collected audio. You need prior ML coursework and comfort reading papers.',
    responsibilities: [
      'Fine-tune wav2vec2 variants on in-house audio',
      'Build eval harnesses measuring word-error-rate',
      'Label and curate edge-case utterances with the data team',
      'Present a final report on model trade-offs',
    ],
    category: 'ai-ml',
    skills: ['Python', 'Machine Learning', 'PyTorch', 'SQL', 'Git'],
    location: 'Bengaluru',
    mode: 'hybrid',
    stipendMonthly: 50000,
    durationWeeks: 24,
    experienceRequired: 'intermediate',
    deadline: '2026-12-01',
    perks: ['GPU credits', 'Paper-reading group', 'PPO track'],
  },
  {
    id: 'ux-gullystudio-2026',
    title: 'Product Design Intern',
    company: 'GullyStudio',
    companyAbout:
      'GullyStudio is a 12-person design studio crafting apps for D2C brands in Mumbai.',
    description:
      'Own small end-to-end flows — from user calls to hi-fi mocks — for two live client apps. Portfolio-worthy work, not busywork.',
    responsibilities: [
      'Run 4 user interviews and synthesize findings',
      'Design hi-fi flows in Figma with the design system',
      'Prototype key interactions in Figma',
      'Hand off specs and support developers during build',
    ],
    category: 'design',
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    location: 'Mumbai',
    mode: 'hybrid',
    stipendMonthly: 32000,
    durationWeeks: 12,
    experienceRequired: 'beginner',
    deadline: '2026-12-10',
    perks: ['Portfolio reviews', 'Studio workstation', 'Client exposure'],
  },
  {
    id: 'sde-nimbuskart-2026',
    title: 'Software Development Intern',
    company: 'NimbusKart',
    companyAbout:
      'NimbusKart runs a B2B marketplace for industrial spares across Telangana and Andhra Pradesh.',
    description:
      'A high-bar internship on the seller platform: catalog search, order workflows, and performance budgets. Converts to PPO interviews for strong performers.',
    responsibilities: [
      'Ship features in React and Node.js behind flags',
      'Optimize slow pages against a 2s interaction budget',
      'Write integration tests for order workflows',
      'Participate in on-call shadow rotations',
    ],
    category: 'software',
    skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'REST APIs'],
    location: 'Hyderabad',
    mode: 'onsite',
    stipendMonthly: 60000,
    durationWeeks: 24,
    experienceRequired: 'intermediate',
    deadline: '2026-11-15',
    perks: ['PPO track', 'Free meals', 'Relocation support'],
  },
  {
    id: 'devops-clouddhaba-2026',
    title: 'DevOps Intern',
    company: 'CloudDhaba',
    companyAbout:
      'CloudDhaba offers managed hosting for small Indian SaaS teams that cannot afford a platform team.',
    description:
      'Learn infrastructure by doing: containerize services, harden CI pipelines, and watch costs in Grafana. Fully remote with a patient SRE mentor.',
    responsibilities: [
      'Containerize Node.js services with Docker',
      'Maintain GitHub Actions pipelines for staging',
      'Set up Grafana alerts for disk and memory',
      'Document runbooks for common incidents',
    ],
    category: 'devops',
    skills: ['Docker', 'Linux', 'Git', 'CI/CD', 'AWS'],
    location: 'Remote',
    mode: 'remote',
    stipendMonthly: 40000,
    durationWeeks: 16,
    experienceRequired: 'intermediate',
    deadline: '2026-12-20',
    perks: ['Fully remote', 'AWS credits lab', 'SRE mentorship'],
  },
  {
    id: 'sec-kavach-2026',
    title: 'Cybersecurity Intern',
    company: 'Kavach Labs',
    companyAbout:
      'Kavach Labs performs security audits for fintech startups in Delhi NCR.',
    description:
      'Assist real VAPT engagements: recon, scanning, report writing. Requires basic networking knowledge and a home lab or TryHackMe history.',
    responsibilities: [
      'Run recon and vulnerability scans on staging targets',
      'Triage findings and draft severity write-ups',
      'Verify fixes on retests with senior analysts',
      'Maintain the internal tools knowledge base',
    ],
    category: 'cybersecurity',
    skills: ['Linux', 'Networking', 'Burp Suite', 'Python', 'Git'],
    location: 'Delhi NCR',
    mode: 'hybrid',
    stipendMonthly: 38000,
    durationWeeks: 12,
    experienceRequired: 'intermediate',
    deadline: '2026-11-25',
    perks: ['Certification stipend', 'CTF team', 'Audit shadowing'],
  },
  {
    id: 'be-ticketjugaad-2026',
    title: 'Backend Intern (Node.js)',
    company: 'TicketJugaad',
    companyAbout:
      'TicketJugaad sells last-mile bus tickets for intercity routes across South India.',
    description:
      'Own the booking-confirmation pipeline end to end: queues, retries, SMS fallbacks. Small team, real users, fast feedback.',
    responsibilities: [
      'Build queue consumers in Node.js for confirmations',
      'Add retry and dead-letter handling for failures',
      'Write SQL migrations for booking audit tables',
      'Load-test the pipeline before festival season',
    ],
    category: 'backend',
    skills: ['Node.js', 'JavaScript', 'SQL', 'Redis', 'Git', 'REST APIs'],
    location: 'Remote',
    mode: 'remote',
    stipendMonthly: 35000,
    durationWeeks: 16,
    experienceRequired: 'beginner',
    deadline: '2026-12-05',
    perks: ['Fully remote', 'Festival-season bonus', 'Direct founder access'],
  },
  {
    id: 'ds-medshetra-2026',
    title: 'Data Science Intern',
    company: 'MedShetra',
    companyAbout:
      'MedShetra builds triage-support tools for diagnostic labs in Bengaluru.',
    description:
      'Work on de-identified lab-result data to predict repeat-test likelihood. Strong statistics fundamentals required; healthcare background not needed.',
    responsibilities: [
      'Explore lab datasets and document distributions',
      'Train logistic and tree-based baselines in scikit-learn',
      'Build validation splits that respect time leakage',
      'Present findings to the clinical advisory call',
    ],
    category: 'data',
    skills: ['Python', 'Machine Learning', 'SQL', 'Statistics', 'Excel'],
    location: 'Bengaluru',
    mode: 'onsite',
    stipendMonthly: 45000,
    durationWeeks: 16,
    experienceRequired: 'intermediate',
    deadline: '2026-12-18',
    perks: ['Research mentor', 'Canteen', 'Conference support'],
  },
  {
    id: 'ux-rangrekha-2026',
    title: 'UI/UX Intern',
    company: 'RangRekha',
    companyAbout:
      'RangRekha makes festival-themed stickers and mini-apps loved by 2M users.',
    description:
      'A remote-friendly internship redesigning the sticker-browsing experience. Great for a second-year student with a small Figma portfolio.',
    responsibilities: [
      'Audit the current browsing flow and note drop-offs',
      'Redesign search and categories in Figma',
      'Run 5 unmoderated usability tests',
      'Ship a case study with before/after metrics',
    ],
    category: 'design',
    skills: ['Figma', 'Prototyping', 'User Research', 'CSS'],
    location: 'Remote',
    mode: 'remote',
    stipendMonthly: 25000,
    durationWeeks: 8,
    experienceRequired: 'beginner',
    deadline: '2026-11-18',
    perks: ['Fully remote', 'Async-first', 'Case-study coaching'],
  },
  {
    id: 'mob-yatramate-2026',
    title: 'Mobile App Intern (Flutter)',
    company: 'YatraMate',
    companyAbout:
      'YatraMate is a group-travel planner for college trips, built in Gurugram.',
    description:
      'Ship the expense-splitting feature students keep requesting: Flutter UI, Firebase backend, offline-first sync.',
    responsibilities: [
      'Build Flutter screens for expense groups',
      'Integrate Firebase Auth and Firestore rules',
      'Handle offline queueing for patchy network trips',
      'Publish internal test builds via Firebase App Distribution',
    ],
    category: 'software',
    skills: ['Flutter', 'Dart', 'Firebase', 'Git', 'REST APIs'],
    location: 'Delhi NCR',
    mode: 'hybrid',
    stipendMonthly: 33000,
    durationWeeks: 12,
    experienceRequired: 'beginner',
    deadline: '2027-01-08',
    perks: ['Play Store credit', 'Travel-testing trips', 'Mentor pairing'],
  },
  {
    id: 'ai-sutraai-2026',
    title: 'AI Research Intern',
    company: 'SutraAI',
    companyAbout:
      'SutraAI publishes open Indic-language models and funds student researchers.',
    description:
      'A research-heavy internship for final-year students: reproduce a recent alignment result and extend it to Hindi instruction data.',
    responsibilities: [
      'Reproduce a published fine-tuning result',
      'Curate Hindi instruction-response pairs',
      'Run ablations and log everything in Weights & Biases',
      'Co-author an internal technical report',
    ],
    category: 'ai-ml',
    skills: ['Python', 'PyTorch', 'Machine Learning', 'Statistics', 'Git', 'Linux'],
    location: 'Bengaluru',
    mode: 'onsite',
    stipendMonthly: 55000,
    durationWeeks: 24,
    experienceRequired: 'advanced',
    deadline: '2026-11-12',
    perks: ['Compute cluster', 'Publication support', 'PPO track'],
  },
  {
    id: 'pm-kiranastack-2026',
    title: 'Product Management Intern',
    company: 'KiranaStack',
    companyAbout:
      'KiranaStack digitizes inventory for 10,000+ kirana stores in Mumbai and Thane.',
    description:
      'A non-coding internship for structured thinkers: write PRDs, analyze funnels, and sit in on retailer visits across Mumbai.',
    responsibilities: [
      'Write PRDs for two inventory features',
      'Analyze funnel drop-offs in Mixpanel',
      'Join 6 retailer visits and synthesize notes',
      'Run sprint rituals for the pod',
    ],
    category: 'product',
    skills: ['Excel', 'SQL', 'User Research', 'Communication', 'Figma'],
    location: 'Mumbai',
    mode: 'hybrid',
    stipendMonthly: 40000,
    durationWeeks: 12,
    experienceRequired: 'intermediate',
    deadline: '2026-12-28',
    perks: ['Field visits', 'Founder mentorship', 'PM book library'],
  },
  {
    id: 'cloud-monsoon-2026',
    title: 'Cloud Intern (AWS)',
    company: 'MonsoonStack',
    companyAbout:
      'MonsoonStack migrates college ERPs to the cloud for universities in Telangana.',
    description:
      'A beginner-friendly cloud internship: click less, Terraform more. You will migrate one staging environment with supervision.',
    responsibilities: [
      'Write Terraform for VPC and EC2 staging setups',
      'Containerize a legacy PHP app with Docker',
      'Set up CloudWatch alarms and cost budgets',
      'Document the migration playbook',
    ],
    category: 'devops',
    skills: ['AWS', 'Linux', 'Docker', 'Terraform', 'Git'],
    location: 'Hyderabad',
    mode: 'remote',
    stipendMonthly: 42000,
    durationWeeks: 12,
    experienceRequired: 'beginner',
    deadline: '2027-01-12',
    perks: ['AWS exam voucher', 'Fully remote', 'Playbook byline'],
  },
  {
    id: 'fs-classmitra-2026',
    title: 'Full-Stack Intern',
    company: 'ClassMitra',
    companyAbout:
      'ClassMitra gives Tamil-medium schools a lightweight learning app that works offline.',
    description:
      'Work across the stack on quiz sync: React frontend, Express APIs, SQLite edge storage. Ideal for a student who has built one full project already.',
    responsibilities: [
      'Build quiz-attempt sync in React and Express',
      'Design SQLite schemas for offline storage',
      'Add Tamil font and layout QA passes',
      'Write end-to-end tests with Playwright',
    ],
    category: 'software',
    skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git'],
    location: 'Chennai',
    mode: 'hybrid',
    stipendMonthly: 30000,
    durationWeeks: 12,
    experienceRequired: 'beginner',
    deadline: '2027-01-05',
    perks: ['Social-impact bonus', 'Tamil-mentor pairing', 'Certificate'],
  },
];

// P0-era preview alias: first three rows keep the landing/discover structure intact.
export const previewInternships: Internship[] = internships.slice(0, 3);
