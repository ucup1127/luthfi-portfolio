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
    featuredEyebrow: string;
    featuredGridTitle: string;
    featuredGridSubtitle: string;
    exploreAllTitle: string;
    exploreAllDesc: string;
    exploreAllCta: string;
  };
  projectsArchive: {
    metaTitle: string;
    metaDescription: string;
    backHome: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
  };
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
    proof2: '11+ Shipped Projects',
    proof3: 'Informatics · Sem 7',
    ctaProjects: 'Explore projects',
    ctaCv: 'Download CV',
    activeFocusLabel: 'Active Focus',
    activeFocusValue: 'Aegis Vault · Nexa Lang · MTSMUHBMS',
    photoFallback: 'Photo coming soon',
  },
  techStripLabel: 'Core Technologies & Ecosystem',
  projectsSection: {
    eyebrow: 'Featured Work',
    title: "Projects I've Built & Shipped",
    subtitle:
      'Flagship production systems, zero-knowledge security tools, programming languages, and offline-first peer-to-peer apps.',
    featuredEyebrow: 'Featured Case Study',
    featuredGridTitle: 'More Featured Builds',
    featuredGridSubtitle: 'Recent highlights — view the full catalog for all projects, filters, and search.',
    exploreAllTitle: 'Want to see the rest of my work?',
    exploreAllDesc: 'Browse the full archive including academic systems, OSINT tools, data pipelines, and daily 1 Day 1 Project builds.',
    exploreAllCta: 'Explore All Projects',
  },
  projectsArchive: {
    metaTitle: 'Projects Archive — Luthfi Yusuf',
    metaDescription:
      'Complete archive of web applications, security tools, programming languages, offline P2P apps, and daily 1 Day 1 Project builds by Luthfi Yusuf.',
    backHome: 'Back to Home',
    eyebrow: 'Project Archive · 1 Day 1 Project',
    title: 'All Projects',
    subtitle:
      'A searchable, filterable catalog of everything I have built — from production multi-tenant platforms and zero-knowledge vaults to language tooling and community prototypes.',
    searchPlaceholder: 'Search project name, stack, or keyword...',
    clearSearch: 'Clear',
    emptyTitle: 'No matching projects found',
    emptySubtitle: 'Try a different keyword or switch back to another category.',
    resetFilters: 'Reset filters',
  },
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
      { value: '11+', label: 'Shipped web, mobile, security & CLI projects' },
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
    proof2: '11+ Proyek Rilis',
    proof3: 'Informatika · Smt 7',
    ctaProjects: 'Lihat proyek',
    ctaCv: 'Unduh CV',
    activeFocusLabel: 'Fokus Aktif',
    activeFocusValue: 'Aegis Vault · Nexa Lang · MTSMUHBMS',
    photoFallback: 'Foto segera hadir',
  },
  techStripLabel: 'Teknologi & Ekosistem Utama',
  projectsSection: {
    eyebrow: 'Karya Unggulan',
    title: 'Proyek yang Saya Bangun & Rilis',
    subtitle:
      'Sistem sekolah di lingkungan produksi, brankas enkripsi zero-knowledge, bahasa pemrograman, dan aplikasi komunikasi P2P offline.',
    featuredEyebrow: 'Studi Kasus Utama',
    featuredGridTitle: 'Proyek Unggulan Lainnya',
    featuredGridSubtitle: 'Pilihan terbaru — buka halaman arsip untuk melihat seluruh proyek, filter kategori, dan pencarian.',
    exploreAllTitle: 'Ingin menjelajahi seluruh karya saya?',
    exploreAllDesc: 'Lihat arsip lengkap termasuk sistem akademik, tool OSINT, pipeline riset data, dan proyek harian tantangan 1 Day 1 Project.',
    exploreAllCta: 'Lihat Semua Proyek',
  },
  projectsArchive: {
    metaTitle: 'Arsip Proyek — Luthfi Yusuf',
    metaDescription:
      'Daftar lengkap aplikasi web, tool keamanan, bahasa pemrograman, aplikasi P2P offline, serta proyek harian 1 Day 1 Project oleh Luthfi Yusuf.',
    backHome: 'Kembali ke Beranda',
    eyebrow: 'Arsip Proyek · 1 Day 1 Project',
    title: 'Semua Proyek',
    subtitle:
      'Katalog lengkap yang dapat dicari dan difilter berdasarkan kategori — mulai dari platform sekolah multi-tenant dan brankas zero-knowledge hingga tooling bahasa pemrograman.',
    searchPlaceholder: 'Cari nama proyek, teknologi, atau kata kunci...',
    clearSearch: 'Hapus',
    emptyTitle: 'Proyek tidak ditemukan',
    emptySubtitle: 'Coba kata kunci lain atau pilih kategori yang berbeda.',
    resetFilters: 'Reset filter',
  },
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
      { value: '11+', label: 'Proyek web, mobile, keamanan & CLI dirilis' },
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
