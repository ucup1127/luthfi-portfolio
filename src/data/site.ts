// All bilingual page content (English default & Indonesian) lives here.

export type Lang = 'en' | 'id';

export const profile = {
  name: 'Luthfi Yusuf',
  initials: 'LY',
  location: 'Banyumas, Central Java, Indonesia',
  shortLocation: 'Banyumas, ID',
  timezone: 'UTC+7 (WIB)',
  email: 'luthfiyusufti@gmail.com',
  whatsappNumber: '081225367526',
  whatsappDisplay: '0812-2536-7526',
  whatsappHref: 'https://wa.me/6281225367526',
  github: 'https://github.com/ucup1127',
  githubHandle: '@ucup1127',
  instagram: 'https://www.instagram.com/upiwahid?hvrq=bG5maDZnOXkzOHNk&utm_source=qr',
  instagramHandle: '@upiwahid',
  cv: '/Luthfi-Yusuf-CV.pdf',
};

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
  eyebrow: string;
  name: string;
  badge: string;
  tagline: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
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

export type AdditionalProject = {
  name: string;
  context: string;
  description: string;
  tags: string[];
};

export type SkillGroup = {
  group: string;
  summary: string;
  items: string[];
};

export type ApproachItem = {
  title: string;
  body: string;
  tag: string;
};

export type SiteContent = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skip: string;
    projects: string;
    about: string;
    skills: string;
    approach: string;
    contact: string;
    hireMe: string;
  };
  hero: {
    availability: string;
    greetingPrefix: string;
    roleHtml: string;
    subtitle: string;
    proof1: string;
    proof2: string;
    proof3: string;
    ctaProjects: string;
    ctaCv: string;
    activeFocusLabel: string;
    activeFocusValue: string;
    photoFallback: string;
  };
  techStripLabel: string;
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    filterAll: string;
    filterWeb: string;
    filterMobile: string;
    filterTooling: string;
    additionalTitle: string;
    additionalSubtitle: string;
  };
  featured: FeaturedProject;
  selectedProjects: SelectedProject[];
  otherProjects: AdditionalProject[];
  aboutSection: {
    eyebrow: string;
    headingHtml: string;
    educationLabel: string;
    university: string;
    majorDetail: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
  };
  skillsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  approachSection: {
    eyebrow: string;
    title: string;
    items: ApproachItem[];
  };
  contactSection: {
    eyebrow: string;
    headingHtml: string;
    subtitle: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
    whatsappLabel: string;
    githubLabel: string;
    instagramLabel: string;
    universityLine: string;
  };
  footer: {
    builtWith: string;
    backToTop: string;
  };
};

const en: SiteContent = {
  meta: {
    title: 'Luthfi Yusuf — Full-Stack Developer',
    description:
      'Luthfi Yusuf is a 7th-semester Informatics student at Universitas Muhammadiyah Purwokerto and full-stack developer building production web apps, offline P2P tools, and Python automation.',
  },
  nav: {
    skip: 'Skip to content',
    projects: 'Projects',
    about: 'About',
    skills: 'Skills',
    approach: 'Approach',
    contact: 'Contact',
    hireMe: 'Hire me',
  },
  hero: {
    availability: 'Open to remote junior roles',
    greetingPrefix: "Hi, I'm",
    roleHtml: '<span class="text-accent">Full-Stack</span> Developer.',
    subtitle:
      '7th-semester Informatics student at Universitas Muhammadiyah Purwokerto. I design, build, and deploy complete software — from multi-tenant school platforms and PHP attendance systems to offline P2P apps and Python OSINT tools.',
    proof1: '5 Schools Live',
    proof2: '6+ Shipped Apps',
    proof3: 'Informatics · Sem 7',
    ctaProjects: 'Explore projects',
    ctaCv: 'Download CV',
    activeFocusLabel: 'Active Focus',
    activeFocusValue: 'MTSMUHBMS · Zensi · Zirla',
    photoFallback: 'Photo coming soon',
  },
  techStripLabel: 'Core Technologies & Ecosystem',
  projectsSection: {
    eyebrow: 'Selected Work',
    title: "Projects I've Built & Shipped",
    subtitle:
      'Production school systems, offline-first peer-to-peer communication, OSINT reconnaissance, and full-stack web applications.',
    portfolioTitle: 'Software & App Portfolio',
    portfolioSubtitle: 'Filter by domain to inspect architecture, stack, live demos, and source code.',
    filterAll: 'All Projects',
    filterWeb: 'Full-Stack Web',
    filterMobile: 'Mobile & P2P',
    filterTooling: 'Security & EdTech',
    additionalTitle: 'Research, Automation & Community Builds',
    additionalSubtitle: 'Data pipelines & embedded prototypes',
  },
  featured: {
    eyebrow: 'Featured Case Study',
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
  },
  selectedProjects: [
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
  ],
  otherProjects: [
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
  ],
  aboutSection: {
    eyebrow: 'About Me',
    headingHtml: 'An engineer who ships the <span class="text-accent">whole system</span>.',
    educationLabel: 'Education',
    university: 'Universitas Muhammadiyah Purwokerto',
    majorDetail: 'Informatics Engineering · Semester 7 · Banyumas, Central Java',
    paragraphs: [
      'I build software from the first database table and API contract to the deployed interface. My flagship work, MTSMUHBMS, is a multi-tenant digital library actively serving five Muhammadiyah junior high schools in Banyumas — designed, engineered, and shipped solo.',
      'I am currently a 7th-semester Informatics Engineering student at Universitas Muhammadiyah Purwokerto. Beyond web platforms, I build offline-first peer-to-peer apps, PHP academic systems, Python OSINT and research pipelines, and practical community hardware prototypes.',
    ],
    stats: [
      { value: '5', label: 'Schools running MTSMUHBMS in production' },
      { value: '6+', label: 'Shipped web, mobile & security apps' },
      { value: '80%+', label: 'Manual research prep eliminated' },
      { value: '2+', label: 'Years building end-to-end systems' },
    ],
  },
  skillsSection: {
    eyebrow: 'Toolbox',
    title: 'Skills & Stack',
    subtitle:
      'Technologies I use across frontend interfaces, backend APIs, relational data modeling, and automated tooling.',
    groups: [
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
    ],
  },
  approachSection: {
    eyebrow: 'Engineering Approach',
    title: 'How I design, build, and deliver software.',
    items: [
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
    ],
  },
  contactSection: {
    eyebrow: 'Contact',
    headingHtml:
      'Looking for a full-stack junior developer who ships? <span class="text-accent">Let\'s talk.</span>',
    subtitle:
      'Available for remote junior developer roles (frontend, backend, or full-stack), freelance builds, and collaborative software projects.',
    copyEmail: 'Copy email',
    copiedEmail: 'Copied!',
    downloadCv: 'Download CV',
    whatsappLabel: 'WhatsApp',
    githubLabel: 'GitHub',
    instagramLabel: 'Instagram',
    universityLine: 'Informatics Engineering (Sem 7) · Universitas Muhammadiyah Purwokerto',
  },
  footer: {
    builtWith: 'Built with Astro & Tailwind CSS.',
    backToTop: 'Back to top',
  },
};

const id: SiteContent = {
  meta: {
    title: 'Luthfi Yusuf — Full-Stack Developer',
    description:
      'Luthfi Yusuf adalah mahasiswa Teknik Informatika semester 7 di Universitas Muhammadiyah Purwokerto sekaligus full-stack developer yang membangun aplikasi web produksi, aplikasi P2P offline, dan otomasi Python.',
  },
  nav: {
    skip: 'Langsung ke konten',
    projects: 'Proyek',
    about: 'Tentang',
    skills: 'Keahlian',
    approach: 'Pendekatan',
    contact: 'Kontak',
    hireMe: 'Hubungi saya',
  },
  hero: {
    availability: 'Terbuka untuk posisi remote junior',
    greetingPrefix: 'Halo, saya',
    roleHtml: '<span class="text-accent">Full-Stack</span> Developer.',
    subtitle:
      'Mahasiswa Teknik Informatika semester 7 di Universitas Muhammadiyah Purwokerto. Saya merancang, membangun, dan men-deploy sistem secara utuh — mulai dari platform sekolah multi-tenant dan sistem presensi PHP hingga aplikasi chat P2P offline serta tool OSINT Python.',
    proof1: '5 Sekolah Aktif',
    proof2: '6+ Aplikasi Rilis',
    proof3: 'Informatika · Smt 7',
    ctaProjects: 'Lihat proyek',
    ctaCv: 'Unduh CV',
    activeFocusLabel: 'Fokus Aktif',
    activeFocusValue: 'MTSMUHBMS · Zensi · Zirla',
    photoFallback: 'Foto segera hadir',
  },
  techStripLabel: 'Teknologi & Ekosistem Utama',
  projectsSection: {
    eyebrow: 'Karya Pilihan',
    title: 'Proyek yang Saya Bangun & Rilis',
    subtitle:
      'Sistem sekolah di lingkungan produksi, aplikasi komunikasi peer-to-peer tanpa internet, tools OSINT, dan aplikasi web full-stack.',
    portfolioTitle: 'Portofolio Aplikasi & Sistem',
    portfolioSubtitle: 'Filter berdasarkan kategori untuk melihat arsitektur, stack, demo live, dan kode sumber.',
    filterAll: 'Semua Proyek',
    filterWeb: 'Web Full-Stack',
    filterMobile: 'Mobile & P2P',
    filterTooling: 'Keamanan & EdTech',
    additionalTitle: 'Riset, Otomasi & Pengabdian Masyarakat',
    additionalSubtitle: 'Pipeline data & prototipe perangkat keras',
  },
  featured: {
    eyebrow: 'Studi Kasus Utama',
    name: 'MTSMUHBMS — Perpustakaan Digital Muhapati',
    badge: 'Produksi · 5 Sekolah',
    tagline:
      'Platform perpustakaan digital multi-tenant yang aktif digunakan oleh lima SMP Muhammadiyah di Banyumas.',
    role: 'Developer Tunggal · Arsitektur, UI & Deployment',
    summary:
      'Dibangun end-to-end agar setiap sekolah memiliki ruang kerja terisolasi — pengguna, katalog, peminjaman fisik, dan denda — sementara super admin mengelola seluruh sekolah, backup, dan log sistem dari satu pusat kendali.',
    highlights: [
      'Isolasi multi-tenant: tiap sekolah mengelola data siswa, buku, peminjaman, galeri, dan profil masing-masing.',
      'Alur katalog ganda: pembaca PDF digital terautentikasi serta peminjaman buku fisik dengan barcode, perpanjangan, dan denda.',
      'Kontrol akses berbasis peran untuk Pengunjung, Siswa, Admin Sekolah, dan Super Admin lengkap dengan log aktivitas.',
      'Fitur import/export massal, mode maintenance, serta endpoint backup database otomatis.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma 7', 'PostgreSQL', 'Tailwind CSS 4'],
    links: [
      { label: 'Buka Website', href: 'https://mtsmuhbms.id', kind: 'primary' },
      { label: 'GitHub', href: 'https://github.com/ucup1127/digital-library-mts', kind: 'secondary' },
    ],
  },
  selectedProjects: [
    {
      name: 'Zensi',
      category: 'web',
      categoryLabel: 'Web Full-Stack',
      badge: 'Sistem 3 Peran',
      context: 'Sistem Presensi & Operasional Akademik Sekolah',
      description:
        'Sistem presensi sekolah berbasis PHP MVC kustom dengan tampilan dan dashboard terpisah untuk Admin, Guru, dan Siswa — mendukung scan QR mandiri oleh siswa maupun presensi manual 1 per 1 oleh guru.',
      highlights: [
        'Tampilan dan layout berbeda sesuai peran untuk Admin, Guru, dan Siswa.',
        'Dua mode presensi: scan QR dinamis berbatas waktu oleh siswa atau checklist manual guru di kelas.',
        'Presensi mandiri guru menggunakan kamera dengan watermark foto otomatis.',
        'Jadwal pelajaran anti-bentrok, kenaikan kelas, rekap PDF Dompdf, dan API SSO untuk e-library.',
      ],
      tags: ['PHP 8.2+', 'Custom MVC', 'MySQL / PDO', 'Endroid QR', 'Dompdf', 'JavaScript'],
      links: [{ label: 'GitHub', href: 'https://github.com/ucup1127/zensi', kind: 'secondary' }],
    },
    {
      name: 'Zirla',
      category: 'mobile',
      categoryLabel: 'Mobile & P2P',
      badge: 'Web PWA + APK Android',
      context: 'Chat & Panggilan Suara P2P Tanpa Internet (LAN)',
      description:
        'Aplikasi komunikasi offline-first untuk jaringan lokal tanpa koneksi internet — menghadirkan pesan P2P terenkripsi, grup chat, panggilan suara, dan mode walkie-talkie di web maupun Android.',
      highlights: [
        'Chat langsung peer-to-peer WebRTC, grup chat, voice call, dan fitur walkie-talkie.',
        'Proses pairing QR code tanpa internet dengan server signaling WebSocket lokal.',
        'Penyimpanan lokal dengan IndexedDB, enkripsi sisi klien Web Crypto, dan kunci PIN.',
        'Tersedia sebagai PWA web sekaligus file APK Android yang siap dipasang.',
      ],
      tags: ['Next.js 15', 'TypeScript', 'WebRTC', 'IndexedDB', 'Tailwind CSS', 'Android APK'],
      links: [
        { label: 'Demo Live', href: 'https://zirla.vercel.app/', kind: 'primary' },
        { label: 'Unduh APK', href: '/downloads/Zirla.apk', kind: 'download', download: true },
        { label: 'GitHub', href: 'https://github.com/ucup1127/zirla', kind: 'secondary' },
      ],
    },
    {
      name: 'IllegalWebHunter',
      category: 'tooling',
      categoryLabel: 'Keamanan & Tooling',
      badge: 'OSINT & Web Panel',
      context: 'Tool OSINT & Pengenalan URL Berbasis Python',
      description:
        'Toolkit OSINT Python modular dengan Web Control Panel sekali klik dan Rich CLI untuk menemukan, menormalisasi, memeriksa, dan memberi skor risiko pada situs terindikasi ilegal di Indonesia.',
      highlights: [
        'Mencakup deteksi judi online (judol), phishing/penipuan digital, defacement SEO domain .go.id/.ac.id/.sch.id, dan pembajakan.',
        'Pemeriksaan HTTP asinkron pasif (read-only) dengan kanonisasi dan deduplikasi URL ketat.',
        'Web UI real-time dengan progress bar langsung, editor keyword YAML, filter kandidat, dan ekspor CSV/TXT.',
      ],
      tags: ['Python 3.11+', 'httpx', 'BeautifulSoup4', 'Typer', 'Rich', 'PyYAML'],
      links: [
        { label: 'GitHub', href: 'https://github.com/ucup1127/IllegalWebHunter', kind: 'secondary' },
      ],
    },
    {
      name: 'Pride Digital Invitation',
      category: 'web',
      categoryLabel: 'Web Full-Stack',
      badge: 'FE + BE Terpisah',
      context: 'Proyek Tugas Kuliah · Studio Undangan Digital',
      description:
        'Platform pembuat undangan digital full-stack dengan frontend React dan REST API Express/Prisma terpisah — pengguna dapat menyesuaikan template, melihat pratinjau mockup HP, dan melakukan checkout.',
      highlights: [
        '82 template siap edit dalam 8 kategori acara (Pernikahan, Wisuda, Sempro, Ulang Tahun, dll.).',
        'Editor interaktif untuk teks, jadwal acara, peta lokasi, warna tema, dan musik latar.',
        'Backend REST dengan autentikasi JWT + Google OAuth, validasi Zod, ekspor Excel, dan pembayaran Xendit.',
      ],
      tags: ['React 18', 'Vite', 'Express.js', 'Prisma', 'Google OAuth', 'Xendit'],
      links: [
        { label: 'Demo Live', href: 'https://pride-digitalinvitation.vercel.app/', kind: 'primary' },
        { label: 'Frontend', href: 'https://github.com/ucup1127/pride-frontend', kind: 'secondary' },
        { label: 'Backend', href: 'https://github.com/ucup1127/pride-backend', kind: 'secondary' },
      ],
    },
    {
      name: 'Nexus Edu',
      category: 'tooling',
      categoryLabel: 'EdTech',
      badge: 'Pendamping Belajar',
      context: 'Aplikasi Bantuan Belajar & Produktivitas Siswa',
      description:
        'Aplikasi pendamping belajar interaktif yang dirancang untuk membantu siswa memahami materi lebih efektif, menata catatan belajar, dan menjaga konsistensi belajar.',
      highlights: [
        'Dirancang mengikuti alur belajar siswa agar lebih mudah mengulas materi.',
        'Dibangun secara kolaboratif dengan iterasi antarmuka yang bersih untuk penggunaan harian.',
      ],
      tags: ['Aplikasi Web', 'EdTech', 'Alur Belajar'],
      links: [{ label: 'GitHub', href: 'https://github.com/ucup1127/nexus-edu', kind: 'secondary' }],
    },
  ],
  otherProjects: [
    {
      name: 'Pipeline Data Kobo ke SPSS',
      context: 'Riset BiC-SMART · UMP & Pemkab Banyumas',
      description:
        'Pipeline Python otomatis yang mengambil data survei KoboToolbox, memvalidasi skema, dan mengekspor dataset SPSS (.sav) rapi — memangkas waktu olah data manual lebih dari 80%.',
      tags: ['Python', 'pandas', 'pyreadstat'],
    },
    {
      name: 'Generator Sertifikat Massal',
      context: 'Kuliah Kerja Nyata (KKN)',
      description:
        'Skrip otomasi pembuatan ribuan sertifikat kegiatan secara personal langsung dari data spreadsheet peserta.',
      tags: ['Python', 'Pillow', 'openpyxl'],
    },
    {
      name: 'Alat Ukur Tinggi Badan Ultrasonik',
      context: 'Kuliah Kerja Nyata (KKN)',
      description:
        'Prototipe perangkat keras berbasis Arduino dengan sensor ultrasonik dan layar LCD untuk membantu pengukuran tinggi badan saat posyandu desa.',
      tags: ['Arduino Uno', 'HC-SR04', 'I2C LCD'],
    },
  ],
  aboutSection: {
    eyebrow: 'Tentang Saya',
    headingHtml: 'Developer yang menuntaskan sistem <span class="text-accent">dari hulu ke hilir</span>.',
    educationLabel: 'Pendidikan Saat Ini',
    university: 'Universitas Muhammadiyah Purwokerto',
    majorDetail: 'S1 Teknik Informatika · Semester 7 · Banyumas, Jawa Tengah',
    paragraphs: [
      'Saya membangun perangkat lunak mulai dari perancangan tabel database pertama, kontrak API, hingga antarmuka yang siap dipakai pengguna. Proyek utama saya, MTSMUHBMS, adalah perpustakaan digital multi-tenant yang aktif digunakan oleh lima SMP Muhammadiyah di Banyumas — saya rancang, bangun, dan deploy sendiri.',
      'Saat ini saya adalah mahasiswa Teknik Informatika semester 7 di Universitas Muhammadiyah Purwokerto. Selain aplikasi web, saya juga membangun aplikasi chat P2P tanpa internet, sistem akademik PHP, pipeline riset & OSINT Python, serta prototipe perangkat keras untuk kegiatan masyarakat.',
    ],
    stats: [
      { value: '5', label: 'Sekolah aktif memakai MTSMUHBMS' },
      { value: '6+', label: 'Aplikasi web, mobile & tools dirilis' },
      { value: '80%+', label: 'Kerja manual riset dipangkas' },
      { value: '2+', label: 'Tahun membangun sistem end-to-end' },
    ],
  },
  skillsSection: {
    eyebrow: 'Keahlian Teknis',
    title: 'Keahlian & Teknologi',
    subtitle:
      'Teknologi yang saya gunakan untuk membangun antarmuka frontend, API backend, pemodelan database, dan skrip otomasi.',
    groups: [
      {
        group: 'Frontend & Mobile',
        summary: 'Antarmuka responsif, PWA, dan manajemen state klien',
        items: ['Next.js', 'React', 'TypeScript', 'Astro', 'Tailwind CSS', 'Vite', 'Framer Motion'],
      },
      {
        group: 'Backend & API',
        summary: 'Layanan RESTful, autentikasi, ekspor PDF, dan pola MVC',
        items: ['Node.js', 'Express.js', 'PHP 8', 'Laravel', 'Custom MVC', 'JWT & Google OAuth', 'Zod'],
      },
      {
        group: 'Database & Data',
        summary: 'Pemodelan relasional, penyimpanan lokal, dan pipeline data',
        items: ['PostgreSQL', 'MySQL', 'Prisma ORM', 'IndexedDB', 'Python', 'pandas', 'pyreadstat'],
      },
      {
        group: 'Jaringan, Infra & Tools',
        summary: 'Komunikasi P2P real-time, OSINT, dan workflow deployment',
        items: ['WebRTC', 'WebSockets', 'Docker', 'Git', 'Cloudflare Tunnel', 'Vercel', 'Typer & Rich'],
      },
    ],
  },
  approachSection: {
    eyebrow: 'Pendekatan Kerja',
    title: 'Cara saya merancang, membangun, dan merilis perangkat lunak.',
    items: [
      {
        title: 'Menangani secara end-to-end',
        body: 'Saya terbiasa mengelola seluruh siklus pengembangan — skema database, autentikasi, API, UI, hingga deployment agar sistem berjalan stabil di dunia nyata.',
        tag: 'Full-Stack Ownership',
      },
      {
        title: 'Berangkat dari kebutuhan pengguna',
        body: 'Sebelum menulis kode, saya melihat langsung alur kerja admin, guru, dan siswa. Di Zensi, itu melahirkan dua mode presensi: scan QR cepat oleh siswa dan absensi manual 1 per 1 oleh guru.',
        tag: 'Product Thinking',
      },
      {
        title: 'Memilih teknologi yang terawat',
        body: 'TypeScript, PostgreSQL, Prisma, dan pola MVC yang rapi membuat pengembangan cepat sekaligus mudah dipahami oleh developer lain.',
        tag: 'Stack Pragmatis',
      },
      {
        title: 'Mengotomatiskan pekerjaan berulang',
        body: 'Mulai dari ekspor survei KoboToolbox ke SPSS hingga probing URL asinkron di IllegalWebHunter, saya mengubah pekerjaan manual berjam-jam menjadi tool yang cepat dan konsisten.',
        tag: 'Otomasi & Tooling',
      },
    ],
  },
  contactSection: {
    eyebrow: 'Kontak',
    headingHtml:
      'Mencari junior full-stack developer yang siap eksekusi? <span class="text-accent">Mari berdiskusi.</span>',
    subtitle:
      'Terbuka untuk peluang kerja remote junior developer (frontend, backend, maupun full-stack), proyek freelance, dan kolaborasi pengembangan sistem.',
    copyEmail: 'Salin email',
    copiedEmail: 'Tersalin!',
    downloadCv: 'Unduh CV',
    whatsappLabel: 'WhatsApp',
    githubLabel: 'GitHub',
    instagramLabel: 'Instagram',
    universityLine: 'Teknik Informatika (Semester 7) · Universitas Muhammadiyah Purwokerto',
  },
  footer: {
    builtWith: 'Dibangun dengan Astro & Tailwind CSS.',
    backToTop: 'Kembali ke atas',
  },
};

export const translations: Record<Lang, SiteContent> = { en, id };
export const defaultContent = en;
