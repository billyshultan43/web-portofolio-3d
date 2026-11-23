"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Jalur garis cahaya horizontal (kelipatan 48px agar pas di garis grid)
const horizontalBeams = [
  { top: 48 * 3, color: "from-transparent via-sky-400 to-transparent", duration: 7, delay: 0 },
  { top: 48 * 8, color: "from-transparent via-orange-400 to-transparent", duration: 9, delay: 2.5 },
  { top: 48 * 13, color: "from-transparent via-cyan-300 to-transparent", duration: 8, delay: 5 },
  { top: 48 * 17, color: "from-transparent via-sky-500 to-transparent", duration: 10, delay: 1.5 },
];

// Jalur garis cahaya vertikal (kelipatan 48px agar pas di garis grid)
const verticalBeams = [
  { left: 48 * 4, color: "from-transparent via-sky-400 to-transparent", duration: 8, delay: 1 },
  { left: 48 * 10, color: "from-transparent via-orange-400 to-transparent", duration: 10, delay: 3.5 },
  { left: 48 * 18, color: "from-transparent via-cyan-300 to-transparent", duration: 7.5, delay: 0.5 },
  { left: 48 * 24, color: "from-transparent via-orange-500 to-transparent", duration: 9.5, delay: 4 },
];

// Partikel cahaya melayang (posisi tetap agar aman dari hydration error)
const floatingParticles = [
  { left: "8%", top: "20%", size: 3, color: "bg-sky-400", duration: 6, delay: 0 },
  { left: "18%", top: "75%", size: 4, color: "bg-orange-400", duration: 8, delay: 1 },
  { left: "28%", top: "40%", size: 2.5, color: "bg-cyan-300", duration: 7, delay: 2 },
  { left: "38%", top: "85%", size: 3.5, color: "bg-sky-400", duration: 9, delay: 0.5 },
  { left: "48%", top: "25%", size: 3, color: "bg-orange-400", duration: 6.5, delay: 3 },
  { left: "58%", top: "65%", size: 4, color: "bg-sky-300", duration: 8.5, delay: 1.5 },
  { left: "68%", top: "30%", size: 2.5, color: "bg-orange-300", duration: 7.5, delay: 2.5 },
  { left: "78%", top: "80%", size: 3.5, color: "bg-cyan-400", duration: 9.5, delay: 0.8 },
  { left: "88%", top: "45%", size: 3, color: "bg-sky-400", duration: 7, delay: 3.2 },
  { left: "93%", top: "15%", size: 4, color: "bg-orange-400", duration: 8, delay: 1.8 },
];

export default function InteractiveGrid() {
  const [cell, setCell] = useState<{ x: number; y: number } | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const gridSize = 48;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const snappedX = Math.floor(e.clientX / gridSize) * gridSize;
      const snappedY = Math.floor(e.clientY / gridSize) * gridSize;
      setCell({ x: snappedX, y: snappedY });
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none bg-[#060d1f] overflow-hidden">
      {/* 1. Orb Cahaya Besar Mengambang (Aurora Biru & Oranye) */}
      <motion.div
        animate={{
          x: ["-10%", "15%", "-5%", "-10%"],
          y: ["-5%", "12%", "-8%", "-5%"],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-sky-500/12 blur-[120px]"
      />
      <motion.div
        animate={{
          x: ["10%", "-15%", "8%", "10%"],
          y: ["10%", "-10%", "15%", "10%"],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-32 -right-32 w-[540px] h-[540px] rounded-full bg-orange-500/10 blur-[130px]"
      />

      {/* 2. Pola Garis Kotak-Kotak Blueprint */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(37, 99, 235, 0.16) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(37, 99, 235, 0.16) 1px, transparent 1px)
          `,
          backgroundSize: `${gridSize}px ${gridSize}px`,
        }}
      />

      {/* 3. Aliran Sinyal Cahaya Horizontal di Garis Grid */}
      {horizontalBeams.map((beam, idx) => (
        <motion.div
          key={`h-beam-${idx}`}
          initial={{ x: "-25vw", opacity: 0 }}
          animate={{ x: "120vw", opacity: [0, 0.9, 0.9, 0] }}
          transition={{
            duration: beam.duration,
            repeat: Infinity,
            ease: "linear",
            delay: beam.delay,
          }}
          style={{ top: beam.top }}
          className={`absolute left-0 h-[1.5px] w-44 bg-gradient-to-r ${beam.color}`}
        />
      ))}

      {/* 4. Aliran Sinyal Cahaya Vertikal di Garis Grid */}
      {verticalBeams.map((beam, idx) => (
        <motion.div
          key={`v-beam-${idx}`}
          initial={{ y: "-25vh", opacity: 0 }}
          animate={{ y: "120vh", opacity: [0, 0.85, 0.85, 0] }}
          transition={{
            duration: beam.duration,
            repeat: Infinity,
            ease: "linear",
            delay: beam.delay,
          }}
          style={{ left: beam.left }}
          className={`absolute top-0 w-[1.5px] h-44 bg-gradient-to-b ${beam.color}`}
        />
      ))}

      {/* 5. Partikel Mikro Melayang Naik */}
      {floatingParticles.map((p, idx) => (
        <motion.span
          key={`particle-${idx}`}
          animate={{
            y: [0, -65, 0],
            opacity: [0.15, 0.75, 0.15],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          className={`absolute rounded-full ${p.color} blur-[0.5px]`}
        />
      ))}

      {/* 6. Spotlight Cahaya Lembut Mengikuti Mouse */}
      {mousePos && (
        <div
          className="fixed pointer-events-none -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-sky-400/10 blur-3xl transition-transform duration-75"
          style={{
            left: mousePos.x,
            top: mousePos.y,
          }}
        />
      )}

      {/* 7. Kotak Grid yang Menyala saat Disentuh Kursor */}
      {cell && (
        <div
          className="fixed transition-all duration-75 bg-sky-400/15 border border-sky-400/35 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
          style={{
            width: gridSize,
            height: gridSize,
            left: cell.x,
            top: cell.y,
          }}
        />
      )}

      {/* 8. Vignette Gelap Halus di Pinggir Layar */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(3,7,18,0.78)_100%)]" />
    </div>
  );
}