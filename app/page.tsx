"use client";

import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { MapPin, ChevronRight, ShieldCheck, Mail } from "lucide-react";
import InteractiveGrid from "./components/InteractiveGrid";
import SplashScreen from "./components/SplashScreen";
import SoloPhoto3D from "./components/SoloPhoto3D";
import AboutPersonalSection from "./components/AboutPersonalSection";
import SkillsStatsSection from "./components/SkillsStatsSection";
import PortfolioShowcaseSection from "./components/PortfolioShowcaseSection";
import ContactAndCommentsSection from "./components/ContactAndCommentsSection";
import LiveFooter from "./components/LiveFooter";
import FloatingChatbot from "./components/FloatingChatbot";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "./components/SocialIcons";

const techBadges = [
  "IoT & ESP32",
  "USEPA Methods",
  "HVAS & WQMS",
  "Laravel",
  "MySQL",
  "Supabase",
  "Flutter",
  "Arduino IDE",
];

export default function Home() {
  return (
    <main className="relative min-h-screen text-white selection:bg-orange-500 selection:text-white">
      {/* 1. Layar Pembuka */}
      <SplashScreen />

      {/* 2. Background Grid Bergerak */}
      <InteractiveGrid />

      {/* 3. Navbar Pribadi */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#060d1f]/80 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between text-sm font-medium">
          <nav className="hidden md:flex items-center gap-12 text-slate-200">
            <a href="#home" className="hover:text-orange-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-orange-400 transition">
              Experience
            </a>
          </nav>

          <a href="#home" className="flex items-center gap-3 mx-auto md:mx-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-orange-500 flex items-center justify-center font-black text-slate-950 shadow-lg shadow-sky-500/25">
              BS
            </div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-wide text-white text-sm sm:text-base">
                BILLY SHULTAN AL HADIY
              </div>
              <div className="text-[10px] font-bold tracking-widest text-orange-400 uppercase">
                ELECTRICAL &amp; IOT ENGINEER
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-12 text-slate-200">
            <a href="#project" className="hover:text-orange-400 transition">
              Projects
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
        className="max-w-7xl mx-auto px-6 pt-0 pb-20 lg:pt-2 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        {/* Kiri: Foto ID Card Lanyard 3D Menggantung & Bisa Ditarik */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col items-center justify-start"
        >
          <SoloPhoto3D
            className="w-full max-w-[460px] h-[440px] sm:h-[510px]"
            scale={1.02}
          />
          <span className="-mt-3 px-3 py-1 rounded-full bg-slate-900/75 border border-blue-900/60 text-[11px] font-mono text-slate-400">
            ↕ Klik &amp; tarik kartu ID untuk mengayunkan
          </span>
        </motion.div>

        {/* Kanan: Identitas, Typing Role & Ringkasan CV */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-xs text-slate-200 mb-6 shadow-md">
            <MapPin className="w-3.5 h-3.5 text-orange-400" />
            <span>Jakarta Barat, DKI Jakarta • BNSP Level 6 Certified</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] uppercase hero-title-glow">
            BILLY SHULTAN
            <br />
            AL HADIY
          </h1>

          <div className="mt-5 text-xl sm:text-3xl font-mono font-semibold text-white h-10">
            <TypeAnimation
              sequence={[
                "Electrical Engineer",
                1800,
                "Instrumentation Technician",
                1800,
                "IoT & Embedded Developer",
                1800,
                "System Integration Specialist",
                1800,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
            Electrical Engineer &amp; Technician with nearly 3 years of
            experience in environmental instrumentation, electrical systems,
            IoT, and end-to-end system integration—from hardware, microcontrollers,
            and USEPA calibration to databases and web dashboards.
          </p>

          {/* Badges Keahlian Utama */}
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

          {/* Tautan Kontak Cepat */}
          <div className="mt-7 flex items-center gap-3.5">
            <a
              href="https://www.linkedin.com/in/billyshultan"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-[#0b152c] border border-blue-800/60 flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400 hover:bg-sky-500/15 transition"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/6285711616091"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full bg-[#0b152c] border border-blue-800/60 flex items-center justify-center text-slate-300 hover:text-white hover:border-emerald-400 hover:bg-emerald-500/15 transition"
            >
              <WhatsappIcon className="w-4 h-4" />
            </a>
            <a
              href="mailto:billyshultan00@email.com"
              aria-label="Email"
              className="w-10 h-10 rounded-full bg-[#0b152c] border border-blue-800/60 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 hover:bg-orange-500/15 transition"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#project"
              aria-label="Projects"
              className="w-10 h-10 rounded-full bg-[#0b152c] border border-blue-800/60 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 hover:bg-orange-500/15 transition"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* 5. Marquee Berjalan 2 Baris (ABOUT ME) */}
      <section id="about" className="py-8 overflow-hidden select-none">
        <div className="animate-marquee-left flex gap-8 text-4xl sm:text-6xl font-black uppercase tracking-wider">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="text-white">ABOUT ME</span>
              <span className="text-orange-500">ABOUT ME</span>
            </span>
          ))}
        </div>

        <div className="animate-marquee-right flex gap-8 text-4xl sm:text-6xl font-black uppercase tracking-wider mt-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="text-orange-500">ABOUT ME</span>
              <span className="text-white">ABOUT ME</span>
            </span>
          ))}
        </div>

        <div className="max-w-4xl mx-auto px-6 mt-10 flex items-center gap-4 text-xs sm:text-sm text-slate-400">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-slate-700" />
          <span>❖ Electrical Engineering • Environmental Instrumentation • IoT ❖</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-700 to-slate-700" />
        </div>
      </section>

      {/* 6. Experience, Education & Leadership */}
      <AboutPersonalSection />

      {/* 7. Diagram Skills & Statistik CV */}
      <SkillsStatsSection />

      {/* 8. Projects, Certifications & Tools */}
      <PortfolioShowcaseSection />

      {/* 9. Kontak & Guestbook */}
      <ContactAndCommentsSection />

      {/* 10. Footer Real-Time */}
      <LiveFooter />

      {/* 11. Floating CV AI Assistant */}
      <FloatingChatbot />
    </main>
  );
}