"use client";

import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Lightbulb, ChevronRight, ShieldCheck } from "lucide-react";
import InteractiveGrid from "./components/InteractiveGrid";
import SplashScreen from "./components/SplashScreen";
import DuoPhoto3D from "./components/DuoPhoto3D";
import AboutDuoSection from "./components/AboutDuoSection";
import SkillsStatsSection from "./components/SkillsStatsSection";
import PortfolioShowcaseSection from "./components/PortfolioShowcaseSection";
import ContactAndCommentsSection from "./components/ContactAndCommentsSection";
import LiveFooter from "./components/LiveFooter";
import FloatingChatbot from "./components/FloatingChatbot";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
  InstagramIcon,
} from "./components/SocialIcons";

const techBadges = ["React", "Vue", "Next.js", "Laravel", "Node.js", "Flutter"];

export default function Home() {
  return (
    <main className="relative min-h-screen text-white selection:bg-orange-500 selection:text-white">
      {/* 1. Layar Pembuka */}
      <SplashScreen />

      {/* 2. Background Grid & Kursor Menyala */}
      <InteractiveGrid />

     {/* 3. Navbar Futuristik */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#060d1f]/80 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between text-sm font-medium">
          {/* Menu Kiri */}
          <nav className="hidden md:flex items-center gap-12 text-slate-200">
            <a href="#home" className="hover:text-orange-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-orange-400 transition">
              About
            </a>
          </nav>

          {/* Logo Tengah Tim */}
          <a href="#home" className="flex items-center gap-3 mx-auto md:mx-0">
            <div className="w-10 h-10 rounded-lg bg-slate-100/95 border border-sky-400/50 shadow-[0_0_15px_rgba(56,189,248,0.25)] overflow-hidden flex items-center justify-center shrink-0">
              <img
                src="/logo.png"
                alt="H&B TechLabs Logo"
                className="w-full h-full object-contain scale-150"
              />
            </div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-wide text-white text-sm sm:text-base">
                H&amp;B TECHLABS
              </div>
              <div className="text-[10px] font-bold tracking-widest text-orange-400 uppercase">
                LET&apos;S SEE THE AWESOME EXPERIENCE
              </div>
            </div>
          </a>

          {/* Menu Kanan */}
          <nav className="hidden md:flex items-center gap-12 text-slate-200">
            <a href="#project" className="hover:text-orange-400 transition">
              Project
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 hover:text-orange-400 transition"
            >
              <span>Contact</span>
              <ShieldCheck className="w-4 h-4 text-orange-400" />
            </a>
          </nav>
        </div>
      </header>
      {/* 4. Hero Section */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 pt-12 pb-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
        {/* Kiri: 2 Foto Tim dalam Frame 3D Real Interaktif */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex justify-center"
        >
          <DuoPhoto3D
            className="w-full max-w-[480px] h-[400px] sm:h-[460px]"
            scale={1.06}
          />
        </motion.div>

        {/* Kanan: Teks Utama, Typing Animation & Badges */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          {/* Badge Pill Atas */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-xs text-slate-200 mb-6 shadow-md">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>Innovation For The Future</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </div>

          {/* Judul Utama */}
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] uppercase hero-title-glow">
            WELCOME TO OUR
            <br />
            PORTOFOLIO
          </h1>

          {/* Efek Mengetik Otomatis */}
          <div className="mt-5 text-xl sm:text-3xl font-mono font-semibold text-white h-10">
            <TypeAnimation
              sequence={[
                "Front End Developer",
                1800,
                "Back End Developer",
                1800,
                "UI/UX Designer",
                1800,
                "Full Stack Duo Team",
                1800,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          {/* Deskripsi Singkat Tim */}
          <p className="mt-4 max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
            We craft responsive and visually engaging websites using React,
            Tailwind CSS, and modern web technologies. Together as a two-person
            engineering duo, we also build robust backend systems and seamless
            digital experiences.
          </p>

          {/* Deretan Pill Tech Stack */}
          <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-2.5">
            {techBadges.map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#0b152c] border border-blue-800/60 text-slate-200 hover:border-orange-500 hover:text-orange-400 hover:-translate-y-0.5 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Ikon Sosial Media */}
          <div className="mt-7 flex items-center gap-3.5">
            {[GithubIcon, LinkedinIcon, WhatsappIcon, InstagramIcon].map(
              (Icon, idx) => (
                <a
                  key={idx}
                  href="#contact"
                  className="w-10 h-10 rounded-full bg-[#0b152c] border border-blue-800/60 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 hover:bg-orange-500/15 transition"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            )}
          </div>
        </motion.div>
      </section>

      {/* 5. Marquee Berjalan 2 Baris (ABOUT US) */}
      <section id="about" className="py-8 overflow-hidden select-none">
        {/* Baris 1 ke Kiri */}
        <div className="animate-marquee-left flex gap-8 text-4xl sm:text-6xl font-black uppercase tracking-wider">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="text-white">ABOUT US</span>
              <span className="text-orange-500">ABOUT US</span>
            </span>
          ))}
        </div>

        {/* Baris 2 ke Kanan */}
        <div className="animate-marquee-right flex gap-8 text-4xl sm:text-6xl font-black uppercase tracking-wider mt-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="text-orange-500">ABOUT US</span>
              <span className="text-white">ABOUT US</span>
            </span>
          ))}
        </div>

        {/* Pembatas Subjudul */}
        <div className="max-w-4xl mx-auto px-6 mt-10 flex items-center gap-4 text-xs sm:text-sm text-slate-400">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-slate-700" />
          <span>❖ Passionate about coding and creative technology ❖</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-700 to-slate-700" />
        </div>
      </section>

      {/* 6. Profil Tim 2 Orang (Tanpa Foto) */}
      <AboutDuoSection />

      {/* 7. Diagram Skills Bercahaya & Kartu Statistik Angka Berjalan */}
      <SkillsStatsSection />

      {/* 8. Portfolio Showcase Berbasis Tab (Projects, Certificates, Tech Stack) */}
      <PortfolioShowcaseSection />

      {/* 9. Form Kontak, Social Hub & Kolom Komentar */}
      <ContactAndCommentsSection />

      {/* 10. Footer Real-Time (Visitor, Sapaan Waktu & Jam Digital) */}
      <LiveFooter />

      {/* 11. Floating AI Chatbot Assistant */}
      <FloatingChatbot />
    </main>
  );
}