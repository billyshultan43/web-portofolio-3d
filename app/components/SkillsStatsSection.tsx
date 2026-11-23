"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FolderGit2, Award, Clock, ArrowUpRight, Zap } from "lucide-react";

const leftSkills = [
  { name: "React & Next.js", tag: "Frontend", color: "#38bdf8" },
  { name: "TypeScript", tag: "Language", color: "#60a5fa" },
  { name: "Tailwind CSS", tag: "Styling", color: "#22d3ee" },
  { name: "Three.js & Motion", tag: "3D & Anim", color: "#818cf8" },
];

const rightSkills = [
  { name: "Node.js & Express", tag: "Backend", color: "#fb923c" },
  { name: "Laravel & PHP", tag: "Framework", color: "#f97316" },
  { name: "Supabase & SQL", tag: "Database", color: "#34d399" },
  { name: "REST API & Vercel", tag: "DevOps", color: "#fbbf24" },
];

function AnimatedCounter({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1400; // 1.4 detik
    const stepTime = Math.max(Math.floor(duration / target), 30);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function SkillsStatsSection() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* BAGIAN A: DIAGRAM SKILLS BERCAHAYA SEPERTI DI VIDEO */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl bg-[#070f24]/85 border border-blue-900/50 p-6 sm:p-12 overflow-hidden"
      >
        {/* Cahaya Latar Halus di Tengah */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Kolom Kiri: 4 Node Frontend */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {leftSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onMouseEnter={() => setActiveSkill(skill.name)}
                onMouseLeave={() => setActiveSkill(null)}
                className={`group flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#0b1633] border transition-all cursor-default ${
                  activeSkill === skill.name
                    ? "border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.28)] -translate-x-1"
                    : "border-blue-800/60 hover:border-sky-400/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: skill.color }}
                  />
                  <span className="font-bold text-sm sm:text-base text-white">
                    {skill.name}
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-900/90 text-sky-300 border border-sky-500/20">
                  {skill.tag}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Kolom Tengah: Garis Sirkuit SVG Bercahaya + Kotak SKILLS */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-6">
            {/* Garis Lengkung SVG (Tampil di Layar Desktop) */}
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 320 280"
              fill="none"
            >
              {/* Jalur Kiri ke Tengah */}
              {[35, 105, 175, 245].map((yPos, idx) => (
                <g key={`left-${idx}`}>
                  <path
                    d={`M 0 ${yPos} C 80 ${yPos}, 90 140, 160 140`}
                    stroke="rgba(56, 189, 248, 0.22)"
                    strokeWidth="2"
                  />
                  <motion.path
                    d={`M 0 ${yPos} C 80 ${yPos}, 90 140, 160 140`}
                    stroke="#38bdf8"
                    strokeWidth="2.5"
                    strokeDasharray="18 140"
                    animate={{ strokeDashoffset: [158, 0] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: idx * 0.35,
                    }}
                  />
                </g>
              ))}

              {/* Jalur Kanan ke Tengah */}
              {[35, 105, 175, 245].map((yPos, idx) => (
                <g key={`right-${idx}`}>
                  <path
                    d={`M 320 ${yPos} C 240 ${yPos}, 230 140, 160 140`}
                    stroke="rgba(249, 115, 22, 0.22)"
                    strokeWidth="2"
                  />
                  <motion.path
                    d={`M 320 ${yPos} C 240 ${yPos}, 230 140, 160 140`}
                    stroke="#f97316"
                    strokeWidth="2.5"
                    strokeDasharray="18 140"
                    animate={{ strokeDashoffset: [158, 0] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: idx * 0.35,
                    }}
                  />
                </g>
              ))}
            </svg>

            {/* Kotak Inti SKILLS di Tengah */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 22px rgba(249, 115, 22, 0.25)",
                  "0 0 42px rgba(56, 189, 248, 0.45)",
                  "0 0 22px rgba(249, 115, 22, 0.25)",
                ],
              }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="relative z-10 px-8 py-5 rounded-2xl bg-[#050b1a] border-2 border-orange-500/80 flex flex-col items-center justify-center"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-sky-400 uppercase mb-1">
                <Zap className="w-3.5 h-3.5 text-orange-400" />
                <span>CORE ENGINE</span>
              </div>
              <span className="text-2xl sm:text-3xl font-black tracking-widest text-white">
                SKILLS
              </span>
            </motion.div>
          </div>

          {/* Kolom Kanan: 4 Node Backend */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {rightSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onMouseEnter={() => setActiveSkill(skill.name)}
                onMouseLeave={() => setActiveSkill(null)}
                className={`group flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#0b1633] border transition-all cursor-default ${
                  activeSkill === skill.name
                    ? "border-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.28)] translate-x-1"
                    : "border-blue-800/60 hover:border-orange-400/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: skill.color }}
                  />
                  <span className="font-bold text-sm sm:text-base text-white">
                    {skill.name}
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-900/90 text-orange-300 border border-orange-500/20">
                  {skill.tag}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* BAGIAN B: 3 KARTU STATISTIK ANGKA BERJALAN */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "TOTAL PROJECTS",
            subtitle: "Innovative web & digital solutions crafted",
            value: 18,
            Icon: FolderGit2,
            accent: "text-sky-400",
            borderHover: "hover:border-sky-400/70",
          },
          {
            label: "CERTIFICATES",
            subtitle: "Professional skills & competencies validated",
            value: 12,
            Icon: Award,
            accent: "text-orange-400",
            borderHover: "hover:border-orange-400/70",
          },
          {
            label: "YEARS OF EXPERIENCE",
            subtitle: "Continuous learning & team collaboration",
            value: 3,
            Icon: Clock,
            accent: "text-emerald-400",
            borderHover: "hover:border-emerald-400/70",
          },
        ].map((stat, idx) => {
          const StatIcon = stat.Icon;
          return (
            <motion.a
              key={stat.label}
              href="#project"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -5 }}
              className={`group rounded-2xl bg-[#091229]/90 border border-blue-900/60 p-6 sm:p-7 flex flex-col justify-between transition-all ${stat.borderHover}`}
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center">
                  <StatIcon className={`w-5 h-5 ${stat.accent}`} />
                </div>
                <span className="text-3xl sm:text-4xl font-black text-white">
                  <AnimatedCounter target={stat.value} />
                </span>
              </div>

              <div className="mt-6 flex items-end justify-between">
                <div>
                  <div className="text-xs font-mono font-bold tracking-wider text-slate-200 uppercase">
                    {stat.label}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{stat.subtitle}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}