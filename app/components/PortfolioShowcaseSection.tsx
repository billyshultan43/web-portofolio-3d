"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderGit2,
  Award,
  Layers,
  ExternalLink,
  ArrowRight,
  X,
  CheckCircle2,
  Code2,
  Terminal,
  Database,
  Globe,
  Cpu,
  Smartphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "./SocialIcons";

type TabType = "projects" | "certificates" | "techstack";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  accent: string;
  gradient: string;
  shortDesc: string;
  fullDesc: string;
  tech: string[];
  features: string[];
  teamSplit: {
    dev1: string;
    dev2: string;
  };
  liveUrl: string;
  repoUrl: string;
}

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  holder: string;
  credentialId: string;
  accent: string;
  skills: string[];
}

const projectsData: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Nusantara League Portal",
    category: "Full Stack Web App",
    accent: "#38bdf8",
    gradient: "from-sky-500/25 via-blue-600/15 to-slate-900",
    shortDesc:
      "Platform manajemen liga & kompetisi olahraga lengkap dengan klasemen otomatis, jadwal pertandingan, dan statistik pemain real-time.",
    fullDesc:
      "Sistem manajemen kompetisi berbasis web yang dirancang untuk operator liga dan manajer tim. Mendukung perhitungan poin klasemen otomatis, bursa transfer pemain, serta panel admin terpadu.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    features: [
      "Klasemen otomatis & perhitungan selisih gol real-time",
      "Dashboard khusus Admin Liga & Manajer Tim",
      "Statistik Top Skor, Kartu Kuning/Merah, & Jadwal Match",
    ],
    teamSplit: {
      dev1: "UI/UX Design, Dashboard Interaktif & Frontend Next.js",
      dev2: "Skema Database Supabase, Auth Role & Logika Klasemen",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "proj-2",
    title: "Smart IoT Monitoring Dashboard",
    category: "IoT & Telemetry System",
    accent: "#f97316",
    gradient: "from-orange-500/25 via-amber-600/15 to-slate-900",
    shortDesc:
      "Dashboard pemantauan sensor kualitas lingkungan & energi surya secara live dengan grafik telemetri dan peringatan otomatis.",
    fullDesc:
      "Aplikasi web untuk memantau data sensor lapangan secara langsung (real-time telemetry), dilengkapi indikator kesehatan perangkat, riwayat log harian, serta notifikasi ambang batas.",
    tech: ["React", "Node.js", "MQTT / REST API", "Tailwind CSS"],
    features: [
      "Visualisasi grafik sensor live setiap detik",
      "Sistem peringatan dini saat parameter melewati batas",
      "Ekspor laporan data harian & bulanan otomatis",
    ],
    teamSplit: {
      dev1: "Visualisasi Grafik Real-Time & Responsive Control Panel",
      dev2: "Integrasi Sensor IoT, API Gateway & Penyimpanan Log",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "proj-3",
    title: "POS & Inventory Cloud System",
    category: "SaaS Business App",
    accent: "#34d399",
    gradient: "from-emerald-500/25 via-teal-600/15 to-slate-900",
    shortDesc:
      "Aplikasi kasir modern (Point of Sale) dengan manajemen stok bahan baku, laporan laba rugi otomatis, dan multi-cabang.",
    fullDesc:
      "Solusi kasir dan pembukuan digital untuk bisnis F&B dan ritel. Memudahkan pencatatan transaksi cepat, pemantauan stok menipis, hingga rekap arus kas harian.",
    tech: ["Next.js", "Laravel API", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Transaksi kasir cepat dengan cetak struk instan",
      "Pemotongan stok otomatis berdasarkan resep/produk",
      "Laporan omzet, HPP, dan laba bersih harian",
    ],
    teamSplit: {
      dev1: "Antarmuka Kasir Cepat & Tampilan Laporan Analitik",
      dev2: "Backend Transaksi, Manajemen Stok & Keamanan Multi-User",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "proj-4",
    title: "Interactive 3D Product Showcase",
    category: "3D Web Experience",
    accent: "#a78bfa",
    gradient: "from-violet-500/25 via-indigo-600/15 to-slate-900",
    shortDesc:
      "Katalog produk interaktif berbasis WebGL 3D yang memungkinkan pengunjung memutar, memperbesar, dan kustomisasi warna produk.",
    fullDesc:
      "Website showcase berbasis Three.js dan React Three Fiber untuk mempresentasikan detail komponen teknis secara interaktif langsung di browser tanpa aplikasi tambahan.",
    tech: ["React Three Fiber", "Three.js", "Framer Motion", "Next.js"],
    features: [
      "Rotasi & zoom 360 derajat mulus di desktop maupun HP",
      "Penggantian warna & material objek secara real-time",
      "Animasi transisi kamera sinematik antar bagian produk",
    ],
    teamSplit: {
      dev1: "Lighting 3D, Shader Material & Animasi Kamera Interaktif",
      dev2: "Optimasi Aset WebGL, State Management & Deployment",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
];

const certificatesData: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Full-Stack Web Engineering Specialization",
    issuer: "Dicoding & Industry Tech Partner",
    year: "2026",
    holder: "DEV // 01 & DEV // 02",
    credentialId: "DCL-FS-2026-8841",
    accent: "border-sky-500/40 hover:border-sky-400",
    skills: ["Next.js", "REST API", "System Architecture"],
  },
  {
    id: "cert-2",
    title: "Frontend Interactive & Modern UI/UX Design",
    issuer: "Meta Frontend Developer Certificate",
    year: "2025",
    holder: "DEV // 01 (Frontend Lead)",
    credentialId: "META-FE-99204",
    accent: "border-cyan-500/40 hover:border-cyan-400",
    skills: ["React", "TypeScript", "Design Systems"],
  },
  {
    id: "cert-3",
    title: "Backend Cloud, Database & API Security",
    issuer: "AWS & Cloud Foundation",
    year: "2025",
    holder: "DEV // 02 (Backend Lead)",
    credentialId: "AWS-BE-77312",
    accent: "border-orange-500/40 hover:border-orange-400",
    skills: ["Node.js", "PostgreSQL", "Cloud Deployment"],
  },
  {
    id: "cert-4",
    title: "3D Web Graphics & Motion Programming",
    issuer: "Creative Coding Academy",
    year: "2026",
    holder: "TEAM CERTIFICATION",
    credentialId: "CCA-3D-44109",
    accent: "border-emerald-500/40 hover:border-emerald-400",
    skills: ["Three.js", "Framer Motion", "WebGL"],
  },
];

const techStackData = [
  { name: "React.js", role: "UI Library", color: "text-sky-400", Icon: Code2 },
  { name: "Next.js", role: "Fullstack Framework", color: "text-white", Icon: Globe },
  { name: "TypeScript", role: "Type-Safe Code", color: "text-blue-400", Icon: Terminal },
  { name: "Tailwind CSS", role: "Modern Styling", color: "text-cyan-400", Icon: Layers },
  { name: "Three.js / R3F", role: "3D WebGL Engine", color: "text-purple-400", Icon: Cpu },
  { name: "Framer Motion", role: "UI Animations", color: "text-pink-400", Icon: Sparkles },
  { name: "Node.js", role: "Backend Runtime", color: "text-emerald-400", Icon: Terminal },
  { name: "Laravel", role: "PHP Framework", color: "text-orange-500", Icon: ShieldCheck },
  { name: "Supabase", role: "Realtime Database", color: "text-emerald-300", Icon: Database },
  { name: "PostgreSQL", role: "Relational DB", color: "text-sky-300", Icon: Database },
  { name: "Flutter", role: "Mobile Cross-Platform", color: "text-cyan-300", Icon: Smartphone },
  { name: "Vercel & Git", role: "CI/CD Cloud Deploy", color: "text-amber-400", Icon: FolderGit2 },
];

export default function PortfolioShowcaseSection() {
  const [activeTab, setActiveTab] = useState<TabType>("projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const tabs: { id: TabType; label: string; Icon: React.ElementType }[] = [
    { id: "projects", label: "Projects", Icon: FolderGit2 },
    { id: "certificates", label: "Certificates", Icon: Award },
    { id: "techstack", label: "Tech Stack", Icon: Layers },
  ];

  return (
    <section id="project" className="max-w-7xl mx-auto px-6 py-20">
      {/* Header Judul Section */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
          PORTFOLIO <span className="text-orange-500">SHOWCASE</span>
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
          Explore our journey through collaborative projects, verified
          certifications, and technical expertise. Each section represents a
          milestone in our engineering path.
        </p>
      </motion.div>

      {/* Bar Navigasi 3 Tab dengan Indikator Geser Mulus */}
      <div className="mt-10 max-w-3xl mx-auto p-1.5 rounded-2xl bg-[#081024]/95 border border-blue-900/60 grid grid-cols-3 gap-1.5 shadow-xl">
        {tabs.map((tab) => {
          const IconComponent = tab.Icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-2 transition-colors cursor-pointer ${
                isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activePortfolioTab"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/35 via-sky-500/25 to-orange-500/30 border border-sky-400/50"
                />
              )}
              <IconComponent
                className={`relative z-10 w-4 h-4 ${
                  isActive ? "text-orange-400" : "text-slate-400"
                }`}
              />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Konten Tab Dinamis */}
      <div className="mt-12">
        <AnimatePresence mode="wait">
          {/* TAB 1: PROJECTS (Tanpa Foto - Menggunakan Blueprint UI Preview) */}
          {activeTab === "projects" && (
            <motion.div
              key="projects-tab"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-7"
            >
              {projectsData.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl bg-[#091229]/90 border border-blue-900/60 hover:border-orange-500/60 overflow-hidden flex flex-col justify-between transition-all shadow-lg"
                >
                  <div>
                    {/* Header Visual Blueprint Sistem (Tanpa Foto) */}
                    <div
                      className={`relative h-44 bg-gradient-to-br ${project.gradient} border-b border-blue-900/50 p-5 flex flex-col justify-between overflow-hidden`}
                    >
                      {/* Pola Grid Halus di Dalam Kartu */}
                      <div
                        className="absolute inset-0 opacity-25"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                          backgroundSize: "24px 24px",
                        }}
                      />

                      {/* Bar Atas Window Mockup */}
                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950/75 border border-white/10 text-slate-200">
                          {project.category}
                        </span>
                      </div>

                      {/* Elemen Wireframe Abstrak Futuristik */}
                      <div className="relative z-10 flex items-end justify-between gap-4">
                        <div className="space-y-2 flex-1">
                          <div className="h-2.5 w-24 rounded bg-white/30" />
                          <div className="h-2 w-40 rounded bg-white/15" />
                          <div className="flex gap-2 pt-1">
                            <div className="h-6 w-16 rounded-md bg-white/10 border border-white/15" />
                            <div className="h-6 w-20 rounded-md bg-white/10 border border-white/15" />
                          </div>
                        </div>
                        <div
                          className="w-12 h-12 rounded-xl bg-slate-950/80 border border-white/15 flex items-center justify-center font-mono text-xs font-black"
                          style={{ color: project.accent }}
                        >
                          0{idx + 1}
                        </div>
                      </div>
                    </div>

                    {/* Isi Kartu Proyek */}
                    <div className="p-6">
                      <h3 className="text-xl font-extrabold text-white group-hover:text-orange-400 transition">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                        {project.shortDesc}
                      </p>

                      {/* Badge Tech */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#0d1936] border border-blue-800/50 text-sky-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tombol Aksi Bawah */}
                  <div className="px-6 py-4 bg-[#070e20] border-t border-slate-800/80 flex items-center justify-between">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-orange-500 text-xs font-semibold text-white transition cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* TAB 2: CERTIFICATES (Kartu Kredensial Digital Tanpa Foto) */}
          {activeTab === "certificates" && (
            <motion.div
              key="certificates-tab"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {certificatesData.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl bg-[#091229]/90 border p-6 sm:p-7 flex flex-col justify-between transition-all ${cert.accent}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-slate-900 border border-slate-700 text-orange-400">
                        {cert.holder}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {cert.year}
                      </span>
                    </div>

                    <div className="mt-5 flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-white leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 mt-1">
                          Issued by <span className="text-slate-200">{cert.issuer}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-0.5 rounded text-[11px] bg-slate-900 text-sky-300 border border-blue-900/50"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      ID: {cert.credentialId}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* TAB 3: TECH STACK (Grid Ikon Interaktif) */}
          {activeTab === "techstack" && (
            <motion.div
              key="techstack-tab"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
            >
              {techStackData.map((item, idx) => {
                const TechIcon = item.Icon;
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.04 }}
                    whileHover={{ y: -6, scale: 1.03 }}
                    className="rounded-2xl bg-[#091229]/90 border border-blue-900/60 hover:border-orange-500/70 p-5 flex flex-col items-center text-center transition-all shadow-md"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mb-3">
                      <TechIcon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <div className="font-bold text-sm text-white">{item.name}</div>
                    <div className="text-[11px] font-mono text-slate-400 mt-1">
                      {item.role}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MODAL DETAIL PROYEK SAAT TOMBOL "DETAILS" DIKLIK */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#09132b] border border-blue-800/80 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                {selectedProject.fullDesc}
              </p>

              {/* Pembagian Kerja Tim 2 Orang */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-sky-950/35 border border-sky-500/30">
                  <div className="text-[11px] font-mono font-bold text-sky-400">
                    DEV // 01 CONTRIBUTION
                  </div>
                  <p className="text-xs text-slate-200 mt-1">
                    {selectedProject.teamSplit.dev1}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-orange-950/30 border border-orange-500/30">
                  <div className="text-[11px] font-mono font-bold text-orange-400">
                    DEV // 02 CONTRIBUTION
                  </div>
                  <p className="text-xs text-slate-200 mt-1">
                    {selectedProject.teamSplit.dev2}
                  </p>
                </div>
              </div>

              {/* Fitur Utama */}
              <div className="mt-6">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Key Features
                </div>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tombol Footer Modal */}
              <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white hover:border-sky-400 transition"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-xs font-bold text-slate-950 hover:opacity-95 transition"
                >
                  <span>Visit Live App</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}