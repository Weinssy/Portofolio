import type { LocalizedText } from "@/lib/i18n";

export type ProjectCategory =
  | "web-app"
  | "information-systems"
  | "android"
  | "tools-ai";

export interface SecondaryLink {
  label: LocalizedText;
  url: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  featured: boolean;
  title: string;
  category: ProjectCategory;
  domainLabel: LocalizedText;
  year: string;
  role: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  approach: LocalizedText;
  capabilities: {
    en: readonly string[];
    id: readonly string[];
  };
  highlights: {
    en: readonly string[];
    id: readonly string[];
  };
  stack: readonly string[];
  image: string;
  imageAlt: LocalizedText;
  liveUrl?: string;
  secondaryLiveUrl?: SecondaryLink;
  repoUrl: string;
  secondaryRepoUrl?: SecondaryLink;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    slug: "hongo-study",
    index: "01",
    featured: true,
    title: "Hongo Study",
    category: "web-app",
    domainLabel: {
      en: "FULL-STACK EDTECH WEB APP",
      id: "APLIKASI WEB EDTECH FULL-STACK",
    },
    year: "2026",
    role: {
      en: "Sole Developer & Curriculum UI Builder",
      id: "Pengembang Tunggal & Perancang Antarmuka Kurikulum",
    },
    tagline: {
      en: "Japanese learning platform combining kana drills, JLPT N5-N4 grammar, and SM-2 spaced repetition.",
      id: "Platform belajar bahasa Jepang yang memadukan latihan aksara kana, tata bahasa JLPT N5-N4, dan pengulangan terjadwal SM-2.",
    },
    summary: {
      en: "Evolved from a typographic Japanese study portal (v1) into a full-stack Next.js and Supabase platform (v2) with user accounts, 192 seeded kana and JLPT N5 cards, adaptive quizzes, and offline guest mode.",
      id: "Berkembang dari portal belajar bahasa Jepang bertipografi autentik (v1) menjadi platform Next.js dan Supabase (v2) dengan akun pengguna, 192 kartu kana dan kosakata JLPT N5, kuis adaptif, serta mode tamu lokal.",
    },
    problem: {
      en: "Self-taught Japanese learners often juggle disconnected flashcard apps, separate kana charts, and static grammar blogs. Without scheduled recall or low-friction guest access, beginners drop off before mastering hiragana, katakana, and core JLPT N5 vocabulary.",
      id: "Pelajar bahasa Jepang otodidak sering berpindah-pindah antara aplikasi flashcard, tabel kana, dan catatan tata bahasa yang terpisah. Tanpa penjadwalan ulang terukur dan akses cepat tanpa wajib daftar, pemula mudah berhenti sebelum menguasai hiragana, katakana, dan kosakata dasar JLPT N5.",
    },
    approach: {
      en: "I built Hongo Study across two live iterations. Version 1 focuses on calibrated Japanese typography (Shippori Mincho and Zen Kaku Gothic New), semantic furigana toggles, romaji speed drills via WanaKana, and thematic JLPT N5-N4 references. Version 2 rebuilds the study loop on Next.js App Router and Supabase with an SM-2 spaced repetition engine, adaptive 10-question quizzes targeting weak cards, a streak dashboard, and full localStorage fallback for guests.",
      id: "Saya membangun Hongo Study dalam dua rilis live. Versi 1 berfokus pada tipografi Jepang terkalibrasi (Shippori Mincho dan Zen Kaku Gothic New), saklar furigana semantik, latihan refleks romaji dengan WanaKana, dan referensi JLPT N5-N4. Versi 2 merancang ulang alur belajar di atas Next.js App Router dan Supabase dengan mesin pengulangan terjadwal SM-2, kuis adaptif 10 soal yang memprioritaskan kartu terlemah, dashboard streak, dan mode tamu berbasis localStorage.",
    },
    capabilities: {
      en: [
        "192 structured study cards covering 46 hiragana, 46 katakana, and 100 JLPT N5 vocabulary items",
        "SM-2 spaced repetition study queue with Forget, Hard, Good, and Easy recall grading",
        "Adaptive 10-question quizzes supporting multiple-choice and romaji typing",
        "Progress dashboard tracking streaks, mastered cards, 7-day and 30-day activity charts, and daily goals",
        "Dual persistence: zero-login localStorage guest mode with optional Supabase account sync",
      ],
      id: [
        "192 kartu belajar terstruktur mencakup 46 hiragana, 46 katakana, dan 100 kosakata JLPT N5",
        "Antrean belajar pengulangan terjadwal SM-2 dengan penilaian Lupa, Sulit, Bisa, dan Gampang",
        "Kuis adaptif 10 soal berformat pilihan ganda dan ketik romaji dari kartu terlemah",
        "Dashboard progres yang menampilkan streak, kartu dikuasai, grafik aktivitas 7 dan 30 hari, serta target harian",
        "Penyimpanan ganda: mode tamu penuh lewat localStorage dan sinkronisasi akun Supabase Auth",
      ],
    },
    highlights: {
      en: [
        "Two live Vercel production deployments (v2 and v1)",
        "Automated Node test suites covering datasets, SM-2 scheduling, quiz logic, and progress",
        "Zero login friction on first visit with smooth account migration",
      ],
      id: [
        "Dua rilis produksi live di Vercel (v2 dan v1)",
        "Pengujian otomatis Node untuk dataset, mesin SM-2, logika kuis, dan progres",
        "Dapat langsung dipakai tanpa login pada kunjungan pertama",
      ],
    },
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Supabase Auth & DB",
      "SM-2 SRS",
      "WanaKana",
      "Capacitor",
    ],
    image: "/images/projects/hongo-study.png",
    imageAlt: {
      en: "Screenshot of Hongo Study v2 web application showing Japanese learning modules",
      id: "Tangkapan layar aplikasi web Hongo Study v2 yang menampilkan modul belajar bahasa Jepang",
    },
    liveUrl: "https://hongo-study-v2.vercel.app",
    secondaryLiveUrl: {
      label: { en: "Open Hongo Study v1", id: "Buka Hongo Study v1" },
      url: "https://hongo-study.vercel.app/",
    },
    repoUrl: "https://github.com/Weinssy/hongo-study-v2",
    secondaryRepoUrl: {
      label: { en: "View v1 Repository", id: "Lihat Repositori v1" },
      url: "https://github.com/Weinssy/Hongo-Study",
    },
  },
  {
    slug: "warteg-pak-sanam",
    index: "02",
    featured: true,
    title: "Warteg Pak Sanam Systems",
    category: "information-systems",
    domainLabel: {
      en: "UMKM POS & CATERING PLATFORM",
      id: "SISTEM POS & KATERING UMKM",
    },
    year: "2026",
    role: {
      en: "Project Manager, System Analyst, & Backend/DB Lead",
      id: "Project Manager, System Analyst, & Backend/Database Lead",
    },
    tagline: {
      en: "Two isolated Next.js and Supabase web systems for Warteg Pak Sanam: daily cashier POS bookkeeping and H-1 catering orders.",
      id: "Dua sistem web Next.js dan Supabase terisolasi untuk Warteg Pak Sanam: kasir POS arus kas harian dan pemesanan katering H-1.",
    },
    summary: {
      en: "Built for real UMKM partner Warteg Pak Sanam in Cilandak Barat, South Jakarta, separating daily dine-in/take-away POS and cashflow bookkeeping (MPSI) from H-1 boxed catering orders with QRIS verification (RPL).",
      id: "Dibangun untuk mitra UMKM Warteg Pak Sanam di Cilandak Barat, Jakarta Selatan, memisahkan operasional kasir harian dan pembukuan arus kas (MPSI) dari sistem pre-order katering nasi box berverifikasi QRIS (RPL).",
    },
    problem: {
      en: "Small culinary businesses often mix daily counter cash transactions with large boxed catering pre-orders in paper notebooks. That makes daily kitchen capacity tracking, QRIS payment verification, shift closing balances, and cashflow bookkeeping slow and error-prone.",
      id: "Usaha kuliner UMKM sering mencampur catatan kasir harian dengan pesanan katering nasi box di buku tulis. Akibatnya, pemantauan kuota dapur harian, verifikasi pembayaran QRIS, tutup kasir per shift, dan pembukuan arus kas rawan selisih.",
    },
    approach: {
      en: "Across our Software Engineering (RPL) and IS Project Management (MPSI) teams, I led system analysis, database schema modeling, and backend security. We isolated the two systems across separate Supabase projects and repositories: the live Catering Web App manages menus, daily 120-box kitchen quotas, QRIS verification, and order statuses under documented Waterfall SDLC; the MPSI Fast POS system implements Next.js 15, Tailwind CSS v4, Zod validation, strict PostgreSQL 17 Row Level Security (zero anonymous access), role-based owner/kasir Auth, and atomic RPC transactions.",
      id: "Pada tim Rekayasa Perangkat Lunak (RPL) dan Manajemen Proyek Sistem Informasi (MPSI), saya memimpin analisis sistem, pemodelan basis data, dan keamanan backend. Kedua sistem diisolasi pada proyek Supabase dan repositori terpisah: aplikasi Katering (live di Vercel) mengelola menu, kuota harian 120 box, verifikasi QRIS, dan status pesanan sesuai dokumentasi SDLC; sistem POS Kasir Harian memakai Next.js 15, Tailwind CSS v4, validasi Zod, Row Level Security PostgreSQL 17 ketat tanpa akses anonim, autentikasi peran owner/kasir, dan transaksi RPC atomik.",
    },
    capabilities: {
      en: [
        "Live H-1 catering order flow with menu management, daily kitchen quota guard, and QRIS verification",
        "Fast POS module for dine-in and take-away counter orders with receipt printing and shift closing",
        "Role-based staff authentication (owner and kasir) protected by strict PostgreSQL 17 RLS policies",
        "Atomic PostgreSQL RPC writes and daily operational expense plus cashflow reporting",
        "Complete SDLC documentation, RACI governance, and Vitest plus black-box QA test coverage",
      ],
      id: [
        "Alur pemesanan katering H-1 live dengan pengelolaan menu, batas kuota dapur harian, dan verifikasi QRIS",
        "Modul kasir cepat untuk transaksi dine-in dan take-away lengkap dengan cetak struk dan tutup kasir",
        "Autentikasi staf berbasis peran (owner dan kasir) dilindungi kebijakan RLS PostgreSQL 17 ketat",
        "Transaksi PostgreSQL RPC atomik serta pencatatan pengeluaran dan laporan arus kas harian",
        "Dokumentasi SDLC lengkap, pembagian peran RACI, serta pengujian Vitest dan black-box QA",
      ],
    },
    highlights: {
      en: [
        "Real South Jakarta UMKM partner: Warteg Pak Sanam, Jalan BDN 1, Cilandak Barat",
        "Strict database isolation between daily POS cashflow and H-1 catering operations",
        "Live catering web app deployed on Vercel with full source repositories",
      ],
      id: [
        "Mitra UMKM nyata Jakarta Selatan: Warteg Pak Sanam, Jalan BDN 1, Cilandak Barat",
        "Isolasi basis data penuh antara kasir harian POS dan pemesanan katering H-1",
        "Aplikasi web katering sudah live di Vercel beserta repositori kode sumber lengkap",
      ],
    },
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase",
      "PostgreSQL 17 & RLS",
      "Zod",
      "Vitest",
    ],
    image: "/images/projects/warteg-pak-sanam.png",
    imageAlt: {
      en: "Screenshot of the live Warteg Pak Sanam web catering and UMKM information system",
      id: "Tangkapan layar sistem informasi katering dan UMKM Warteg Pak Sanam yang sedang live",
    },
    liveUrl: "https://project-rpl-warteg-catering.vercel.app/",
    repoUrl: "https://github.com/Weinssy/Project-MPSI-Warteg-POS",
    secondaryRepoUrl: {
      label: { en: "View Catering (RPL) Repo", id: "Lihat Repo Katering (RPL)" },
      url: "https://github.com/Weinssy/Project-RPL-Warteg-Catering",
    },
  },
  {
    slug: "bio-smart",
    index: "03",
    featured: true,
    title: "Bio Smart",
    category: "web-app",
    domainLabel: {
      en: "INTERACTIVE BIOLOGY & 3D ATLAS",
      id: "BIOLOGI INTERAKTIF & ATLAS 3D",
    },
    year: "2026",
    role: {
      en: "Sole Developer & Interactive Lab Builder",
      id: "Pengembang Tunggal & Perancang Lab Interaktif",
    },
    tagline: {
      en: "Offline-ready high-school biology web app with 8 modules, osmosis virtual lab, formative quizzes, and a 3D anatomy atlas.",
      id: "Aplikasi web biologi SMA siap offline berisi 8 modul, lab virtual osmosis, kuis formatif, dan atlas anatomi 3D.",
    },
    summary: {
      en: "Built with React 19, Vite, Tailwind CSS, and Three.js so high-school students can study 38 biology subtopics, run virtual lab simulations, inspect 3D anatomy models, and take quizzes directly in the browser without creating an account.",
      id: "Dibangun dengan React 19, Vite, Tailwind CSS, dan Three.js agar siswa SMA dapat mempelajari 38 subtopik biologi, mencoba simulasi praktikum virtual, mengamati model anatomi 3D, dan mengerjakan kuis langsung di browser tanpa akun.",
    },
    problem: {
      en: "High-school biology textbooks explain dynamic processes like osmosis and 3D human anatomy through flat diagrams, while many study portals lock core lessons behind login walls or require constant internet access.",
      id: "Buku teks biologi SMA menjelaskan proses dinamis seperti osmosis dan anatomi 3D hanya lewat gambar datar, sementara banyak portal belajar mengunci materi di balik akun atau bergantung penuh pada koneksi internet.",
    },
    approach: {
      en: "I structured Bio Smart as an installable Progressive Web App powered by React 19, React Router, Vite, and vite-plugin-pwa. Students open any of the 8 modules and 38 subtopics immediately, zoom through interactive diagrams using react-zoom-pan-pinch, experiment inside the virtual osmosis lab, explore local Three.js 3D anatomy scenes, and verify comprehension across 8 formative quizzes covered by Node tests and Playwright end-to-end checks.",
      id: "Saya merancang Bio Smart sebagai Progressive Web App berbasis React 19, React Router, Vite, dan vite-plugin-pwa. Siswa dapat langsung membuka 8 modul dan 38 subtopik, memperbesar diagram interaktif dengan react-zoom-pan-pinch, bereksperimen di lab virtual osmosis, mengamati anatomi 3D berbasis Three.js, serta mengerjakan 8 kuis formatif yang diuji dengan Node test runner dan Playwright E2E.",
    },
    capabilities: {
      en: [
        "Structured curriculum catalog with 8 high-school biology modules and 38 subtopics",
        "Interactive zoomable diagrams powered by react-zoom-pan-pinch",
        "Virtual biology laboratory featuring interactive osmosis experiments",
        "WebGL 3D anatomy atlas rendered with Three.js",
        "8 formative quizzes and offline PWA caching via vite-plugin-pwa with zero login required",
      ],
      id: [
        "Katalog materi terstruktur berisi 8 modul biologi SMA dan 38 subtopik",
        "Diagram interaktif yang dapat diperbesar dan digeser menggunakan react-zoom-pan-pinch",
        "Laboratorium biologi virtual dengan simulasi praktikum osmosis interaktif",
        "Atlas anatomi 3D WebGL yang dirender menggunakan Three.js",
        "8 kuis formatif dan dukungan PWA offline melalui vite-plugin-pwa tanpa akun",
      ],
    },
    highlights: {
      en: [
        "8 modules, 38 subtopics, and 8 formative quizzes live on GitHub Pages",
        "Automated testing with Node test runner and Playwright E2E",
        "Offline-capable lessons, quizzes, and simulations after initial visit",
      ],
      id: [
        "8 modul, 38 subtopik, dan 8 kuis formatif live di GitHub Pages",
        "Teruji otomatis dengan Node test runner dan Playwright E2E",
        "Materi, kuis, dan simulasi dapat dipakai secara offline setelah cache tersimpan",
      ],
    },
    stack: [
      "React 19",
      "Vite",
      "React Router",
      "Three.js",
      "Tailwind CSS",
      "PWA (vite-plugin-pwa)",
      "Playwright",
    ],
    image: "/images/projects/bio-smart.png",
    imageAlt: {
      en: "Screenshot of Bio Smart biology learning web app with module catalog and interactive visuals",
      id: "Tangkapan layar aplikasi belajar biologi Bio Smart dengan katalog modul dan visual interaktif",
    },
    liveUrl: "https://weinssy.github.io/Bio-Smart/",
    repoUrl: "https://github.com/Weinssy/Bio-Smart",
  },
  {
    slug: "fast-track",
    index: "04",
    featured: false,
    title: "Fast Track",
    category: "android",
    domainLabel: {
      en: "NATIVE ANDROID FINANCE APP",
      id: "APLIKASI KEUANGAN ANDROID NATIVE",
    },
    year: "2026",
    role: {
      en: "Sole Android Developer",
      id: "Pengembang Android Tunggal",
    },
    tagline: {
      en: "Local-first Android daily expense tracker (v3.0.0) with custom 000 keypad, built-in Split Bill sync, analytics, and Glance widget.",
      id: "Aplikasi pencatat pengeluaran harian Android local-first (v3.0.0) dengan keypad 000, sinkron Split Bill, analitik, dan widget Glance.",
    },
    summary: {
      en: "Built in Kotlin and Jetpack Compose with Room DB and DataStore for fast private expense logging on Android 8.0+, featuring recurring bills, daily/monthly budgets, CSV/JSON backups, and automatic Split Bill settlement syncing.",
      id: "Dibangun dengan Kotlin, Jetpack Compose, Room DB, dan DataStore untuk pencatatan pengeluaran cepat dan privat di Android 8.0+, dilengkapi tagihan rutin, anggaran harian/bulanan, ekspor CSV/JSON, serta sinkronisasi patungan otomatis.",
    },
    problem: {
      en: "Most personal finance apps require account creation, cloud sync, and long multi-field forms for a simple coffee purchase, causing people to stop recording daily spending after a few days.",
      id: "Sebagian besar aplikasi keuangan mewajibkan akun, sinkronisasi cloud, dan formulir panjang hanya untuk mencatat pembelian harian sederhana, sehingga pengguna cepat berhenti mencatat.",
    },
    approach: {
      en: "I designed Fast Track v3.0.0 around immediate thumb input on Android: a dedicated numeric keypad with a 000 shortcut for Rupiah amounts, inline category chips, Room DB v3 persistence, and zero telemetry. Version 3 also embeds a multi-session Split Bill engine that imports receipts from my Split Bill Kelompok web app and automatically keeps the user's own share synced as a single personal expense without duplicate entries.",
      id: "Saya merancang Fast Track v3.0.0 agar pencatatan selesai dalam hitungan detik: keypad angka khusus lengkap dengan tombol 000 untuk nominal Rupiah, chip kategori inline, penyimpanan Room DB v3, dan tanpa pelacakan cloud. Versi 3 juga menanamkan modul Split Bill multi-sesi yang terhubung dengan format nota web Split Bill Kelompok dan otomatis menyinkronkan jatah pribadi tanpa pencatatan ganda.",
    },
    capabilities: {
      en: [
        "Fast numeric keypad with 000 shortcut, inline categories, optional notes, and haptic feedback",
        "Built-in Split Bill module with weighted shares, tax/discount math, minimal transfers, and auto-sync",
        "Dedicated History screen with search, category chips, daily subtotals, and swipe-to-delete undo",
        "Analytics views across 7-day, current month, and previous month ranges plus monthly budget progress",
        "Recurring monthly bills, Jetpack Glance home-screen widget, JSON/CSV backup, and GitHub Releases updater",
      ],
      id: [
        "Keypad cepat dengan tombol 000, kategori inline, catatan opsional, dan umpan balik haptic",
        "Modul Split Bill bawaan dengan porsi bobot, pajak/diskon, transfer minimal, dan sinkron otomatis",
        "Layar Riwayat khusus dengan pencarian, filter kategori, subtotal harian, dan hapus geser dengan undo",
        "Analitik rentang 7 hari, bulan ini, dan bulan lalu lengkap dengan progres anggaran bulanan",
        "Tagihan rutin bulanan, widget layar utama Jetpack Glance, cadangan JSON/CSV, dan pembaruan GitHub Releases",
      ],
    },
    highlights: {
      en: [
        "100% local-first privacy with Room DB and DataStore on Android 8.0+ (API 26+)",
        "Interoperable JSON receipt format shared with Split Bill Kelompok web app",
        "Full Dark, Light, and System themes synced through Jetpack Glance widgets",
      ],
      id: [
        "100% local-first dan privat menggunakan Room DB serta DataStore di Android 8.0+ (API 26+)",
        "Format nota JSON saling terhubung dengan aplikasi web Split Bill Kelompok",
        "Tema Gelap, Terang, dan Sistem konsisten hingga ke widget Jetpack Glance",
      ],
    },
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Room DB",
      "DataStore",
      "Jetpack Glance",
      "Material 3",
      "CSV & JSON Export",
    ],
    image: "/images/projects/fast-track.png",
    imageAlt: {
      en: "Code-faithful mobile preview of Fast Track Android expense tracker keypad, analytics, and split bill screens",
      id: "Pratinjau antarmuka mobile Fast Track Android menampilkan keypad cepat, analitik, dan layar split bill",
    },
    repoUrl: "https://github.com/Weinssy/Fast-Track",
  },
  {
    slug: "duesoon",
    index: "05",
    featured: false,
    title: "DueSoon",
    category: "android",
    domainLabel: {
      en: "ANDROID DEADLINE & FOCUS APP",
      id: "APLIKASI DEADLINE & FOKUS ANDROID",
    },
    year: "2026",
    role: {
      en: "Sole Android Developer",
      id: "Pengembang Android Tunggal",
    },
    tagline: {
      en: "Calm, local-first Android deadline reminder and Pomodoro focus companion with Glance widgets and Foreground Service timers.",
      id: "Aplikasi pengingat deadline dan pendamping fokus Pomodoro Android local-first dengan widget Glance dan timer Foreground Service.",
    },
    summary: {
      en: "Built in Kotlin, Jetpack Compose, and Room DB to help students see what needs attention next, pairing recurring deadlines and calendar density indicators with an accurate background Pomodoro timer and Fokus Kuliah JSON backup import.",
      id: "Dibangun dengan Kotlin, Jetpack Compose, dan Room DB untuk membantu mahasiswa memprioritaskan tenggat terdekat, memadukan kalender kepadatan tugas, timer Pomodoro latar belakang, serta impor cadangan JSON dari Fokus Kuliah.",
    },
    problem: {
      en: "Students often spread assignment due dates across chat apps while running separate timers that drift or stop when the phone screen locks. Heavy productivity suites add clutter instead of showing the single next deadline.",
      id: "Mahasiswa kerap mencatat deadline di obrolan terpisah sementara timer belajar berhenti saat layar ponsel dikunci. Aplikasi produktivitas yang terlalu padat justru menyulitkan melihat tugas paling mendesak.",
    },
    approach: {
      en: "I built DueSoon around calm visual priority and reliable Android background execution. It combines Room database persistence, recurring schedules, a Jetpack Glance home widget, and a timestamp-driven Foreground Service Pomodoro timer with persistent Pause/Resume/Skip notification controls. It also imports JSON backups straight from my Fokus Kuliah web app and supports portable SAF backups plus GitHub Releases in-app updates.",
      id: "Saya membangun DueSoon dengan fokus prioritas tenang dan eksekusi latar Android yang andal. Aplikasi memadukan Room DB, jadwal berulang, widget Jetpack Glance, dan timer Pomodoro berbasis timestamp melalui Foreground Service dengan kontrol notifikasi persisten. DueSoon juga mendukung impor cadangan JSON langsung dari web Fokus Kuliah, backup portabel SAF, serta pembaruan in-app GitHub Releases.",
    },
    capabilities: {
      en: [
        "Priority-sorted Home list with search, course filters, recurring deadlines, and Calendar density view",
        "Full Pomodoro cycle (Focus, Short Break, Long Break) linked directly to active assignments",
        "Timestamp-based Foreground Service timer with persistent lock-screen notification controls",
        "Local focus analytics: weekly minutes, daily streaks, 7-day bar chart, and distribution per course",
        "Portable SAF JSON backup/restore, Fokus Kuliah web import, and GitHub Releases in-app APK updater",
      ],
      id: [
        "Daftar Beranda terurut prioritas dengan pencarian, filter mata kuliah, tugas berulang, dan tampilan Kalender",
        "Siklus Pomodoro penuh (Fokus, Istirahat Singkat, Istirahat Panjang) tertaut langsung ke target tugas",
        "Timer Foreground Service berbasis timestamp dengan kontrol notifikasi persisten saat layar terkunci",
        "Statistik fokus lokal: total menit mingguan, streak harian, grafik 7 hari, dan sebaran per mata kuliah",
        "Backup/restore SAF portabel, impor data web Fokus Kuliah, dan pembaruan APK in-app dari GitHub Releases",
      ],
    },
    highlights: {
      en: [
        "Warm Campus Paper & Ink theme palette (#F6F2EA paper, #B8432E terracotta, #1F6E58 sage)",
        "Direct data portability with Fokus Kuliah web JSON backup schema",
        "Atomic Room transaction restore and Jetpack Glance home-screen widget",
      ],
      id: [
        "Palet tema Kertas & Tinta Kampus yang tenang (#F6F2EA, terakota #B8432E, sage #1F6E58)",
        "Portabilitas data langsung dari skema cadangan JSON web Fokus Kuliah",
        "Pemulihan atomik lewat transaksi Room dan widget layar utama Jetpack Glance",
      ],
    },
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Room DB",
      "Kotlin Serialization",
      "Foreground Service",
      "Jetpack Glance",
      "Android SAF",
    ],
    image: "/images/projects/duesoon.png",
    imageAlt: {
      en: "Code-faithful mobile preview of DueSoon Android deadline list, Campus Paper theme, and Pomodoro focus timer",
      id: "Pratinjau antarmuka mobile DueSoon Android menampilkan daftar deadline, tema Kertas Kampus, dan timer fokus Pomodoro",
    },
    repoUrl: "https://github.com/Weinssy/DueSoon",
  },
  {
    slug: "monoroutine",
    index: "06",
    featured: false,
    title: "MonoRoutine",
    category: "web-app",
    domainLabel: {
      en: "MINIMALIST HABIT & TASK PWA",
      id: "PWA KEBIASAAN & TUGAS MONOKROM",
    },
    year: "2026",
    role: {
      en: "Sole Developer",
      id: "Pengembang Tunggal",
    },
    tagline: {
      en: "Monochrome Progressive Web App for daily habits and deadlines with Web Audio synthesized alarms and Wake Lock focus mode.",
      id: "Progressive Web App monokrom untuk rutinitas harian dan deadline dengan alarm sintetis Web Audio serta mode layar siaga.",
    },
    summary: {
      en: "A distraction-free client-side PWA built with HTML5, Vanilla JavaScript, and browser Web APIs: synthesized alarms without external audio files, H-2/H-1 deadline alerts, daily reflection journals, and JSON/CSV/TXT/PDF export.",
      id: "PWA sisi klien bebas distraksi yang dibangun dengan HTML5, Vanilla JavaScript, dan Web API: alarm sintetis tanpa berkas audio eksternal, pengingat deadline H-2/H-1, jurnal refleksi harian, serta ekspor JSON/CSV/TXT/PDF.",
    },
    problem: {
      en: "Habit trackers often overload screens with bright gamification banners and require subscriptions just to export personal logs or hear a reliable reminder alarm.",
      id: "Pelacak kebiasaan sering memadati layar dengan gamifikasi mencolok dan meminta langganan berbayar hanya untuk mengekspor catatan pribadi atau menyetel alarm pengingat.",
    },
    approach: {
      en: "I built MonoRoutine as a strict monochrome Progressive Web App running 100% in the browser. It synthesizes four distinct alarm presets natively through the Web Audio API, keeps the display awake during focus sessions via the Screen Wake Lock API, schedules H-2 (48h) and H-1 (24h) deadline reminders via Web Notifications, and exports clean backups in four formats.",
      id: "Saya membangun MonoRoutine sebagai Progressive Web App monokrom yang berjalan 100% di browser. Aplikasi membangkitkan empat preset nada alarm langsung melalui Web Audio API, menjaga layar tetap menyala lewat Screen Wake Lock API, memberi notifikasi tenggat H-2 (48 jam) dan H-1 (24 jam), serta menyediakan ekspor cadangan dalam empat format.",
    },
    capabilities: {
      en: [
        "Routine tracker with 4 built-in Web Audio API synthesized alarm presets and snooze control",
        "Deadline manager sorting upcoming tasks with automated H-2 and H-1 alert windows",
        "Daily streak counter and timestamped reflection journal",
        "Screen Wake Lock standby mode for uninterrupted desk focus",
        "Client-side localStorage persistence with JSON, CSV, TXT, and printable PDF export",
      ],
      id: [
        "Pelacak rutinitas dengan 4 preset alarm sintetis Web Audio API bawaan dan fitur tunda",
        "Pengelola tugas dengan pengurutan tenggat terdekat dan pengingat H-2 serta H-1",
        "Penghitung streak konsistensi harian dan jurnal refleksi bertimestamp otomatis",
        "Mode siaga Screen Wake Lock agar layar tetap aktif saat sesi fokus",
        "Penyimpanan localStorage sisi klien dengan ekspor/impor JSON, CSV, TXT, dan cetak PDF",
      ],
    },
    highlights: {
      en: [
        "Installable offline PWA live on GitHub Pages with zero external backend",
        "Zero external audio files required thanks to Web Audio synthesis",
        "Multi-format backup portability (JSON, CSV, TXT, PDF)",
      ],
      id: [
        "PWA offline siap pasang yang live di GitHub Pages tanpa backend eksternal",
        "Tanpa berkas audio eksternal berkat sintesis Web Audio API",
        "Cadangan multi-format lengkap (JSON, CSV, TXT, dan cetak PDF)",
      ],
    },
    stack: [
      "HTML5",
      "Vanilla JavaScript",
      "Tailwind CSS",
      "Web Audio API",
      "Screen Wake Lock API",
      "PWA",
    ],
    image: "/images/projects/monoroutine.png",
    imageAlt: {
      en: "Screenshot of MonoRoutine minimalist monochrome habit and task tracker PWA",
      id: "Tangkapan layar MonoRoutine, PWA pelacak kebiasaan dan tugas bergaya monokrom minimalis",
    },
    liveUrl: "https://weinssy.github.io/MonoRoutine-Web-App/",
    repoUrl: "https://github.com/Weinssy/MonoRoutine-Web-App",
  },
  {
    slug: "short-video-agent-kit",
    index: "07",
    featured: false,
    title: "Short Video Agent Kit",
    category: "tools-ai",
    domainLabel: {
      en: "AI AGENT SKILLS & REMOTION KIT",
      id: "PAKET SKILL AGENT & REMOTION 60FPS",
    },
    year: "2026",
    role: {
      en: "Creator & Tooling Engineer",
      id: "Pembuat & Engineer Tooling",
    },
    tagline: {
      en: "Dual-Track production kit for 9:16 vertical short-form videos: phone AI web rendering (30fps) and desktop Remotion (60fps).",
      id: "Kit produksi Dual-Track untuk video vertikal 9:16: jalur HP/AI Web (30fps) dan jalur desktop Remotion (60fps).",
    },
    summary: {
      en: "An open-source agent skill pack, curated installer, and Remotion 60fps starter template for producing 1080x1920 vertical videos for TikTok, Instagram Reels, and YouTube Shorts with FFmpeg silence-synced voiceover timing and -14 LUFS loudness normalization.",
      id: "Paket skill siap pakai untuk coding agent, installer terkurasi, dan starter template Remotion 60fps untuk memproduksi video vertikal 1080x1920 bagi TikTok, Reels, dan Shorts lengkap dengan sinkronisasi jeda VO FFmpeg serta normalisasi audio -14 LUFS.",
    },
    problem: {
      en: "Producing repeatable, high-craft 9:16 animated explainer videos with AI agents usually breaks down between script pacing, voiceover alignment, and inconsistent rendering setups across phone-only and desktop workflows.",
      id: "Membuat video vertikal 9:16 secara konsisten bersama AI agent sering gagal di sinkronisasi tempo suara, pembagian adegan, serta perbedaan perangkat antara kreator bermodal HP dan pengguna PC lokal.",
    },
    approach: {
      en: "I packaged the workflow into two explicit tracks inside one TypeScript repository: Track A (`mobile-canvas-render`) lets phone-only creators render 1080x1920 30fps MP4 clips inside web AI sandboxes from a single SKILL.md plus audio file; Track B bundles agent skills (`wein-story-script`, `wein-story-render`, `repo-showcase-video`) with a Remotion 60fps starter template, `ffmpeg silencedetect` beat synchronization, and `-14 LUFS` audio normalization.",
      id: "Saya mengemas seluruh alur kerja ke dalam dua jalur terstruktur di satu repositori TypeScript: Jalur A (`mobile-canvas-render`) memungkinkan kreator bermodal HP merender MP4 1080x1920 30fps langsung di sandbox AI Web dari satu berkas SKILL.md dan rekaman suara; Jalur B memadukan paket skill agent (`wein-story-script`, `wein-story-render`, `repo-showcase-video`) bersama starter Remotion 60fps, sinkronisasi jeda `ffmpeg silencedetect`, dan normalisasi audio `-14 LUFS`.",
    },
    capabilities: {
      en: [
        "Dual-Track architecture supporting both Phone/AI Web (30fps) and Desktop Remotion (60fps)",
        "Reusable 1080x1920 React Remotion starter template for stickman and papercut visual beats",
        "Voiceover timing pipeline using ffmpeg silencedetect and ffprobe frame alignment",
        "Automated broadcast loudness normalization to -14 LUFS for short-form social platforms",
        "Curated agent skill installer compatible with Antigravity, Claude Code, Codex, and Cursor",
      ],
      id: [
        "Arsitektur Dual-Track untuk jalur HP/AI Web (30fps) sekaligus Desktop Remotion (60fps)",
        "Starter template React Remotion 1080x1920 untuk visual animasi stickman dan papercut",
        "Alur sinkronisasi waktu voiceover memakai ffmpeg silencedetect dan ffprobe",
        "Normalisasi loudness audio otomatis ke -14 LUFS sesuai standar platform video pendek",
        "Installer skill agent terkurasi untuk Antigravity, Claude Code, Codex, dan Cursor",
      ],
    },
    highlights: {
      en: [
        "Open-source TypeScript and Remotion 60fps vertical video kit",
        "Clear documentation with honest sandbox constraints for mobile AI users",
        "Cross-agent skill packaging ready for repeatable creator pipelines",
      ],
      id: [
        "Kit video vertikal TypeScript dan Remotion 60fps bersifat open-source",
        "Dokumentasi transparan tentang batasan sandbox untuk pengguna AI Web di HP",
        "Paket skill lintas agent siap pakai untuk produksi konten berulang",
      ],
    },
    stack: [
      "TypeScript",
      "Remotion",
      "React",
      "FFmpeg & FFprobe",
      "Agent Skills",
      "Node.js",
    ],
    image: "/images/projects/short-video-agent-kit.png",
    imageAlt: {
      en: "Architecture and dual-track 9:16 video production preview of Short Video Agent Kit",
      id: "Pratinjau arsitektur produksi video vertikal 9:16 Dual-Track dari Short Video Agent Kit",
    },
    repoUrl: "https://github.com/Weinssy/short-video-agent-kit",
  },
  {
    slug: "jaga-igd-sim",
    index: "08",
    featured: false,
    title: "Jaga IGD Sim",
    category: "tools-ai",
    domainLabel: {
      en: "INTERACTIVE CLINICAL SIMULATOR",
      id: "SIMULATOR KLINIS IGD INTERAKTIF",
    },
    year: "2026",
    role: {
      en: "Sole Developer & Interactive Systems Builder",
      id: "Pengembang Tunggal & Perancang Simulasi",
    },
    tagline: {
      en: "Indonesian Emergency Room (IGD) clinical decision simulator with live vital monitors, ECG/radiology modals, and case debriefs.",
      id: "Simulator pengambilan keputusan klinis IGD dengan monitor tanda vital live, modal EKG/radiologi, dan evaluasi kasus.",
    },
    summary: {
      en: "An interactive ER bay simulation built with React, TypeScript, Tailwind CSS, Motion, Web Audio sound effects, and Google GenAI integration covering nurse triage dialogues, medication pumps, intubation workflows, and Rupiah treatment cost breakdowns.",
      id: "Simulasi ruang tindakan IGD interaktif berbasis React, TypeScript, Tailwind CSS, Motion, mesin audio Web Audio, dan Google GenAI yang mencakup dialog triase perawat, pompa obat, prosedur intubasi, serta rincian biaya tindakan Rupiah.",
    },
    problem: {
      en: "Practicing emergency room triage, vital sign monitoring, diagnostic ordering, and intervention sequencing under time pressure is difficult using static written vignettes alone.",
      id: "Melatih triase IGD, pemantauan tanda vital, pemilihan pemeriksaan penunjang, dan urutan tindakan klinis di bawah tekanan waktu sulit dicapai hanya lewat studi kasus teks statis.",
    },
    approach: {
      en: "I built Jaga IGD Sim as a multi-panel clinical bay interface in React and TypeScript. Players manage simulated patients through an interactive ER bay stage, real-time patient vital monitor bar, nurse dialogue prompts, dedicated diagnostic modals (ECG, radiology, lab results, medical record), intervention controls (oxygen delivery, drug administration, intubation), synthesized monitor audio, and a structured post-case clinical and budget summary.",
      id: "Saya merancang Jaga IGD Sim sebagai antarmuka ruang IGD multi-panel berbasis React dan TypeScript. Pengguna menangani pasien simulasi lewat panggung ruang IGD, bar monitor tanda vital, dialog perawat, modal diagnostik khusus (EKG, radiologi, hasil lab, rekam medis), kontrol tindakan (oksigen, obat, intubasi), suara monitor sintetis, serta ringkasan evaluasi klinis dan anggaran di akhir kasus.",
    },
    capabilities: {
      en: [
        "Interactive ER bay stage with live vital signs monitor bar and clinical event clock",
        "Diagnostic inspection modals for ECG traces, radiology scans, lab orders, and medical records",
        "Clinical action controls covering oxygen delivery, drug pumps, posture, and intubation",
        "Synthesized clinical monitor sound engine and nurse triage dialogue system",
        "End-of-case debrief modal summarizing clinical decisions and Rupiah treatment cost breakdown",
      ],
      id: [
        "Panggung ruang IGD interaktif dengan bar monitor tanda vital dan jam klinis berjalan",
        "Modal pemeriksaan diagnostik untuk EKG, radiologi, hasil laboratorium, dan rekam medis",
        "Kontrol tindakan klinis mencakup terapi oksigen, pemberian obat, posisi pasien, dan intubasi",
        "Mesin suara monitor klinis sintetis dan sistem dialog triase bersama perawat",
        "Modal ringkasan akhir kasus yang merangkum keputusan klinis dan rincian biaya dalam Rupiah",
      ],
    },
    highlights: {
      en: [
        "Rich interactive multi-modal React + TypeScript state machine",
        "Custom clinical Web Audio monitor cues and motion transitions",
        "Live interactive experience deployed via AI Studio with public GitHub source",
      ],
      id: [
        "State machine klinis multi-modal berbasis React dan TypeScript",
        "Efek suara monitor klinis Web Audio dan transisi antarmuka terukur",
        "Tersedia live di AI Studio dengan kode sumber publik di GitHub",
      ],
    },
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Motion",
      "Google GenAI SDK",
      "Web Audio API",
    ],
    image: "/images/projects/jaga-igd-sim.png",
    imageAlt: {
      en: "Screenshot of Jaga IGD Sim interactive emergency room clinical simulator",
      id: "Tangkapan layar Jaga IGD Sim, simulator klinis IGD interaktif",
    },
    liveUrl: "https://jaga-igd.ai.studio",
    repoUrl: "https://github.com/Weinssy/Jaga-IGD-Sim",
  },
  {
    slug: "fokus-kuliah",
    index: "09",
    featured: false,
    title: "Fokus Kuliah",
    category: "web-app",
    domainLabel: {
      en: "POMODORO & COLLEGE DEADLINE WEB APP",
      id: "WEB POMODORO & DEADLINE KULIAH",
    },
    year: "2026",
    role: {
      en: "Sole Developer",
      id: "Pengembang Tunggal",
    },
    tagline: {
      en: "Single-page Pomodoro timer and college deadline board with keyboard shortcuts, 7-day focus charts, and offline PWA support.",
      id: "Timer Pomodoro dan daftar deadline kuliah satu halaman dengan pintasan keyboard, grafik fokus 7 hari, dan dukungan PWA offline.",
    },
    summary: {
      en: "A zero-dependency web workspace running straight from localStorage with timestamp-accurate Pomodoro cycles, task-linked focus logging, course filters, corrupted-storage recovery, and JSON backups compatible with DueSoon Android.",
      id: "Ruang fokus web tanpa dependensi yang berjalan langsung dari localStorage dengan siklus Pomodoro akurat berbasis timestamp, pencatatan sesi per tugas, filter mata kuliah, pemulihan data rusak, serta cadangan JSON kompatibel dengan DueSoon Android.",
    },
    problem: {
      en: "College students looking for a quick study timer often hit bloated dashboards demanding sign-up before starting a single 25-minute session or checking which assignment is due next.",
      id: "Mahasiswa yang sekadar butuh timer belajar sering dihadapkan pada dashboard rumit yang mewajibkan daftar akun sebelum memulai satu sesi 25 menit atau melihat daftar tugas terdekat.",
    },
    approach: {
      en: "I built Fokus Kuliah with zero build dependencies so it loads instantly and runs offline as a PWA. Timer calculations rely on wall-clock timestamps to stay accurate across background tabs and midnight boundaries, keyboard shortcuts (`Space` and `R`) speed up study control, and exported JSON backups plug directly into my DueSoon Android app.",
      id: "Saya membangun Fokus Kuliah tanpa dependensi build agar terbuka instan dan berjalan offline sebagai PWA. Perhitungan timer memakai timestamp agar akurat saat tab berada di latar atau melewati pergantian hari, pintasan keyboard (`Space` dan `R`) mempercepat kontrol, dan ekspor JSON-nya dapat langsung diimpor ke aplikasi Android DueSoon.",
    },
    capabilities: {
      en: [
        "Configurable Pomodoro cycle (25/5/15 defaults) with automatic long breaks every 4 sessions",
        "Timestamp-accurate background timing, live tab-title countdown, Web Audio chime, and Space/R shortcuts",
        "College deadline manager with course autocomplete, inline editing, status/course filters, and focus linking",
        "Local 7-day focus bar chart, daily streaks, and focus distribution per course",
        "Offline PWA caching, corrupted localStorage recovery, and JSON export compatible with DueSoon Android",
      ],
      id: [
        "Siklus Pomodoro dapat diatur (bawaan 25/5/15 menit) dengan istirahat panjang otomatis tiap 4 sesi",
        "Akurasi timer berbasis timestamp, sisa waktu di judul tab, bunyi Web Audio, dan pintasan Space/R",
        "Daftar deadline kuliah dengan saran mata kuliah otomatis, edit langsung, filter, dan tautan target fokus",
        "Grafik batang fokus 7 hari, streak harian, dan distribusi menit fokus per mata kuliah",
        "Cache PWA offline, pemulihan localStorage rusak, dan ekspor JSON kompatibel dengan DueSoon Android",
      ],
    },
    highlights: {
      en: [
        "Zero login, zero backend, live on GitHub Pages",
        "Direct JSON interoperability with DueSoon Android app",
        "Defensive recovery when localStorage contains malformed data",
      ],
      id: [
        "Tanpa login dan tanpa backend, live di GitHub Pages",
        "Data JSON dapat langsung diimpor ke aplikasi Android DueSoon",
        "Pemulihan defensif otomatis saat data localStorage rusak",
      ],
    },
    stack: [
      "HTML5",
      "Vanilla JavaScript",
      "CSS",
      "Web Audio API",
      "Service Worker PWA",
      "localStorage",
    ],
    image: "/images/projects/fokus-kuliah.png",
    imageAlt: {
      en: "Screenshot of Fokus Kuliah web app with Pomodoro timer and college deadline list",
      id: "Tangkapan layar aplikasi web Fokus Kuliah dengan timer Pomodoro dan daftar deadline kuliah",
    },
    liveUrl: "https://weinssy.github.io/fokus-kuliah/",
    repoUrl: "https://github.com/Weinssy/fokus-kuliah",
  },
  {
    slug: "split-bill-kelompok",
    index: "10",
    featured: false,
    title: "Split Bill Kelompok",
    category: "web-app",
    domainLabel: {
      en: "GROUP EXPENSE SETTLEMENT WEB TOOL",
      id: "KALKULATOR PATUNGAN KELOMPOK",
    },
    year: "2026",
    role: {
      en: "Sole Developer",
      id: "Pengembang Tunggal",
    },
    tagline: {
      en: "Browser-based group bill splitter that computes minimal transfers with weighted portions, tax/discount math, and URL-hash receipt sharing.",
      id: "Kalkulator patungan di browser yang menghitung transfer seminimal mungkin dengan porsi tak rata, pajak/diskon, dan berbagi link nota.",
    },
    summary: {
      en: "A no-login Indonesian Rupiah split-bill web app using a greedy minimum-transfer settlement algorithm, WhatsApp-ready summary copy, URL-hash link sharing without any backend, and JSON interoperability with Fast Track Android.",
      id: "Aplikasi patungan Rupiah tanpa login memakai algoritma greedy transfer minimal, salin ringkasan siap kirim WhatsApp, berbagi link nota lewat hash URL tanpa server, serta format JSON yang kompatibel dengan Fast Track Android.",
    },
    problem: {
      en: "Group dinners, campus projects, and trips quickly become messy when multiple people pay different bills, portions are unequal, and tax or discounts need exact Rupiah rounding without causing dozens of back-and-forth bank transfers.",
      id: "Patungan nongkrong, tugas kelompok, atau liburan sering rumit ketika beberapa orang membayar nota berbeda, porsi tidak rata, serta ada pajak/diskon yang harus dibulatkan adil tanpa menghasilkan terlalu banyak transfer bolak-balik.",
    },
    approach: {
      en: "I built Split Bill Kelompok as an offline-capable static web tool tuned specifically for Indonesian Rupiah formatting. It handles unequal decimal portions, tax percentages, Rupiah discounts, native `<dialog>` deletion confirmations, greedy settlement matching to minimize transfer count, zero-backend receipt sharing via compressed URL hashes, and direct JSON handoff to Fast Track Android.",
      id: "Saya membangun Split Bill Kelompok sebagai aplikasi web statis siap offline yang disesuaikan dengan format Rupiah. Aplikasi menangani porsi desimal tidak rata, persen pajak/service, diskon nominal, konfirmasi hapus `<dialog>` native, algoritma greedy pencocokan penyeimbang terbesar agar jumlah transfer minimal, berbagi nota via hash URL tanpa backend, serta impor JSON ke Fast Track Android.",
    },
    capabilities: {
      en: [
        "Participant management with duplicate prevention and native <dialog> confirmation before removal",
        "Unequal weighted portion splitting (for example 2x or 0.5x) with exact fair Rupiah rounding",
        "Optional percentage tax/service and Rupiah discount with live net total preview",
        "Greedy minimum-transfer settlement list with per-row Paid checkboxes",
        "WhatsApp summary copy, URL-hash receipt link sharing, print view, TXT/JSON export, and PWA offline support",
      ],
      id: [
        "Kelola peserta dengan pencegahan duplikat dan modal konfirmasi <dialog> native saat menghapus",
        "Pembagian tidak rata berbasis porsi (misalnya 2x atau 0,5x) dengan pembulatan Rupiah pas",
        "Pajak/service (%) dan diskon (Rp) opsional lengkap dengan pratinjau total bersih",
        "Algoritma greedy transfer seminimal mungkin lengkap dengan centang status Lunas per baris",
        "Salin ringkasan WhatsApp, salin link nota lewat hash URL, cetak struk, ekspor JSON/TXT, dan PWA offline",
      ],
    },
    highlights: {
      en: [
        "Zero-backend receipt sharing encoded cleanly into shareable URL hashes",
        "Tabular Rupiah number alignment modeled after printed receipts",
        "Interoperable JSON receipt format shared with Fast Track Android v3",
      ],
      id: [
        "Berbagi nota tanpa backend lewat tautan hash URL",
        "Format angka Rupiah rata digit layaknya cetakan struk rapi",
        "Format nota JSON terhubung langsung dengan Fast Track Android v3",
      ],
    },
    stack: [
      "HTML5",
      "Vanilla JavaScript",
      "CSS",
      "Greedy Settlement Algorithm",
      "URL Hash Sharing",
      "PWA",
    ],
    image: "/images/projects/split-bill-kelompok.png",
    imageAlt: {
      en: "Screenshot of Split Bill Kelompok web calculator showing participants, expenses, and minimal transfer settlement",
      id: "Tangkapan layar kalkulator patungan Split Bill Kelompok menampilkan peserta, pengeluaran, dan hasil transfer minimal",
    },
    liveUrl: "https://weinssy.github.io/split-bill-kelompok/",
    repoUrl: "https://github.com/Weinssy/split-bill-kelompok",
  },
] as const;

export const FEATURED_PROJECTS: readonly ProjectItem[] = PROJECTS.filter(
  (project) => project.featured
);
