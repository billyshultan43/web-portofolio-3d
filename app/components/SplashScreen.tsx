"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import SoloPhoto3D from "./SoloPhoto3D";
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
    }, 4000);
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

          {/* Foto Solo 3D Besar Tanpa Bingkai */}
          <motion.div
            initial={{ y: -25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="w-[290px] h-[290px] sm:w-[340px] sm:h-[340px]"
          >
            <SoloPhoto3D className="w-full h-full" scale={1.12} showFrame={false} />
          </motion.div>

          {/* Nama Lengkap */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-1 px-4 text-3xl sm:text-5xl font-black tracking-wider text-white text-center uppercase"
          >
            BILLY SHULTAN AL HADIY
          </motion.h1>

          {/* Subjudul / URL Ketik Otomatis */}
          <div className="mt-3 text-sm sm:text-lg font-mono text-sky-300 h-7">
            <TypeAnimation
              sequence={["Electrical, Instrumentation & IoT Engineer", 2500]}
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