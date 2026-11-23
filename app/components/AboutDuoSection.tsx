"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Sparkles,
  ArrowUpRight,
  Terminal,
  Cpu,
  Layers,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const teamMembers = [
  {
    code: "DEV // 01",
    name: "BILLY SHULTAN AL HADIY",
    role: "Frontend & Electrical Engineer",
    accent: "cyan",
    badgeColor: "text-sky-400 border-sky-500/40 bg-sky-500/10",
    glowBorder: "hover:border-sky-400/70 hover:shadow-[0_0_35px_rgba(56,189,248,0.18)]",
    iconBg: "from-sky-500 to-blue-600",
    Icon: Code2,
    bio: "Spesialis merancang antarmuka modern, animasi interaktif 3D web, desain responsif, dan pengalaman pengguna yang mulus.",
    focus: ["React & Next.js", "Tailwind CSS", "Framer Motion", "UI/UX Design"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    code: "DEV // 02",
    name: "HENDRA KUSUMA",
    role: "Backend & System Architect",
    accent: "orange",
    badgeColor: "text-orange-400 border-orange-500/40 bg-orange-500/10",
    glowBorder: "hover:border-orange-400/70 hover:shadow-[0_0_35px_rgba(249,115,22,0.18)]",
    iconBg: "from-orange-500 to-amber-600",
    Icon: Server,
    bio: "Fokus membangun arsitektur server yang cepat, manajemen database real-time, integrasi API, serta keamanan sistem aplikasi.",
    focus: ["Node.js & Laravel", "Supabase & SQL", "REST API", "Cloud Deploy"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
];

export default function AboutDuoSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-20">
      {/* Header Narasi Singkat Tim */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-xs font-mono text-sky-300 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-orange-400" />
          <span>TWO MINDS, ONE DIGITAL ENGINE</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Kolaborasi <span className="text-sky-400">Frontend</span> &{" "}
          <span className="text-orange-400">Backend</span> dalam Satu Tim
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
          Kami menggabungkan ketajaman visual interaktif dengan arsitektur sistem
          yang solid untuk mengubah ide menjadi produk digital siap pakai.
        </p>
      </motion.div>

      {/* 2 Kartu Profil Anggota Tim (Tanpa Foto) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {teamMembers.map((member, index) => {
          const IconComponent = member.Icon;
          return (
            <motion.div
              key={member.code}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl bg-[#091229]/90 backdrop-blur-md border border-blue-900/60 p-7 sm:p-8 transition-all duration-300 ${member.glowBorder}`}
            >
              {/* Aksen Sudut Futuristik */}
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`px-3 py-1 rounded-md text-xs font-mono font-bold border ${member.badgeColor}`}
                >
                  {member.code}
                </span>

                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>AVAILABLE</span>
                </div>
              </div>

              {/* Ikon Role & Nama Anggota */}
              <div className="flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${member.iconBg} flex items-center justify-center text-slate-950 shadow-lg shrink-0`}
                >
                  <IconComponent className="w-7 h-7 stroke-[2.2]" />
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-black tracking-wide text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm font-mono text-slate-300 mt-0.5">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Deskripsi Singkat */}
              <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                {member.bio}
              </p>

              {/* Keahlian Utama */}
              <div className="mt-6">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  Core Specialization
                </div>
                <div className="flex flex-wrap gap-2">
                  {member.focus.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-[#0d1936] border border-blue-800/50 text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Kartu */}
              <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700/70 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 transition"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700/70 flex items-center justify-center text-slate-300 hover:text-white hover:border-sky-400 transition"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                </div>

                <a
                  href="#project"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-orange-400 transition"
                >
                  <span>Lihat Karya</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bar Sinergi Kerja Tim 3 Langkah */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 rounded-2xl bg-[#081024]/80 border border-blue-900/50 p-6 grid grid-cols-1 sm:grid-cols-3 gap-6"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono text-sky-400">STEP 01</div>
            <div className="text-sm font-bold text-white">UI/UX & Prototyping</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono text-orange-400">STEP 02</div>
            <div className="text-sm font-bold text-white">Clean Fullstack Code</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono text-emerald-400">STEP 03</div>
            <div className="text-sm font-bold text-white">Fast Cloud Deployment</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}