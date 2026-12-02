// All page content lives here. Edit this file to update copy, links, and projects.

export const profile = {
  name: 'Luthfi Yusuf',
  initials: 'LY',
  role: 'Full-Stack Developer',
  headlineRole: 'Full-Stack Software Developer',
  location: 'Banyumas, Central Java, Indonesia',
  timezone: 'UTC+7 (WIB)',
  email: 'luthfiyusufti@gmail.com',
  github: 'https://github.com/ucup1127',
  cv: '/Luthfi-Yusuf-CV.pdf',
  availability: 'Open to remote junior roles',
  university: 'Informatics, Universitas Muhammadiyah Purwokerto',
  description:
    'Luthfi Yusuf is a full-stack developer from Banyumas, Indonesia, building production web apps, multi-tenant platforms, offline-first P2P tools, and Python automation with Next.js, TypeScript, PHP, and PostgreSQL.',
};

export const nav = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

export const techStrip = [
  'Next.js',
  'React',
  'TypeScript',
  'PHP 8',
  'Laravel',
  'Node.js',
  'Python',
  'PostgreSQL',
  'MySQL',
  'Prisma',
  'Tailwind CSS',
  'WebRTC',
  'Docker',
];

export type ProjectCategory = 'web' | 'mobile' | 'tooling';

export type ProjectLink = {
  label: string;
  href: string;
  kind?: 'primary' | 'secondary' | 'download';
  download?: boolean;
};

export type FeaturedProject = {
  name: string;
  badge: string;
  tagline: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
};

export const featured: FeaturedProject = {
  name: 'MTSMUHBMS — Muhapati Library',
  badge: 'Production · 5 Schools',
  tagline:
    'Multi-tenant digital library platform actively used by five Muhammadiyah junior high schools in Banyumas.',
  role: 'Sole Developer · Architecture, UI & Deployment',
  summary:
    'Built end-to-end so each school operates its own isolated workspace — users, catalog, physical loans, and fines — while a super admin oversees every tenant, backups, and system logs from one control plane.',
  highlights: [
    'Multi-tenant isolation: separate school workspaces for students, books, loans, galleries, and profiles.',
    'Dual catalog workflow: authenticated PDF digital reader plus physical book lending with barcodes, extensions, and fines.',
    'Role-based access across Visitor, Student, School Admin, and Super Admin with activity & audit logs.',
    'Bulk import/export tooling, maintenance mode controls, and automated database backup endpoints.',
  ],
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma 7', 'PostgreSQL', 'Tailwind CSS 4'],
  links: [
    { label: 'Live Site', href: 'https://mtsmuhbms.id', kind: 'primary' },
    { label: 'GitHub', href: 'https://github.com/ucup1127/digital-library-mts', kind: 'secondary' },
  ],
};

export type SelectedProject = {
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  badge: string;
  context: string;
  description: string;
  highlights: string[];
  tags: string[];
  links: ProjectLink[];
};

export const selectedProjects: SelectedProject[] = [
  {
    name: 'Zensi',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    badge: '3-Role Academic System',
    context: 'School Attendance & Academic Ops Platform',
    description:
      'A custom MVC PHP attendance system featuring dedicated interfaces and dashboards for Admins, Teachers, and Students — supporting both self-scan QR check-ins and manual 1-by-1 teacher roll calls.',
    highlights: [
      'Separate role-tailored views & layouts for Admin, Teacher (Guru), and Student (Siswa).',
      'Dual attendance modes: rotating expiring QR scan by students or manual checklist by teachers.',
      'Teacher self-attendance via camera capture with automated photo watermarking.',
      'Conflict-checked class schedules, grade promotion, Dompdf PDF recaps, and e-library SSO API.',
    ],
    tags: ['PHP 8.2+', 'Custom MVC', 'MySQL / PDO', 'Endroid QR', 'Dompdf', 'JavaScript'],
    links: [{ label: 'GitHub', href: 'https://github.com/ucup1127/zensi', kind: 'secondary' }],
  },
  {
    name: 'Zirla',
    category: 'mobile',
    categoryLabel: 'Mobile & P2P',
    badge: 'Web PWA + Android APK',
    context: 'Zero-Internet LAN Peer-to-Peer Chat & Voice',
    description:
      'An offline-first communication app engineered for local networks without internet access — delivering encrypted P2P messaging, group chats, voice calls, and walkie-talkie mode on web and Android.',
    highlights: [
      'Direct WebRTC peer-to-peer chat, group rooms, voice calls, and push-to-talk walkie-talkie.',
      'Zero-internet QR code handshake flow backed by a lightweight local WebSocket signaling server.',
      'Local-first persistence with IndexedDB, client-side Web Crypto, and PIN lock protection.',
      'Available both as an installable PWA and a compiled Android APK.',
    ],
    tags: ['Next.js 15', 'TypeScript', 'WebRTC', 'IndexedDB', 'Tailwind CSS', 'Android APK'],
    links: [
      { label: 'Live Demo', href: 'https://zirla.vercel.app/', kind: 'primary' },
      { label: 'Download APK', href: '/downloads/Zirla.apk', kind: 'download', download: true },
      { label: 'GitHub', href: 'https://github.com/ucup1127/zirla', kind: 'secondary' },
    ],
  },
  {
    name: 'IllegalWebHunter',
    category: 'tooling',
    categoryLabel: 'Security & Tooling',
    badge: 'OSINT & Web Panel',
    context: 'Python OSINT & URL Reconnaissance Tool',
    description:
      'Modular Python reconnaissance toolkit with a one-click local Web Control Panel and Rich CLI for discovering, normalizing, probing, and risk-scoring suspected illegal Indonesian websites.',
    highlights: [
      'Targets online gambling (judol), digital phishing lures, .go.id/.ac.id SEO defacements, and piracy.',
      'Passive, read-only, size-capped async HTTP probing with strict URL canonicalization and deduplication.',
      'Real-time Web UI with live progress bar, YAML keyword editor, candidate filters, and CSV/TXT export.',
    ],
    tags: ['Python 3.11+', 'httpx', 'BeautifulSoup4', 'Typer', 'Rich', 'PyYAML'],
    links: [
      { label: 'GitHub', href: 'https://github.com/ucup1127/IllegalWebHunter', kind: 'secondary' },
    ],
  },
  {
    name: 'Pride Digital Invitation',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    badge: 'Separated FE + BE',
    context: 'University Course Project · SaaS Invitation Studio',
    description:
      'Full-stack digital invitation builder with decoupled React frontend and Express/Prisma REST API — letting users customize templates, preview on mobile mockups, and complete checkout.',
    highlights: [
      '82 ready-to-customize templates spanning 8 categories (Weddings, Graduation, Sempro, Birthdays, etc.).',
      'Interactive live editor for typography, event schedules, location maps, colors, and background music.',
      'REST backend with JWT + Google OAuth authentication, Zod validation, Excel export, and Xendit checkout.',
    ],
    tags: ['React 18', 'Vite', 'Express.js', 'Prisma', 'Google OAuth', 'Xendit'],
    links: [
      { label: 'Live Demo', href: 'https://pride-digitalinvitation.vercel.app/', kind: 'primary' },
      { label: 'Frontend', href: 'https://github.com/ucup1127/pride-frontend', kind: 'secondary' },
      { label: 'Backend', href: 'https://github.com/ucup1127/pride-backend', kind: 'secondary' },
    ],
  },
  {
    name: 'Nexus Edu',
    category: 'tooling',
    categoryLabel: 'EdTech',
    badge: 'Learning Companion',
    context: 'AI-Assisted Study & Learning Application',
    description:
      'An interactive learning support application built to help students study more effectively, organize learning materials, and stay consistent with guided study workflows.',
    highlights: [
      'Designed around clear student study flows to reduce friction when reviewing materials.',
      'Built collaboratively with structured prompts and iterative UI refinement for everyday usability.',
    ],
    tags: ['Web Application', 'EdTech', 'Study Workflow'],
    links: [{ label: 'GitHub', href: 'https://github.com/ucup1127/nexus-edu', kind: 'secondary' }],
  },
];

export type AdditionalProject = {
  name: string;
  context: string;
  description: string;
  tags: string[];
};

export const otherProjects: AdditionalProject[] = [
  {
    name: 'Kobo to SPSS Data Pipeline',
    context: 'BiC-SMART Research · UMP & Banyumas Regency',
    description:
      'Automated Python pipeline that fetches KoboToolbox survey submissions, validates schemas, and exports clean SPSS (.sav) datasets — cutting manual data prep by over 80%.',
    tags: ['Python', 'pandas', 'pyreadstat'],
  },
  {
    name: 'Bulk Certificate Generator',
    context: 'Community Service (KKN)',
    description:
      'Automated certificate rendering script generating thousands of personalized event certificates directly from spreadsheet rosters.',
    tags: ['Python', 'Pillow', 'openpyxl'],
  },
  {
    name: 'Ultrasonic Height Meter',
    context: 'Community Service (KKN)',
    description:
      'Hardware prototype using an ultrasonic sensor and LCD display to streamline accurate height checks during village health screenings.',
    tags: ['Arduino Uno', 'HC-SR04', 'I2C LCD'],
  },
];

export const about = [
  'I build software from the first database table and API contract to the deployed interface. My flagship work, MTSMUHBMS, is a multi-tenant digital library actively serving five Muhammadiyah junior high schools in Banyumas — designed, engineered, and shipped solo.',
  'I am a 7th-semester Informatics student at Universitas Muhammadiyah Purwokerto (Software Engineering track). Beyond web platforms, I build offline-first peer-to-peer apps, PHP academic systems, Python OSINT and research pipelines, and practical community hardware prototypes.',
];

export const stats = [
  { value: '5', label: 'Schools running MTSMUHBMS in production' },
  { value: '6+', label: 'Shipped web, mobile & security apps' },
  { value: '80%+', label: 'Manual research prep eliminated' },
  { value: '2+', label: 'Years building end-to-end systems' },
];

export const skills = [
  {
    group: 'Frontend & Mobile',
    summary: 'Responsive interfaces, PWAs, and client-side state',
    items: ['Next.js', 'React', 'TypeScript', 'Astro', 'Tailwind CSS', 'Vite', 'Framer Motion'],
  },
  {
    group: 'Backend & APIs',
    summary: 'RESTful services, auth, PDF exports, and MVC apps',
    items: ['Node.js', 'Express.js', 'PHP 8', 'Laravel', 'Custom MVC', 'JWT & Google OAuth', 'Zod'],
  },
  {
    group: 'Database & Data',
    summary: 'Relational modeling, local-first storage, and pipelines',
    items: ['PostgreSQL', 'MySQL', 'Prisma ORM', 'IndexedDB', 'Python', 'pandas', 'pyreadstat'],
  },
  {
    group: 'Networking, Infra & Tools',
    summary: 'Real-time P2P, reconnaissance, and shipping workflows',
    items: ['WebRTC', 'WebSockets', 'Docker', 'Git', 'Cloudflare Tunnel', 'Vercel', 'Typer & Rich'],
  },
];

export const approach = [
  {
    title: 'Ship end-to-end',
    body: 'I own the full lifecycle — database schema, auth, API, UI, and deployment. From multi-tenant school libraries to decoupled React + Express apps, I focus on systems that run reliably in the real world.',
    tag: 'Full-Stack Ownership',
  },
  {
    title: 'Design for real users',
    body: 'Before writing code, I observe how admins, teachers, and students actually work. In Zensi, that meant supporting both fast student QR self-scans and classic 1-by-1 teacher roll calls in one clean flow.',
    tag: 'Product Thinking',
  },
  {
    title: 'Choose maintainable tech',
    body: 'TypeScript, PostgreSQL, Prisma, and clean MVC patterns let me move quickly while keeping codebases predictable enough for another engineer to understand within days.',
    tag: 'Pragmatic Stack',
  },
  {
    title: 'Automate repetitive work',
    body: 'Whether exporting validated KoboToolbox surveys to SPSS or probing suspicious URLs asynchronously in IllegalWebHunter, I turn hours of manual effort into repeatable tooling.',
    tag: 'Tooling & Automation',
  },
];
