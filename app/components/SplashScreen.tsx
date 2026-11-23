"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import DuoPhoto3D from "./DuoPhoto3D";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
  InstagramIcon,
} from "./SocialIcons";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(18px)", scale: 1.04 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] overflow-hidden cursor-pointer select-none"
        >
          {/* Dua Sorotan Cahaya Biru dari Atas */}
          <div className="pointer-events-none absolute -top-24 left-1/4 h-[520px] w-[260px] -rotate-25 bg-gradient-to-b from-sky-500/25 via-blue-600/10 to-transparent blur-3xl" />
          <div className="pointer-events-none absolute -top-24 right-1/4 h-[520px] w-[260px] rotate-25 bg-gradient-to-b from-sky-500/25 via-blue-600/10 to-transparent blur-3xl" />

          {/* 2 Foto Tim 3D Besar Tanpa Bingkai */}
          <motion.div
            initial={{ y: -25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="w-[340px] h-[270px] sm:w-[460px] sm:h-[330px]"
          >
            <DuoPhoto3D className="w-full h-full" scale={1.18} showFrame={false} />
          </motion.div>

          {/* Nama Tim Besar */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-1 text-4xl sm:text-6xl font-black tracking-wider text-white text-center uppercase"
          >
            H&amp;B TECHLABS
          </motion.h1>

          {/* Teks Website Ketik Otomatis */}
          <div className="mt-3 text-base sm:text-xl font-mono text-slate-300 h-7">
            <TypeAnimation
              sequence={["www.hblabsagency.com", 2500]}
              speed={45}
              cursor={true}
            />
          </div>

          {/* 4 Ikon Sosial Media */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-6 flex items-center gap-5 text-slate-300"
          >
            <GithubIcon className="w-6 h-6 hover:text-orange-400 transition" />
            <LinkedinIcon className="w-6 h-6 hover:text-orange-400 transition" />
            <WhatsappIcon className="w-6 h-6 hover:text-orange-400 transition" />
            <InstagramIcon className="w-6 h-6 hover:text-orange-400 transition" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}