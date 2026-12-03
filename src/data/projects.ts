import type { Lang } from './site';

export type LocalizedText = string | { en: string; id: string };

export type ProjectCategoryId = 'web' | 'security' | 'language-tools' | 'mobile' | 'data';

export type ProjectLink = {
  label: LocalizedText;
  href: string;
  kind?: 'primary' | 'secondary' | 'download';
  download?: boolean;
};

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: ProjectCategoryId;
  /** Optional custom category display label (falls back to the category's default label). */
  categoryLabel?: LocalizedText;
  badge?: LocalizedText;
  context?: LocalizedText;
  role?: LocalizedText;
  description: LocalizedText;
  /** Optional heading for the demo guide box (defaults to "Demo Guide" / "Panduan Demo"). */
  demoNoteTitle?: LocalizedText;
  /** Optional interactive demo instructions displayed as a highlight callout inside the card. */
  demoNote?: LocalizedText;
  highlights?: LocalizedText[];
  stack: string[];
  featured: boolean;
  /** Marks the main flagship case study with browser screenshot showcase on the landing page. */
  isFlagship?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  /** Additional links such as APK downloads or split frontend/backend repositories. */
  extraLinks?: ProjectLink[];
  /** ISO date (YYYY-MM-DD) — projects are automatically sorted newest-first. */
  createdAt: string;
}

export interface ProjectCategoryMeta {
  id: ProjectCategoryId;
  label: { en: string; id: string };
}

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  { id: 'web', label: { en: 'Web & Full-Stack', id: 'Web & Full-Stack' } },
  { id: 'security', label: { en: 'Web & Security', id: 'Web & Keamanan' } },
  { id: 'language-tools', label: { en: 'Language & Tools', id: 'Bahasa & Tools' } },
  { id: 'mobile', label: { en: 'Mobile & P2P', id: 'Mobile & P2P' } },
  { id: 'data', label: { en: 'Data & Hardware', id: 'Data & Hardware' } },
];

export const categoryLabelMap: Record<ProjectCategoryId, { en: string; id: string }> =
  Object.fromEntries(PROJECT_CATEGORIES.map((c) => [c.id, c.label])) as Record<
    ProjectCategoryId,
    { en: string; id: string }
  >;

export function resolveText(value: LocalizedText | undefined, lang: Lang): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en;
}

export function resolveTextPair(value: LocalizedText | undefined): { en: string; id: string } {
  if (!value) return { en: '', id: '' };
  if (typeof value === 'string') return { en: value, id: value };
  return { en: value.en, id: value.id || value.en };
}

export function getProjectCategoryLabel(project: ProjectItem): { en: string; id: string } {
  if (project.categoryLabel) {
    return resolveTextPair(project.categoryLabel);
  }
  return categoryLabelMap[project.category];
}

export function getProjectLinks(project: ProjectItem): ProjectLink[] {
  const links: ProjectLink[] = [];

  if (project.liveUrl) {
    links.push({
      label: { en: 'Live Demo', id: 'Live Demo' },
      href: project.liveUrl,
      kind: 'primary',
    });
  }

  if (project.extraLinks?.length) {
    links.push(...project.extraLinks);
  }

  if (project.repoUrl) {
    links.push({
      label: { en: 'Source Code', id: 'Source Code' },
      href: project.repoUrl,
      kind: 'secondary',
    });
  }

  return links;
}

/**
 * Centralized project catalog ("1 Day 1 Project" ready).
 * To add a new daily project, append/prepend an object here with `createdAt` (YYYY-MM-DD).
 * Sorting is automatic (newest `createdAt` first), and both `/` and `/projects` update automatically.
 */
export const projects: ProjectItem[] = [
  {
    id: 'klyra',
    title: 'Klyra — Client-Side Image Metadata Scrubber & Privacy Auditor',
    category: 'security',
    categoryLabel: 'Web & Security / Privacy Tools',
    badge: {
      en: '100% Client-Side · Lossless',
      id: '100% Client-Side · Lossless',
    },
    context: {
      en: 'Browser-Memory EXIF/XMP/IPTC Scrubber & GPS Auditor',
      id: 'Audit & Pembersih Metadata Foto Tanpa Upload Server',
    },
    description: {
      en: 'A privacy-focused web application to audit and remove hidden photo metadata (GPS coordinates, camera/phone model, capture timestamps, and EXIF/XMP/IPTC tags) directly in browser memory without uploading files to any server and without degrading image quality (lossless binary strip). Includes an interactive GPS location map and batch .ZIP download.',
      id: 'Aplikasi web untuk mengaudit dan menghapus data tersembunyi pada foto (koordinat GPS, jenis kamera/HP, waktu pengambilan, dan tag EXIF/XMP/IPTC) langsung di memori browser tanpa mengunggah foto ke server mana pun dan tanpa mengurangi kualitas gambar (lossless binary strip). Dilengkapi peta lokasi GPS interaktif dan fitur unduh batch .ZIP.',
    },
    demoNoteTitle: {
      en: 'Demo Guide',
      id: 'Panduan Demo',
    },
    demoNote: {
      en: 'Runs 100% in your browser with zero server uploads. No test photo handy? Click the "Coba Foto Contoh" (Try Sample Photo) button on the app page to instantly view GPS location detection and the metadata scrubbing flow.',
      id: 'Berjalan 100% di browser tanpa upload ke server. Tidak punya foto uji coba? Klik tombol Coba Foto Contoh di halaman aplikasi untuk langsung melihat deteksi lokasi GPS dan proses pembersihannya.',
    },
    highlights: [
      {
        en: 'Lossless binary ArrayBuffer parser and scrubber removing EXIF, XMP, and IPTC blocks entirely in browser memory.',
        id: 'Parser dan pembersih biner ArrayBuffer lossless yang menghapus blok EXIF, XMP, dan IPTC langsung di memori browser.',
      },
      {
        en: 'Interactive Leaflet GPS map preview for detected coordinates plus one-click batch .ZIP download via JSZip.',
        id: 'Pratinjau peta lokasi GPS interaktif dengan Leaflet serta unduh massal format .ZIP via JSZip.',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Binary ArrayBuffer Parser', 'Leaflet', 'JSZip'],
    featured: true,
    liveUrl: 'https://klyra-wipe.vercel.app/',
    repoUrl: 'https://github.com/ucup1127/metawipe',
    createdAt: '2026-12-04',
  },
  {
    id: 'zirla',
    title: 'Zirla — Local LAN Messenger & Secret Messaging App',
    category: 'mobile',
    categoryLabel: 'Web & Communication / Security',
    badge: {
      en: 'PWA + Android APK',
      id: 'PWA + APK Android',
    },
    context: {
      en: 'Zero-Internet LAN Peer-to-Peer & Secret Messaging',
      id: 'Komunikasi Lokal & Pesan Rahasia Tanpa Internet',
    },
    description: {
      en: 'A lightweight progressive web app (PWA) for secret messaging and local communication without relying on a public internet connection, utilizing a fast, private peer-to-peer / local network architecture ready to use directly from the browser or mobile devices.',
      id: 'Aplikasi komunikasi ringan berbasis web (PWA) untuk berkirim pesan rahasia dan komunikasi lokal tanpa bergantung pada koneksi internet publik, memanfaatkan arsitektur komunikasi peer-to-peer / lokal yang cepat, privat, dan siap digunakan langsung dari browser maupun perangkat mobile.',
    },
    highlights: [
      {
        en: 'Direct WebRTC peer-to-peer chat, group rooms, voice calls, and push-to-talk walkie-talkie over local networks.',
        id: 'Chat langsung peer-to-peer WebRTC, grup chat, voice call, dan fitur walkie-talkie di jaringan lokal.',
      },
      {
        en: 'Zero-internet QR code handshake, local IndexedDB persistence, client-side crypto, and installable Android APK.',
        id: 'Pairing QR code tanpa internet, penyimpanan lokal IndexedDB, enkripsi sisi klien, dan tersedia dalam bentuk APK Android.',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'WebRTC / Local Network', 'PWA'],
    featured: true,
    liveUrl: 'https://zirla.vercel.app/',
    extraLinks: [
      {
        label: { en: 'Download APK', id: 'Unduh APK' },
        href: '/downloads/Zirla.apk',
        kind: 'download',
        download: true,
      },
    ],
    repoUrl: 'https://github.com/ucup1127/zirla',
    createdAt: '2026-12-03',
  },
  {
    id: 'aegis-vault',
    title: 'Aegis Vault — Zero-Knowledge Personal Document Vault',
    category: 'security',
    categoryLabel: 'Web & Security / Full-Stack',
    badge: {
      en: 'Zero-Knowledge · Sandbox',
      id: 'Zero-Knowledge · Sandbox',
    },
    context: {
      en: 'Client-Side Encrypted Document Vault',
      id: 'Brankas Dokumen Digital Terenkripsi',
    },
    description: {
      en: 'A zero-knowledge digital document vault powered by client-side encryption (PBKDF2 key derivation + AES-256-GCM via Web Crypto API) and TOTP-based 2FA. All file and document title encryption and decryption happens entirely in browser memory before touching the server, ensuring neither the server nor the database can ever read your documents.',
      id: 'Aplikasi brankas penyimpanan dokumen digital berbasis arsitektur Zero-Knowledge dan enkripsi client-side (PBKDF2 key derivation + AES-256-GCM via Web Crypto API) dengan autentikasi 2FA berbasis TOTP. Seluruh proses enkripsi dan dekripsi file maupun judul dokumen dilakukan sepenuhnya di memori browser sebelum menyentuh server, sehingga server maupun database tidak pernah bisa membaca isi dokumen.',
    },
    demoNoteTitle: {
      en: 'Demo Guide (?demo=1 Sandbox)',
      id: 'Panduan Demo (Sandbox ?demo=1)',
    },
    demoNote: {
      en: 'Available in Portfolio Sandbox mode (?demo=1) running 100% client-side (browser session storage) without touching the production database. Click Auto-Fill Credentials on the Sandbox Demo card on the login page to populate the Master Passphrase and 8-digit OTP code, then upload files, preview PDFs/images, and inspect activity logs.',
      id: 'Tersedia dalam mode Portfolio Sandbox (?demo=1) yang berjalan 100% di sisi klien (browser session storage) tanpa menyentuh database produksi. Klik tombol Auto-Fill Credentials pada kartu Sandbox Demo di halaman login untuk mengisi Master Passphrase dan kode OTP 8-digit otomatis, lalu coba unggah, pratinjau PDF/gambar, dan cek log aktivitas.',
    },
    highlights: [
      {
        en: 'End-to-end client-side cryptography: PBKDF2 key derivation + AES-256-GCM for both file blobs and metadata titles.',
        id: 'Kriptografi penuh di sisi klien: derivasi kunci PBKDF2 + AES-256-GCM untuk isi file maupun judul dokumen.',
      },
      {
        en: 'Two-factor authentication with HMAC-SHA256 TOTP and isolated ?demo=1 browser sandbox mode.',
        id: 'Autentikasi 2FA berbasis HMAC-SHA256 TOTP serta mode sandbox ?demo=1 yang terisolasi di browser.',
      },
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Web Crypto API (AES-256-GCM, PBKDF2, HMAC-SHA256 TOTP)',
      'PostgreSQL',
      'Prisma',
      'Docker',
    ],
    featured: true,
    liveUrl: 'https://aegis.luthfiyusuf.me/?demo=1',
    repoUrl: 'https://github.com/ucup1127/aegis-vault',
    createdAt: '2026-12-02',
  },
  {
    id: 'nexa-lang',
    title: 'Nexa Lang (.ngpk) — Ngapak-Syntax Programming Language & Web Playground',
    category: 'language-tools',
    categoryLabel: 'Programming Language & Developer Tools',
    badge: {
      en: 'Web Playground · CLI · VS Code',
      id: 'Web Playground · CLI · VS Code',
    },
    context: {
      en: 'Experimental Ngapak-Syntax Language & Browser Playground',
      id: 'Bahasa Pemrograman Dialek Ngapak & Web Playground',
    },
    description: {
      en: 'An experimental programming language with Javanese Ngapak-dialect syntax (.ngpk file extension). Equipped with a CLI, interactive REPL mode, official Visual Studio Code extension, and an interactive Web Playground so anyone can write and run Ngapak code directly in the browser without installing anything.',
      id: 'Bahasa pemrograman eksperimental dengan sintaks berbasis bahasa Jawa dialek Ngapak (ekstensi .ngpk). Dilengkapi dengan CLI, mode interaktif REPL, ekstensi resmi Visual Studio Code, serta Web Playground interaktif sehingga siapa saja bisa langsung menulis dan menjalankan kode Ngapak langsung di browser tanpa instalasi.',
    },
    demoNoteTitle: {
      en: 'Demo Guide (Web Playground)',
      id: 'Panduan Demo (Web Playground)',
    },
    demoNote: {
      en: 'Click Live Demo to open the Web Playground and run Ngapak-dialect programming language code examples instantaneously in your browser.',
      id: 'Klik Live Demo untuk membuka Web Playground dan langsung menjalankan contoh kode bahasa pemrograman dialek Ngapak secara instan di browser.',
    },
    highlights: [
      {
        en: 'Custom lexer, parser, and runtime supporting Ngapak-flavored keywords and expressive control flow.',
        id: 'Lexer, parser, dan runtime kustom dengan kata kunci dialek Ngapak serta alur kontrol yang ekspresif.',
      },
      {
        en: 'Instant in-browser Web Playground alongside an interactive REPL CLI and official VS Code extension.',
        id: 'Web Playground instan di browser lengkap dengan CLI REPL interaktif serta ekstensi resmi Visual Studio Code.',
      },
    ],
    stack: ['Language Design', 'TypeScript', 'Web Playground', 'CLI & REPL', 'VS Code Extension'],
    featured: true,
    liveUrl: 'https://nexa-lang.vercel.app/',
    repoUrl: 'https://github.com/ucup1127/nexa-lang',
    createdAt: '2026-12-01',
  },
  {
    id: 'mtsmuhbms',
    title: {
      en: 'MTSMUHBMS — Muhapati Library',
      id: 'MTSMUHBMS — Perpustakaan Digital Muhapati',
    },
    category: 'web',
    categoryLabel: {
      en: 'Web & Full-Stack',
      id: 'Web & Full-Stack',
    },
    badge: {
      en: 'Production · 5 Schools',
      id: 'Produksi · 5 Sekolah',
    },
    context: {
      en: 'Multi-tenant digital library platform actively used by five Muhammadiyah junior high schools in Banyumas.',
      id: 'Platform perpustakaan digital multi-tenant yang aktif digunakan oleh lima SMP Muhammadiyah di Banyumas.',
    },
    role: {
      en: 'Sole Developer · Architecture, UI & Deployment',
      id: 'Developer Tunggal · Arsitektur, UI & Deployment',
    },
    description: {
      en: 'Built end-to-end so each school operates its own isolated workspace — users, catalog, physical loans, and fines — while a super admin oversees every tenant, backups, and system logs from one control plane.',
      id: 'Dibangun end-to-end agar setiap sekolah memiliki ruang kerja terisolasi — pengguna, katalog, peminjaman fisik, dan denda — sementara super admin mengelola seluruh sekolah, backup, dan log sistem dari satu pusat kendali.',
    },
    highlights: [
      {
        en: 'Multi-tenant isolation: separate school workspaces for students, books, loans, galleries, and profiles.',
        id: 'Isolasi multi-tenant: tiap sekolah mengelola data siswa, buku, peminjaman, galeri, dan profil masing-masing.',
      },
      {
        en: 'Dual catalog workflow: authenticated PDF digital reader plus physical book lending with barcodes, extensions, and fines.',
        id: 'Alur katalog ganda: pembaca PDF digital terautentikasi serta peminjaman buku fisik dengan barcode, perpanjangan, dan denda.',
      },
      {
        en: 'Role-based access across Visitor, Student, School Admin, and Super Admin with activity & audit logs.',
        id: 'Kontrol akses berbasis peran untuk Pengunjung, Siswa, Admin Sekolah, dan Super Admin lengkap dengan log aktivitas.',
      },
      {
        en: 'Bulk import/export tooling, maintenance mode controls, and automated database backup endpoints.',
        id: 'Fitur import/export massal, mode maintenance, serta endpoint backup database otomatis.',
      },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma 7', 'PostgreSQL', 'Tailwind CSS 4'],
    featured: true,
    isFlagship: true,
    liveUrl: 'https://mtsmuhbms.id',
    repoUrl: 'https://github.com/ucup1127/digital-library-mts',
    createdAt: '2026-08-01',
  },
  {
    id: 'zensi',
    title: 'Zensi',
    category: 'web',
    categoryLabel: {
      en: 'Web & Full-Stack',
      id: 'Web & Full-Stack',
    },
    badge: {
      en: '3-Role Academic System',
      id: 'Sistem 3 Peran',
    },
    context: {
      en: 'School Attendance & Academic Ops Platform',
      id: 'Sistem Presensi & Operasional Akademik Sekolah',
    },
    description: {
      en: 'A custom MVC PHP attendance system featuring dedicated interfaces and dashboards for Admins, Teachers, and Students — supporting both self-scan QR check-ins and manual 1-by-1 teacher roll calls.',
      id: 'Sistem presensi sekolah berbasis PHP MVC kustom dengan tampilan dan dashboard terpisah untuk Admin, Guru, dan Siswa — mendukung scan QR mandiri oleh siswa maupun presensi manual 1 per 1 oleh guru.',
    },
    highlights: [
      {
        en: 'Separate role-tailored views & layouts for Admin, Teacher (Guru), and Student (Siswa).',
        id: 'Tampilan dan layout berbeda sesuai peran untuk Admin, Guru, dan Siswa.',
      },
      {
        en: 'Dual attendance modes: rotating expiring QR scan by students or manual checklist by teachers.',
        id: 'Dua mode presensi: scan QR dinamis berbatas waktu oleh siswa atau checklist manual guru di kelas.',
      },
      {
        en: 'Teacher self-attendance via camera capture with automated photo watermarking.',
        id: 'Presensi mandiri guru menggunakan kamera dengan watermark foto otomatis.',
      },
      {
        en: 'Conflict-checked class schedules, grade promotion, Dompdf PDF recaps, and e-library SSO API.',
        id: 'Jadwal pelajaran anti-bentrok, kenaikan kelas, rekap PDF Dompdf, dan API SSO untuk e-library.',
      },
    ],
    stack: ['PHP 8.2+', 'Custom MVC', 'MySQL / PDO', 'Endroid QR', 'Dompdf', 'JavaScript'],
    featured: false,
    repoUrl: 'https://github.com/ucup1127/zensi',
    createdAt: '2026-05-10',
  },
  {
    id: 'illegal-web-hunter',
    title: 'IllegalWebHunter',
    category: 'security',
    categoryLabel: {
      en: 'Security & OSINT',
      id: 'Keamanan & OSINT',
    },
    badge: {
      en: 'OSINT & Web Panel',
      id: 'OSINT & Web Panel',
    },
    context: {
      en: 'Python OSINT & URL Reconnaissance Tool',
      id: 'Tool OSINT & Pengenalan URL Berbasis Python',
    },
    description: {
      en: 'Modular Python reconnaissance toolkit with a one-click local Web Control Panel and Rich CLI for discovering, normalizing, probing, and risk-scoring suspected illegal Indonesian websites.',
      id: 'Toolkit OSINT Python modular dengan Web Control Panel sekali klik dan Rich CLI untuk menemukan, menormalisasi, memeriksa, dan memberi skor risiko pada situs terindikasi ilegal di Indonesia.',
    },
    highlights: [
      {
        en: 'Targets online gambling (judol), digital phishing lures, .go.id/.ac.id SEO defacements, and piracy.',
        id: 'Mencakup deteksi judi online (judol), phishing/penipuan digital, defacement SEO domain .go.id/.ac.id/.sch.id, dan pembajakan.',
      },
      {
        en: 'Passive, read-only, size-capped async HTTP probing with strict URL canonicalization and deduplication.',
        id: 'Pemeriksaan HTTP asinkron pasif (read-only) dengan kanonisasi dan deduplikasi URL ketat.',
      },
      {
        en: 'Real-time Web UI with live progress bar, YAML keyword editor, candidate filters, and CSV/TXT export.',
        id: 'Web UI real-time dengan progress bar langsung, editor keyword YAML, filter kandidat, dan ekspor CSV/TXT.',
      },
    ],
    stack: ['Python 3.11+', 'httpx', 'BeautifulSoup4', 'Typer', 'Rich', 'PyYAML'],
    featured: false,
    repoUrl: 'https://github.com/ucup1127/IllegalWebHunter',
    createdAt: '2026-04-20',
  },
  {
    id: 'pride-digital-invitation',
    title: 'Pride Digital Invitation',
    category: 'web',
    categoryLabel: {
      en: 'Web & Full-Stack',
      id: 'Web & Full-Stack',
    },
    badge: {
      en: 'Separated FE + BE',
      id: 'FE + BE Terpisah',
    },
    context: {
      en: 'University Course Project · SaaS Invitation Studio',
      id: 'Proyek Tugas Kuliah · Studio Undangan Digital',
    },
    description: {
      en: 'Full-stack digital invitation builder with decoupled React frontend and Express/Prisma REST API — letting users customize templates, preview on mobile mockups, and complete checkout.',
      id: 'Platform pembuat undangan digital full-stack dengan frontend React dan REST API Express/Prisma terpisah — pengguna dapat menyesuaikan template, melihat pratinjau mockup HP, dan melakukan checkout.',
    },
    highlights: [
      {
        en: '82 ready-to-customize templates spanning 8 categories (Weddings, Graduation, Sempro, Birthdays, etc.).',
        id: '82 template siap edit dalam 8 kategori acara (Pernikahan, Wisuda, Sempro, Ulang Tahun, dll.).',
      },
      {
        en: 'Interactive live editor for typography, event schedules, location maps, colors, and background music.',
        id: 'Editor interaktif untuk teks, jadwal acara, peta lokasi, warna tema, dan musik latar.',
      },
      {
        en: 'REST backend with JWT + Google OAuth authentication, Zod validation, Excel export, and Xendit checkout.',
        id: 'Backend REST dengan autentikasi JWT + Google OAuth, validasi Zod, ekspor Excel, dan pembayaran Xendit.',
      },
    ],
    stack: ['React 18', 'Vite', 'Express.js', 'Prisma', 'Google OAuth', 'Xendit'],
    featured: false,
    liveUrl: 'https://pride-digitalinvitation.vercel.app/',
    extraLinks: [
      {
        label: { en: 'Frontend Code', id: 'Source Frontend' },
        href: 'https://github.com/ucup1127/pride-frontend',
        kind: 'secondary',
      },
      {
        label: { en: 'Backend Code', id: 'Source Backend' },
        href: 'https://github.com/ucup1127/pride-backend',
        kind: 'secondary',
      },
    ],
    createdAt: '2026-03-15',
  },
  {
    id: 'nexus-edu',
    title: 'Nexus Edu',
    category: 'web',
    categoryLabel: {
      en: 'EdTech & Web',
      id: 'EdTech & Web',
    },
    badge: {
      en: 'Learning Companion',
      id: 'Pendamping Belajar',
    },
    context: {
      en: 'AI-Assisted Study & Learning Application',
      id: 'Aplikasi Bantuan Belajar & Produktivitas Siswa',
    },
    description: {
      en: 'An interactive learning support application built to help students study more effectively, organize learning materials, and stay consistent with guided study workflows.',
      id: 'Aplikasi pendamping belajar interaktif yang dirancang untuk membantu siswa memahami materi lebih efektif, menata catatan belajar, dan menjaga konsistensi belajar.',
    },
    highlights: [
      {
        en: 'Designed around clear student study flows to reduce friction when reviewing materials.',
        id: 'Dirancang mengikuti alur belajar siswa agar lebih mudah mengulas materi.',
      },
      {
        en: 'Built collaboratively with structured prompts and iterative UI refinement for everyday usability.',
        id: 'Dibangun secara kolaboratif dengan iterasi antarmuka yang bersih untuk penggunaan harian.',
      },
    ],
    stack: ['Web Application', 'EdTech', 'Study Workflow'],
    featured: false,
    repoUrl: 'https://github.com/ucup1127/nexus-edu',
    createdAt: '2026-02-10',
  },
  {
    id: 'kobo-spss-pipeline',
    title: {
      en: 'Kobo to SPSS Data Pipeline',
      id: 'Pipeline Data Kobo ke SPSS',
    },
    category: 'data',
    categoryLabel: {
      en: 'Data & Research',
      id: 'Data & Riset',
    },
    badge: {
      en: 'Research Automation',
      id: 'Otomasi Riset',
    },
    context: {
      en: 'BiC-SMART Research · UMP & Banyumas Regency',
      id: 'Riset BiC-SMART · UMP & Pemkab Banyumas',
    },
    description: {
      en: 'Automated Python pipeline that fetches KoboToolbox survey submissions, validates schemas, and exports clean SPSS (.sav) datasets — cutting manual data prep by over 80%.',
      id: 'Pipeline Python otomatis yang mengambil data survei KoboToolbox, memvalidasi skema, dan mengekspor dataset SPSS (.sav) rapi — memangkas waktu olah data manual lebih dari 80%.',
    },
    stack: ['Python', 'pandas', 'pyreadstat'],
    featured: false,
    createdAt: '2025-11-20',
  },
  {
    id: 'bulk-certificate-generator',
    title: {
      en: 'Bulk Certificate Generator',
      id: 'Generator Sertifikat Massal',
    },
    category: 'language-tools',
    categoryLabel: {
      en: 'Automation Tooling',
      id: 'Alat Otomasi',
    },
    badge: {
      en: 'CLI Script',
      id: 'Skrip CLI',
    },
    context: {
      en: 'Community Service (KKN)',
      id: 'Kuliah Kerja Nyata (KKN)',
    },
    description: {
      en: 'Automated certificate rendering script generating thousands of personalized event certificates directly from spreadsheet rosters.',
      id: 'Skrip otomasi pembuatan ribuan sertifikat kegiatan secara personal langsung dari data spreadsheet peserta.',
    },
    stack: ['Python', 'Pillow', 'openpyxl'],
    featured: false,
    createdAt: '2025-09-05',
  },
  {
    id: 'ultrasonic-height-meter',
    title: {
      en: 'Ultrasonic Height Meter',
      id: 'Alat Ukur Tinggi Badan Ultrasonik',
    },
    category: 'data',
    categoryLabel: {
      en: 'Hardware & Embedded',
      id: 'Perangkat Keras & Embedded',
    },
    badge: {
      en: 'Arduino Prototype',
      id: 'Prototipe Arduino',
    },
    context: {
      en: 'Community Service (KKN)',
      id: 'Kuliah Kerja Nyata (KKN)',
    },
    description: {
      en: 'Hardware prototype using an ultrasonic sensor and LCD display to streamline accurate height checks during village health screenings.',
      id: 'Prototipe perangkat keras berbasis Arduino dengan sensor ultrasonik dan layar LCD untuk membantu pengukuran tinggi badan saat posyandu desa.',
    },
    stack: ['Arduino Uno', 'HC-SR04', 'I2C LCD'],
    featured: false,
    createdAt: '2025-08-25',
  },
];

export function getAllProjects(): ProjectItem[] {
  return [...projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getFeaturedProjects(maxTotal = 4): {
  flagship?: ProjectItem;
  items: ProjectItem[];
} {
  const sorted = getAllProjects();
  const featured = sorted.filter((p) => p.featured);
  const flagship = featured.find((p) => p.isFlagship);
  const remainingLimit = flagship ? Math.max(0, maxTotal - 1) : maxTotal;
  const items = featured.filter((p) => p !== flagship).slice(0, remainingLimit);
  return { flagship, items };
}

export function getCategoryCounts(items: ProjectItem[]): {
  id: 'all' | ProjectCategoryId;
  label: { en: string; id: string };
  count: number;
}[] {
  const allEntry = {
    id: 'all' as const,
    label: { en: 'All', id: 'Semua' },
    count: items.length,
  };

  const categoryEntries = PROJECT_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: cat.label,
    count: items.filter((p) => p.category === cat.id).length,
  })).filter((entry) => entry.count > 0);

  return [allEntry, ...categoryEntries];
}
