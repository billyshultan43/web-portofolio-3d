"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Users,
  Sparkles,
  CheckCircle2,
  MapPin,
  Calendar,
  Award,
} from "lucide-react";

const workExperiences = [
  {
    role: "Technician — Instrumentation & IoT Systems",
    company: "PT Maju Selaras Instrumindo",
    period: "Des 2023 – Present",
    location: "Indonesia & Malaysia",
    badge: "CURRENT ROLE",
    accent: "border-sky-500/50 hover:border-sky-400",
    dotColor: "bg-sky-400",
    highlights: [
      "Mengembangkan & mendigitalisasi peralatan pemantauan kualitas udara ambien (High Volume Air Sampler / HVAS untuk TSP, PM10, PM2.5).",
      "Merancang sistem pemantauan kualitas air (WQMS) end-to-end: pemilihan sensor, mikrokontroler, desain elektrikal & mekanikal, database, hingga web dashboard.",
      "Merakit & menguji alat ukur emisi sumber tidak bergerak sesuai standar USEPA Method 17, Method 5 & 29, dan Method 26.",
      "Melakukan pengujian fungsional, kalibrasi internal pra-KAN, preventive/corrective maintenance, serta pelatihan teknis pelanggan.",
      "Instalasi, commissioning, dan technical support lintas wilayah Indonesia serta Malaysia (Airwaswater Management Sdn. Bhd., Seremban, Negeri Sembilan).",
    ],
  },
  {
    role: "Laboratory Assistant",
    company: "Laboratorium Teknik Elektro — Universitas Mercu Buana",
    period: "Feb 2021 – Feb 2023",
    location: "Jakarta Barat, Indonesia",
    badge: "ACADEMIC LAB",
    accent: "border-orange-500/40 hover:border-orange-400",
    dotColor: "bg-orange-400",
    highlights: [
      "Membimbing mahasiswa dalam sesi praktikum Teknik Elektro sesuai modul dan prosedur keselamatan laboratorium.",
      "Memeriksa, menguji, mengkalibrasi kesiapan alat ukur listrik, serta membantu dosen mengevaluasi hasil praktikum.",
    ],
  },
  {
    role: "Assistant Technician",
    company: "Bil-Q Teknik Cool",
    period: "2018 – 2021",
    location: "Jakarta, Indonesia",
    badge: "HVAC & ELECTRICAL",
    accent: "border-emerald-500/40 hover:border-emerald-400",
    dotColor: "bg-emerald-400",
    highlights: [
      "Instalasi sistem tata udara (AC) residensial & komersial, pemipaan refrigeran, instalasi kelistrikan, dan sistem drainase.",
      "Troubleshooting gangguan kelistrikan maupun sistem pendingin serta pengujian fungsi pasca-perbaikan.",
    ],
  },
];

export default function AboutPersonalSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-20">
      {/* Header Narasi Pribadi */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-xs font-mono text-sky-300 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-orange-400" />
          <span>HARDWARE • EMBEDDED IOT • WEB DASHBOARD</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          End-to-End <span className="text-sky-400">Instrumentation</span> &amp;{" "}
          <span className="text-orange-400">System Integration</span>
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
          Berpengalaman hampir 3 tahun menjembatani perangkat keras lapangan,
          mikrokontroler IoT, kalibrasi standar USEPA, hingga pembangunan
          database dan dashboard pemantauan berbasis web.
        </p>
      </motion.div>

      {/* Grid Utama: Kiri (Work Experience) & Kanan (Education + Organizations) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* KOLOM KIRI (7 Kolom): Work Experience Timeline */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2.5 text-sm font-mono font-bold uppercase tracking-wider text-sky-400">
            <Briefcase className="w-4 h-4" />
            <span>Work Experience</span>
          </div>

          {workExperiences.map((job, idx) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className={`rounded-2xl bg-[#091229]/90 border p-6 sm:p-7 transition-all shadow-lg ${job.accent}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-300">
                  <span className={`w-2 h-2 rounded-full ${job.dotColor}`} />
                  {job.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-slate-900 border border-slate-700 text-orange-300">
                  <Calendar className="w-3 h-3" />
                  {job.period}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                {job.role}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-sky-300 font-medium">
                <span>{job.company}</span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <MapPin className="w-3.5 h-3.5" />
                  {job.location}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {job.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* KOLOM KANAN (5 Kolom): Education & Organizational Leadership */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card Education */}
          <div className="flex items-center gap-2.5 text-sm font-mono font-bold uppercase tracking-wider text-orange-400">
            <GraduationCap className="w-4 h-4" />
            <span>Education &amp; Academic</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl bg-[#091229]/90 border border-orange-500/40 p-6 sm:p-7 shadow-lg"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-orange-500/15 border border-orange-500/30 text-orange-300">
                GPA: 3.50 / 4.00
              </span>
              <span className="text-xs font-mono text-slate-400">
                Sep 2020 – Agu 2026
              </span>
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-white">
              Bachelor of Electrical Engineering
            </h3>
            <p className="text-sm font-semibold text-sky-300 mt-0.5">
              Universitas Mercu Buana
            </p>

            <div className="mt-4 p-3.5 rounded-xl bg-[#060d1f] border border-blue-900/60">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Undergraduate Thesis
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
                Design of a Vehicle Exhaust Gas Emission Monitoring System Using
                the Mamdani Fuzzy Method Based on the Blynk Application.
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Academic Highlights
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-300">
                <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Bronze Award — Mercu Buana Innovation Week 2024 &amp; Presenter
                  at PASTEL 2023
                </span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Participant — Program Kreativitas Mahasiswa Karsa Cipta
                  (PKM-KC) 2022
                </span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Robotics Training Mentor — Electrical Engineering Dept. at SMK
                  Negeri 29 Jakarta
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card Organizational Experience */}
          <div className="flex items-center gap-2.5 text-sm font-mono font-bold uppercase tracking-wider text-emerald-400 pt-2">
            <Users className="w-4 h-4" />
            <span>Organizational Leadership</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="rounded-2xl bg-[#091229]/90 border border-blue-900/60 p-6 space-y-5 shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-orange-400 font-bold">
                  Vice Chairperson, Organizational Affairs
                </span>
                <span className="text-slate-400">2021 – 2022</span>
              </div>
              <div className="text-sm font-bold text-white mt-1">
                GMNI Komisariat Fakultas Teknik Univ. Mercu Buana
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Merencanakan &amp; mengoordinasikan program kerja organisasi
                serta pengembangan tata kelola kepengurusan.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-sky-400 font-bold">
                  External Division &amp; General Secretary
                </span>
                <span className="text-slate-400">2022 – 2023</span>
              </div>
              <div className="text-sm font-bold text-white mt-1">
                Himpunan Mahasiswa Elektro (HME) Univ. Mercu Buana
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Menjalin relasi HME se-Jabodetabek &amp; Banten, Sekretaris Umum
                Electro Extraordinary Festival (ExFest) 2023, serta panitia EEF
                2022.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}