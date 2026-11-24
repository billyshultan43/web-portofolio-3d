"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderGit2,
  Award,
  Layers,
  ArrowRight,
  X,
  CheckCircle2,
  Code2,
  Terminal,
  Database,
  Cpu,
  Smartphone,
  ShieldCheck,
  Gauge,
  Box,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
} from "lucide-react";

type TabType = "projects" | "certificates" | "techstack";

interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: string;
  accent: string;
  gradient: string;
  images: string[];
  shortDesc: string;
  fullDesc: string;
  tech: string[];
  features: string[];
  outcome: string;
}

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  badge: string;
  accent: string;
  skills: string[];
}

const projectsData: ProjectItem[] = [
  {
    id: "proj-dimsio",
    title: "Dimsio Web-Based Point-of-Sale with AI Assistant",
    year: "2026",
    category: "Full Stack Web & AI",
    accent: "#f97316",
    gradient: "from-orange-500/25 via-amber-600/15 to-slate-900",
    images: ["/projects/dimsio-1.jpg", "/projects/dimsio-2.jpg", "/projects/dimsio-3.jpg", "/projects/dimsio-4.jpg", "/projects/dimsio-5.jpg",
      "/projects/dimsio-6.jpg", "/projects/dimsio-7.jpg", "/projects/dimsio-8.jpg", "/projects/dimsio-9.jpg", "/projects/dimsio-10.jpg", "/projects/dimsio-11.jpg", "/projects/dimsio-12.jpg",
    ],
    shortDesc:
      "Aplikasi kasir (POS) berbasis web yang dilengkapi AI Assistant untuk mendukung operasional bisnis, manajemen menu, transaksi, dan pencatatan pengeluaran.",
    fullDesc:
      "Dirancang dan dikembangkan secara penuh untuk membantu operasional usaha kuliner/ritel. Mengintegrasikan asisten AI interaktif guna menjawab informasi operasional serta mengelola transaksi penjualan, menu, dan pengeluaran dalam database terstruktur.",
    tech: ["Laravel", "MySQL", "HTML", "CSS", "JavaScript", "AI Assistant"],
    features: [
      "Manajemen katalog menu, harga, dan transaksi penjualan cepat",
      "Pencatatan pengeluaran operasional (expense recording) & rekap data",
      "Integrasi AI Assistant untuk membantu informasi & tugas operasional pengguna",
      "Arsitektur database relasional MySQL yang terstruktur dan efisien",
    ],
    outcome: "Deployed & digunakan untuk mendukung operasional bisnis harian.",
  },
  {
    id: "proj-emission",
    title: "IoT Vehicle Exhaust Emission Monitoring (Fuzzy Mamdani)",
    year: "2024",
    category: "IoT & Embedded AI",
    accent: "#38bdf8",
    gradient: "from-sky-500/25 via-blue-600/15 to-slate-900",
    images: ["/projects/emisi-1.jpg", "/projects/emisi-2.jpg", "/projects/emisi-3.jpg", "/projects/emisi-4.jpg", "/projects/emisi-5.jpg"],
    shortDesc:
      "Sistem portabel berbasis ESP32 untuk memantau emisi gas buang CO dan HC kendaraan secara real-time menggunakan metode Fuzzy Mamdani dan aplikasi Blynk.",
    fullDesc:
      "Sistem pemantauan emisi gas buang kendaraan berbasis IoT menggunakan mikrokontroler Wemos D1 R32 (ESP32) dengan sensor gas MQ-7 dan MQ-2. Menerapkan inferensi Fuzzy Mamdani untuk mengklasifikasikan tingkat emisi dan indeks kualitas udara (AQI) secara real-time ke smartphone.",
    tech: [
      "ESP32 (Wemos D1 R32)",
      "MQ-7 & MQ-2",
      "Fuzzy Mamdani",
      "MATLAB",
      "Blynk IoT",
    ],
    features: [
      "Akuisisi konsentrasi gas Karbon Monoksida (CO) & Hidrokarbon (HC) secara live",
      "Klasifikasi tingkat emisi & generasi Air Quality Index (AQI) via logika Fuzzy Mamdani",
      "Monitoring nirkabel real-time melalui platform Blynk IoT di smartphone",
      "Kalibrasi & validasi akurasi terhadap commercial emission analyzer pada berbagai sepeda motor",
    ],
    outcome:
      "Tugas Akhir Sarjana Teknik Elektro — Tervalidasi dengan Gas Analyzer standar.",
  },
  {
    id: "proj-particulate",
    title: "Ambient Environmental Particulate Monitoring System",
    year: "2023–2024",
    category: "Environmental Instrumentation",
    accent: "#34d399",
    gradient: "from-emerald-500/25 via-teal-600/15 to-slate-900",
    images: ["/projects/partikulat-1.jpg", "/projects/partikulat-2.jpg", "/projects/partikulat-3.jpg", "/projects/partikulat-4.jpg", "/projects/partikulat-5.jpg", "/projects/partikulat-6.jpg"],
    shortDesc:
      "Sistem pemantauan partikulat udara ambien berbasis Arduino dan sensor lingkungan untuk pengukuran kualitas udara secara real-time.",
    fullDesc:
      "Merancang dan membangun perangkat keras embedded berbasis Arduino IDE yang terintegrasi dengan sensor partikulat lingkungan untuk mengumpulkan dan memantau konsentrasi debu/partikulat udara ambien secara real-time.",
    tech: ["Arduino IDE", "Particulate Sensors", "Embedded Systems", "IoT"],
    features: [
      "Integrasi sensor partikulat dengan mikrokontroler untuk pembacaan data kontinu",
      "Kalibrasi pembacaan sensor untuk akurasi pengukuran kualitas udara ambien",
      "Desain perangkat ringkas untuk kebutuhan pemantauan lingkungan",
    ],
    outcome:
      "Peraih Bronze Award di Mercu Buana Innovation Week 2024 & Dipresentasikan di PASTEL 2023.",
  },
];

const certificatesData: CertificateItem[] = [
  {
    id: "cert-bnsp",
    title:
      "BNSP Competency Certification — Electrical Engineering (Level 6 Industrial Automation)",
    issuer:
      "Badan Nasional Sertifikasi Profesi (BNSP) / LSP Universitas Mercu Buana",
    year: "2024",
    badge: "NATIONAL CERTIFICATION",
    accent: "border-orange-500/50 hover:border-orange-400",
    skills: ["Industrial Automation", "Electrical Engineering", "KKNI Level 6"],
  },
  {
    id: "cert-isokinetic",
    title: "Fundamentals and Applications of Isokinetic Sampling Methods",
    issuer: "PT Maju Selaras Instrumindo",
    year: "2026",
    badge: "TECHNICAL TRAINING",
    accent: "border-sky-500/50 hover:border-sky-400",
    skills: [
      "USEPA Method 5, 17, 26, 29",
      "Isokinetic Stack Sampling",
      "Emission Testing",
    ],
  },
  {
    id: "cert-bronze",
    title: "Bronze Award — Mercu Buana Innovation Week 2024",
    issuer: "Universitas Mercu Buana",
    year: "2024",
    badge: "INNOVATION AWARD",
    accent: "border-amber-500/50 hover:border-amber-400",
    skills: [
      "Ambient Particulate System",
      "IoT Innovation",
      "Hardware Prototyping",
    ],
  },
  {
    id: "cert-pastel",
    title: "Presenter at PASTEL 2023 & PKM-KC 2022 Participant",
    issuer:
      "Electrical Engineering Application & Systems Design Exhibition / Kemdikbud",
    year: "2022–2023",
    badge: "EXHIBITION & RESEARCH",
    accent: "border-emerald-500/50 hover:border-emerald-400",
    skills: [
      "System Design",
      "Karsa Cipta",
      "Environmental Instrumentation",
    ],
  },
];

const techStackData = [
  { name: "Arduino IDE", role: "Embedded Firmware", color: "text-cyan-400", Icon: Cpu },
  { name: "ESP32 / IoT", role: "Wireless Telemetry", color: "text-sky-400", Icon: Gauge },
  { name: "Laravel", role: "Web Framework", color: "text-orange-500", Icon: Code2 },
  { name: "MySQL", role: "Relational Database", color: "text-blue-400", Icon: Database },
  { name: "Supabase", role: "Cloud Backend & DB", color: "text-emerald-400", Icon: Database },
  { name: "Flutter", role: "Mobile App Dev", color: "text-sky-300", Icon: Smartphone },
  { name: "MATLAB", role: "Fuzzy & Simulation", color: "text-amber-400", Icon: Terminal },
  { name: "SketchUp", role: "3D Mechanical Design", color: "text-rose-400", Icon: Box },
  { name: "USEPA Methods", role: "M5, M17, M26, M29", color: "text-emerald-300", Icon: ShieldCheck },
  { name: "HTML / CSS / JS", role: "Frontend Web", color: "text-yellow-300", Icon: Code2 },
  { name: "VS Code", role: "Code Editor", color: "text-indigo-400", Icon: Terminal },
  { name: "Internal Calibration", role: "Pre-KAN Testing", color: "text-orange-300", Icon: Gauge },
];

export default function PortfolioShowcaseSection() {
  const [activeTab, setActiveTab] = useState<TabType>("projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const handleImageError = (src: string) => {
    setBrokenImages((prev) => ({ ...prev, [src]: true }));
  };

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveImageIdx(0);
  };

  const tabs: { id: TabType; label: string; Icon: React.ElementType }[] = [
    { id: "projects", label: "Projects", Icon: FolderGit2 },
    { id: "certificates", label: "Certifications & Awards", Icon: Award },
    { id: "techstack", label: "Skills & Tools", Icon: Layers },
  ];

  return (
    <section id="project" className="max-w-7xl mx-auto px-6 py-20">
      {/* Header Section */}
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
          Kumpulan karya rekayasa instrumentasi lingkungan, sistem IoT berbasis
          mikrokontroler, aplikasi web full-stack, serta sertifikasi kompetensi.
        </p>
      </motion.div>

      {/* Bar Navigasi 3 Tab */}
      <div className="mt-10 max-w-3xl mx-auto p-1.5 rounded-2xl bg-[#081024]/95 border border-blue-900/60 grid grid-cols-3 gap-1.5 shadow-xl">
        {tabs.map((tab) => {
          const IconComponent = tab.Icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative py-3.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-2 transition-colors cursor-pointer ${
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
              <span className="relative z-10 text-center">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Konten Tab */}
      <div className="mt-12">
        <AnimatePresence mode="wait">
          {/* TAB 1: PROJECTS (3 PROYEK) */}
          {activeTab === "projects" && (
            <motion.div
              key="projects-tab"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {projectsData.map((project, idx) => {
                const coverSrc = project.images[0];
                const hasCoverImage = coverSrc && !brokenImages[coverSrc];

                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    whileHover={{ y: -5 }}
                    className="group rounded-2xl bg-[#091229]/90 border border-blue-900/60 hover:border-orange-500/60 overflow-hidden flex flex-col justify-between transition-all shadow-lg"
                  >
                    <div>
                      {/* Cover Foto Proyek */}
                      <div
                        onClick={() => openProjectModal(project)}
                        className={`relative h-48 bg-gradient-to-br ${project.gradient} border-b border-blue-900/50 overflow-hidden cursor-pointer`}
                      >
                        {hasCoverImage ? (
                          <>
                            <img
                              src={coverSrc}
                              alt={project.title}
                              onError={() => handleImageError(coverSrc)}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#091229] via-transparent to-slate-950/65" />
                          </>
                        ) : (
                          <div className="absolute inset-0 p-5 flex flex-col justify-between">
                            <div
                              className="absolute inset-0 opacity-25"
                              style={{
                                backgroundImage:
                                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                                backgroundSize: "24px 24px",
                              }}
                            />
                            <div className="mt-auto relative z-10 flex items-end justify-between gap-3">
                              <div className="text-[11px] font-mono text-slate-300/80">
                                📁 Letakkan foto di{" "}
                                <span className="text-sky-300">
                                  public{coverSrc}
                                </span>
                              </div>
                              <div
                                className="w-10 h-10 rounded-xl bg-slate-950/80 border border-white/15 flex items-center justify-center font-mono text-xs font-black shrink-0"
                                style={{ color: project.accent }}
                              >
                                0{idx + 1}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Badge Kategori & Tahun */}
                        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-slate-950/80 backdrop-blur-sm border border-white/15 text-slate-200 truncate">
                            {project.category}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-950/80 backdrop-blur-sm border border-white/15 text-sky-300">
                              <ImageIcon className="w-3 h-3" />
                              {project.images.length}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold text-orange-300 bg-slate-950/80 backdrop-blur-sm border border-white/15">
                              {project.year}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Isi Kartu */}
                      <div className="p-6">
                        <h3 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition leading-snug">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                          {project.shortDesc}
                        </p>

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

                    {/* Footer Kartu */}
                    <div className="px-6 py-4 bg-[#070e20] border-t border-slate-800/80 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-mono text-emerald-400 truncate">
                        ✓ {project.outcome}
                      </span>

                      <button
                        onClick={() => openProjectModal(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-orange-500 text-xs font-semibold text-white transition cursor-pointer shrink-0"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* TAB 2: CERTIFICATIONS & AWARDS */}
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
                        {cert.badge}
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
                        <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 mt-1">
                          Issued by{" "}
                          <span className="text-slate-200">{cert.issuer}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-0.5 rounded text-[11px] bg-slate-900 text-sky-300 border border-blue-900/50"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* TAB 3: SKILLS & TOOLS */}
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

      {/* MODAL DETAIL PROYEK + GALERI FOTO INTERAKTIF */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-[#09132b] border border-blue-800/80 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Header Modal */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">
                    {selectedProject.category} • {selectedProject.year}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 transition cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Galeri Foto Proyek */}
              {selectedProject.images.length > 0 && (
                <div className="mt-5">
                  <div className="relative h-60 sm:h-80 rounded-2xl bg-[#040916] border border-blue-900/70 overflow-hidden flex items-center justify-center">
                    {!brokenImages[selectedProject.images[activeImageIdx]] ? (
                      <img
                        src={selectedProject.images[activeImageIdx]}
                        alt={`${selectedProject.title} - Foto ${activeImageIdx + 1}`}
                        onError={() =>
                          handleImageError(selectedProject.images[activeImageIdx])
                        }
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="text-center px-6 space-y-2">
                        <ImageIcon className="w-10 h-10 text-slate-600 mx-auto" />
                        <p className="text-xs font-mono text-slate-400">
                          File foto belum ditemukan di{" "}
                          <span className="text-sky-400">
                            public{selectedProject.images[activeImageIdx]}
                          </span>
                        </p>
                      </div>
                    )}

                    {/* Tombol Geser Kiri / Kanan */}
                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setActiveImageIdx((prev) =>
                              prev === 0
                                ? selectedProject.images.length - 1
                                : prev - 1
                            )
                          }
                          aria-label="Previous photo"
                          className="absolute left-3 w-9 h-9 rounded-full bg-slate-950/80 hover:bg-orange-500 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() =>
                            setActiveImageIdx((prev) =>
                              prev === selectedProject.images.length - 1
                                ? 0
                                : prev + 1
                            )
                          }
                          aria-label="Next photo"
                          className="absolute right-3 w-9 h-9 rounded-full bg-slate-950/80 hover:bg-orange-500 border border-white/15 text-white flex items-center justify-center transition cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}

                    {/* Indikator Nomor Foto */}
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-950/80 border border-white/15 text-slate-200">
                      {activeImageIdx + 1} / {selectedProject.images.length}
                    </span>
                  </div>

                  {/* Bar Thumbnail Kecil */}
                  {selectedProject.images.length > 1 && (
                    <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                      {selectedProject.images.map((imgSrc, i) => (
                        <button
                          key={imgSrc}
                          onClick={() => setActiveImageIdx(i)}
                          className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                            activeImageIdx === i
                              ? "border-orange-500 scale-105"
                              : "border-slate-800 opacity-60 hover:opacity-100"
                          }`}
                        >
                          {!brokenImages[imgSrc] ? (
                            <img
                              src={imgSrc}
                              alt={`Thumbnail ${i + 1}`}
                              onError={() => handleImageError(imgSrc)}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-[10px] font-mono text-slate-500">
                              #{i + 1}
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                {selectedProject.fullDesc}
              </p>

              {/* Highlight Hasil */}
              <div className="mt-5 p-4 rounded-xl bg-emerald-950/35 border border-emerald-500/30">
                <div className="text-[11px] font-mono font-bold text-emerald-400 uppercase">
                  Impact &amp; Validation
                </div>
                <p className="text-xs sm:text-sm text-slate-200 mt-1">
                  {selectedProject.outcome}
                </p>
              </div>

              {/* Fitur & Implementasi Teknis */}
              <div className="mt-6">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Technical Implementation &amp; Features
                </div>
                <ul className="space-y-2.5">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Tags */}
              <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-[#060d1f] border border-blue-900/70 text-sky-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}