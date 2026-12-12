import type { LocalizedText } from "@/lib/i18n";

export interface StatItem {
  value: string;
  label: LocalizedText;
}

export interface EducationItem {
  title: LocalizedText;
  institution: LocalizedText;
  period: LocalizedText;
}

export interface ProcessStep {
  number: string;
  icon: "scope" | "architecture" | "interface" | "engineering" | "deploy";
  title: LocalizedText;
  description: LocalizedText;
}

export const PROFILE = {
  fullName: "Rifa Zam Zami",
  firstLineName: "RIFA ZAM",
  secondLineName: "ZAMI",
  handle: "Weinssy",
  email: "rifazamzami13@gmail.com",
  githubUrl: "https://github.com/Weinssy",
  githubDisplay: "github.com/Weinssy",
  location: {
    en: "South Jakarta, Indonesia",
    id: "Jakarta Selatan, Indonesia",
  } satisfies LocalizedText,
  stats: [
    {
      value: "10+",
      label: { en: "SHIPPED PROJECTS", id: "PROYEK DIRILIS" },
    },
    {
      value: "7+",
      label: { en: "LIVE DEPLOYMENTS", id: "SITUS LIVE AKTIF" },
    },
    {
      value: "3",
      label: { en: "CORE PLATFORMS", id: "PLATFORM UTAMA" },
    },
  ] satisfies readonly StatItem[],
  education: [
    {
      title: {
        en: "B.Sc. in Information Systems",
        id: "S1 Sistem Informasi",
      },
      institution: {
        en: "Institut Teknologi dan Bisnis Ahmad Dahlan Jakarta",
        id: "Institut Teknologi dan Bisnis Ahmad Dahlan Jakarta",
      },
      period: { en: "2024 - Present", id: "2024 - Sekarang" },
    },
    {
      title: {
        en: "IMSISFO Student Organization",
        id: "Organisasi Mahasiswa IMSISFO",
      },
      institution: {
        en: "Information Systems Student Association",
        id: "Ikatan Mahasiswa Sistem Informasi",
      },
      period: { en: "2024 - Present", id: "2024 - Sekarang" },
    },
  ] satisfies readonly EducationItem[],
  skills: [
    "NEXT.JS",
    "REACT",
    "TYPESCRIPT",
    "TAILWIND CSS",
    "SUPABASE",
    "POSTGRESQL & RLS",
    "KOTLIN",
    "JETPACK COMPOSE",
    "ROOM DB",
    "THREE.JS",
    "REMOTION",
    "PWA & OFFLINE",
    "SDLC & SYSTEM ANALYSIS",
    "GIT & VERCEL",
  ] as const,
  workProcess: [
    {
      number: "01",
      icon: "scope",
      title: { en: "SCOPE & ANALYSIS", id: "ANALISIS & LINGKUP" },
      description: {
        en: "Mapping real user workflows, domain rules, and constraints before writing code.",
        id: "Memetakan alur pengguna, aturan bisnis, dan batasan nyata sebelum menulis kode.",
      },
    },
    {
      number: "02",
      icon: "architecture",
      title: { en: "SYSTEM ARCHITECTURE", id: "ARSITEKTUR SISTEM" },
      description: {
        en: "Structuring database tables, role policies, routes, and offline storage cleanly.",
        id: "Merancang skema basis data, kebijakan akses peran, rute, dan penyimpanan lokal.",
      },
    },
    {
      number: "03",
      icon: "interface",
      title: { en: "INTERFACE CRAFT", id: "PERANCANGAN ANTARMUKA" },
      description: {
        en: "Designing clear layouts and responsive states tested across phone and desktop widths.",
        id: "Menyusun antarmuka kontras tinggi dan responsif dari layar ponsel hingga desktop.",
      },
    },
    {
      number: "04",
      icon: "engineering",
      title: { en: "ENGINEERING", id: "IMPLEMENTASI KODE" },
      description: {
        en: "Building typed web interfaces, backend queries, or local-first Android screens with tests.",
        id: "Membangun antarmuka bertipe ketat, logika backend, atau modul Android local-first teruji.",
      },
    },
    {
      number: "05",
      icon: "deploy",
      title: { en: "SHIP & VERIFY", id: "UJI & PELUNCURAN" },
      description: {
        en: "Verifying production builds, browser checks, and shipping live on Vercel or GitHub Pages.",
        id: "Memverifikasi build produksi, uji browser, dan merilis live ke Vercel atau GitHub Pages.",
      },
    },
  ] satisfies readonly ProcessStep[],
  statement: {
    quote: {
      en: "Good software earns its place when real people can rely on it every day, without friction or noise.",
      id: "Perangkat lunak yang baik terbukti ketika orang nyata bisa mengandalkannya setiap hari, tanpa hambatan atau kerumitan berlebih.",
    },
    signature: "Rifa Zam Zami",
  },
} as const;
