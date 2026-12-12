export type Locale = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export const UI_COPY = {
  skipToContent: {
    en: "Skip to main content",
    id: "Langsung ke konten utama",
  },
  nav: {
    home: { en: "Home", id: "Beranda" },
    projects: { en: "Projects", id: "Proyek" },
    process: { en: "Process", id: "Proses" },
    contact: { en: "Contact", id: "Kontak" },
    menu: { en: "Menu", id: "Menu" },
    closeMenu: { en: "Close", id: "Tutup" },
    primaryAria: { en: "Primary navigation", id: "Navigasi utama" },
    mobileAria: { en: "Mobile navigation", id: "Navigasi mobile" },
    availability: {
      en: "Open for Internship & Freelance",
      id: "Terbuka untuk Magang & Freelance",
    },
    languageLabel: {
      en: "Switch site language",
      id: "Ubah bahasa situs",
    },
  },
  hero: {
    greeting: { en: "Hello, I'm", id: "Halo, saya" },
    roleTop: { en: "SOFTWARE DEVELOPER", id: "SOFTWARE DEVELOPER" },
    roleBottom: { en: "PRODUCT BUILDER", id: "PRODUCT BUILDER" },
    subtitle: {
      en: "SOFTWARE DEVELOPER & PRODUCT BUILDER",
      id: "SOFTWARE DEVELOPER & PRODUCT BUILDER",
    },
    bio: {
      en: "I design and build web applications, UMKM information systems, and local-first Android tools. Currently studying Information Systems in South Jakarta while shipping software people use daily.",
      id: "Saya merancang dan membangun aplikasi web, sistem informasi UMKM, dan aplikasi Android local-first. Saat ini menempuh studi Sistem Informasi di Jakarta Selatan sambil merilis perangkat lunak yang dipakai sehari-hari.",
    },
    craftNote: {
      en: "Turning real operational problems into shipped software.",
      id: "Mengubah masalah operasional nyata menjadi perangkat lunak siap pakai.",
    },
    locationBadge: {
      en: "BASED IN SOUTH JAKARTA, INDONESIA",
      id: "BERDOMISILI DI JAKARTA SELATAN, INDONESIA",
    },
    primaryCta: {
      en: "Browse All Projects",
      id: "Lihat Semua Proyek",
    },
    secondaryCta: {
      en: "Start a Conversation",
      id: "Mulai Diskusi",
    },
    kitsuneToggleLabel: {
      en: "Toggle Pixel Kitsune mascot expression",
      id: "Ubah ekspresi maskot Pixel Kitsune",
    },
    kitsuneCalmStatus: {
      en: "WEINSSY · GRINDING",
      id: "WEINSSY · GRINDING",
    },
    kitsuneHappyStatus: {
      en: "KON! READY TO BUILD",
      id: "KON! SIAP MEMBANGUN",
    },
  },
  selectedProjects: {
    heading: { en: "SELECTED PROJECTS", id: "PROYEK PILIHAN" },
    viewAll: { en: "VIEW ALL PROJECTS", id: "LIHAT SEMUA PROYEK" },
    readCaseStudy: { en: "Read case study", id: "Baca studi kasus" },
  },
  editorialBand: {
    educationSkillsHeading: {
      en: "EDUCATION & SKILLS",
      id: "PENDIDIKAN & KEAHLIAN",
    },
    educationSubheading: { en: "EDUCATION", id: "PENDIDIKAN" },
    skillsSubheading: { en: "SKILLS", id: "KEAHLIAN" },
    processHeading: { en: "WORK PROCESS", id: "PROSES KERJA" },
    statementFooter: {
      en: "OPEN FOR INTERNSHIPS, FREELANCE BUILDS, AND COLLABORATION.",
      id: "TERBUKA UNTUK MAGANG, PROYEK FREELANCE, DAN KOLABORASI.",
    },
  },
  contact: {
    headingLine1: { en: "LET'S WORK", id: "MARI BEKERJA" },
    headingLine2: { en: "TOGETHER", id: "SAMA" },
    lead: {
      en: "Available for software engineering internships, UMKM system builds, and focused web or Android collaborations. Send a brief below or reach out directly.",
      id: "Tersedia untuk magang rekayasa perangkat lunak, pembangunan sistem UMKM, serta kolaborasi aplikasi web maupun Android. Kirim rincian singkat di bawah atau hubungi langsung.",
    },
    statusCta: {
      en: "Open Inquiry Form",
      id: "Buka Formulir Pesan",
    },
    closeForm: {
      en: "Hide Inquiry Form",
      id: "Tutup Formulir Pesan",
    },
    copyEmail: { en: "Copy email", id: "Salin email" },
    emailCopied: { en: "Email copied", id: "Email tersalin" },
    copyFailed: {
      en: "Select email manually",
      id: "Salin email secara manual",
    },
    directEmailLabel: { en: "Email", id: "Email" },
    githubLabel: { en: "GitHub", id: "GitHub" },
    archiveLabel: { en: "Project Archive", id: "Arsip Proyek" },
    locationLabel: { en: "Location", id: "Lokasi" },
    form: {
      nameLabel: { en: "Your Name", id: "Nama Anda" },
      namePlaceholder: { en: "Your Name", id: "Nama Anda" },
      emailLabel: { en: "Your Email", id: "Email Anda" },
      emailPlaceholder: { en: "email@example.com", id: "email@contoh.com" },
      messageLabel: { en: "Project or Role Details", id: "Rincian Proyek atau Peran" },
      messagePlaceholder: {
        en: "Share scope, timeline, or role details...",
        id: "Tuliskan kebutuhan, tenggat, atau informasi posisi...",
      },
      sendDraft: { en: "Open Email Draft", id: "Buka Draf Email" },
      copyBrief: { en: "Copy Brief", id: "Salin Pesan" },
      draftOpened: {
        en: "Email draft prepared for rifazamzami13@gmail.com.",
        id: "Draf email disiapkan untuk rifazamzami13@gmail.com.",
      },
      briefCopied: {
        en: "Message copied to clipboard.",
        id: "Pesan berhasil disalin ke papan klip.",
      },
      copyBriefFailed: {
        en: "Clipboard access was blocked. Use Open Email Draft instead.",
        id: "Akses papan klip diblokir. Gunakan tombol Buka Draf Email.",
      },
      errors: {
        nameRequired: {
          en: "Enter your name before continuing.",
          id: "Masukkan nama Anda terlebih dahulu.",
        },
        emailInvalid: {
          en: "Enter a valid email address so I can reply.",
          id: "Masukkan alamat email yang valid agar saya dapat membalas.",
        },
        messageShort: {
          en: "Write at least 10 characters describing what you need.",
          id: "Tuliskan minimal 10 karakter mengenai kebutuhan Anda.",
        },
      },
    },
    laptopAlt: {
      en: "Dark studio laptop resting on an obsidian desk displaying the portfolio interface",
      id: "Laptop studio berwarna gelap di atas meja hitam yang menampilkan antarmuka portofolio",
    },
    backToTop: { en: "Back to top", id: "Kembali ke atas" },
  },
  archive: {
    eyebrow: { en: "COMPLETE CATALOG", id: "KATALOG LENGKAP" },
    heading: { en: "ALL PROJECTS", id: "SEMUA PROYEK" },
    intro: {
      en: "Ten shipped projects across full-stack web apps, UMKM information systems, local-first Android applications, and creator tooling.",
      id: "Sepuluh proyek nyata lintas aplikasi web full-stack, sistem informasi UMKM, aplikasi Android local-first, dan perangkat bantu kreator.",
    },
    searchLabel: { en: "Filter by keyword or stack", id: "Cari kata kunci atau teknologi" },
    searchPlaceholder: {
      en: "Search Next.js, Kotlin, Supabase, QRIS...",
      id: "Cari Next.js, Kotlin, Supabase, QRIS...",
    },
    clearSearch: { en: "Clear search", id: "Hapus pencarian" },
    categories: {
      all: { en: "All", id: "Semua" },
      "web-app": { en: "Web App", id: "Aplikasi Web" },
      "information-systems": { en: "Information Systems", id: "Sistem Informasi" },
      android: { en: "Android", id: "Android" },
      "tools-ai": { en: "Tools & AI", id: "Alat & AI" },
    },
    resultsSummary: {
      en: "Showing",
      id: "Menampilkan",
    },
    ofTotal: { en: "of", id: "dari" },
    projectsUnit: { en: "projects", id: "proyek" },
    liveBadge: { en: "Live", id: "Live" },
    repoOnlyBadge: { en: "Source Repo", id: "Kode Sumber" },
    repoAriaSuffix: { en: "GitHub repository", id: "repositori GitHub" },
    emptyTitle: {
      en: "No matching projects found",
      id: "Tidak ada proyek yang cocok",
    },
    emptyReasonPrefix: {
      en: "Nothing in the current filter matches",
      id: "Tidak ada proyek pada kategori aktif yang cocok dengan",
    },
    emptyCategoryOnly: {
      en: "No projects are listed under the active filter.",
      id: "Belum ada proyek pada filter yang dipilih.",
    },
    resetFilters: { en: "Reset Filters", id: "Atur Ulang Filter" },
  },
  caseStudy: {
    backToArchive: { en: "All Projects", id: "Semua Proyek" },
    breadcrumbAria: { en: "Breadcrumb", id: "Jejak halaman" },
    paginationAria: { en: "Project pagination", id: "Navigasi antarproyek" },
    yearLabel: { en: "Year", id: "Tahun" },
    categoryLabel: { en: "Domain", id: "Bidang" },
    roleLabel: { en: "Role", id: "Peran" },
    openLive: { en: "Open Live App", id: "Buka Aplikasi Live" },
    viewSource: { en: "View Source on GitHub", id: "Lihat Kode di GitHub" },
    problemHeading: { en: "PROBLEM & CONTEXT", id: "MASALAH & KONTEKS" },
    approachHeading: { en: "ARCHITECTURE & ROLE", id: "ARSITEKTUR & PERAN" },
    capabilitiesHeading: { en: "CORE CAPABILITIES", id: "FITUR UTAMA" },
    highlightsHeading: { en: "VERIFIED SCOPE", id: "CAKUPAN TERVERIFIKASI" },
    stackHeading: { en: "TECHNICAL STACK", id: "STACK TEKNOLOGI" },
    prevProject: { en: "Previous Project", id: "Proyek Sebelumnya" },
    nextProject: { en: "Next Project", id: "Proyek Berikutnya" },
  },
  states: {
    loadingLabel: {
      en: "Loading portfolio content...",
      id: "Memuat konten portofolio...",
    },
    errorEyebrow: { en: "ERROR", id: "GALAT" },
    errorHeading: {
      en: "SOMETHING WENT WRONG",
      id: "TERJADI KENDALA",
    },
    errorDescription: {
      en: "This view could not finish rendering. Retry the request or return to the homepage.",
      id: "Halaman ini gagal dimuat sepenuhnya. Coba muat ulang atau kembali ke beranda.",
    },
    retryAction: { en: "Try Again", id: "Coba Lagi" },
    notFoundCode: { en: "404", id: "404" },
    notFoundHeading: {
      en: "PAGE NOT FOUND",
      id: "HALAMAN TIDAK DITEMUKAN",
    },
    notFoundDescription: {
      en: "The route or project slug you opened does not exist in this portfolio.",
      id: "Alamat halaman atau proyek yang Anda buka tidak tersedia di portofolio ini.",
    },
    notFoundKitsuneAlt: {
      en: "Curious Pixel Kitsune mascot with a red question mark beside the 404 message",
      id: "Maskot Pixel Kitsune penasaran dengan tanda tanya merah di samping pesan 404",
    },
    returnHome: { en: "Return Home", id: "Kembali ke Beranda" },
  },
} as const;
