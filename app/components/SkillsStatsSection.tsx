"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, GraduationCap, Globe2, ArrowUpRight, Zap } from "lucide-react";

const leftSkills = [
  { name: "Air & Water Monitoring", tag: "HVAS / WQMS", color: "#38bdf8" },
  { name: "USEPA Stack Sampling", tag: "M5, 17, 26, 29", color: "#60a5fa" },
  { name: "Internal Calibration", tag: "Pre-KAN QC", color: "#22d3ee" },
  { name: "Electrical & Mechanical", tag: "Troubleshooting", color: "#818cf8" },
];

const rightSkills = [
  { name: "IoT & Microcontrollers", tag: "ESP32 / Arduino", color: "#fb923c" },
  { name: "Laravel & Web Dashboard", tag: "Fullstack Web", color: "#f97316" },
  { name: "MySQL & Supabase", tag: "Database", color: "#34d399" },
  { name: "Flutter & SketchUp", tag: "App & 3D CAD", color: "#fbbf24" },
];

function AnimatedCounter({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    const steps = 35;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(current);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function SkillsStatsSection() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* DIAGRAM SKILLS BERCAHAYA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl bg-[#070f24]/85 border border-blue-900/50 p-6 sm:p-12 overflow-hidden"
      >
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Kolom Kiri: Engineering & Instrumentation */}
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
                className={`flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#0b1633] border transition-all cursor-default ${
                  activeSkill === skill.name
                    ? "border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.28)] -translate-x-1"
                    : "border-blue-800/60 hover:border-sky-400/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: skill.color }}
                  />
                  <span className="font-bold text-sm text-white">
                    {skill.name}
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-900/90 text-sky-300 border border-sky-500/20 shrink-0">
                  {skill.tag}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Kolom Tengah: Sirkuit SVG & Kotak SKILLS */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-6">
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 320 280"
              fill="none"
            >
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
                <span>CORE COMPETENCY</span>
              </div>
              <span className="text-2xl sm:text-3xl font-black tracking-widest text-white">
                SKILLS
              </span>
            </motion.div>
          </div>

          {/* Kolom Kanan: IoT & Software Development */}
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
                className={`flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#0b1633] border transition-all cursor-default ${
                  activeSkill === skill.name
                    ? "border-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.28)] translate-x-1"
                    : "border-blue-800/60 hover:border-orange-400/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: skill.color }}
                  />
                  <span className="font-bold text-sm text-white">
                    {skill.name}
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-900/90 text-orange-300 border border-orange-500/20 shrink-0">
                  {skill.tag}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 3 KARTU STATISTIK PENCAPAIAN CV */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "YEARS OF EXPERIENCE",
            subtitle: "Instrumentation, Electrical & IoT Integration",
            value: 3,
            decimals: 0,
            suffix: "+",
            Icon: Briefcase,
            accent: "text-sky-400",
            borderHover: "hover:border-sky-400/70",
          },
          {
            label: "B.ENG GPA (OUT OF 4.00)",
            subtitle: "Electrical Engineering — Univ. Mercu Buana",
            value: 3.5,
            decimals: 2,
            suffix: "",
            Icon: GraduationCap,
            accent: "text-orange-400",
            borderHover: "hover:border-orange-400/70",
          },
          {
            label: "COUNTRIES FIELD SUPPORT",
            subtitle: "Commissioning across Indonesia & Malaysia",
            value: 2,
            decimals: 0,
            suffix: "",
            Icon: Globe2,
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
                  <AnimatedCounter
                    target={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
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