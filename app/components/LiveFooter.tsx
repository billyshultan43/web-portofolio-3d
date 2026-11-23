"use client";

import React, { useEffect, useState } from "react";
import { Clock, Users, ArrowUp, Sparkles } from "lucide-react";

export default function LiveFooter() {
  const [timeStr, setTimeStr] = useState("");
  const [greeting, setGreeting] = useState("Welcome");
  const [year, setYear] = useState(2026);
  const [visitors, setVisitors] = useState(1248);

  useEffect(() => {
    const storedCount = localStorage.getItem("duo_visitor_count");
    const nextCount = storedCount ? parseInt(storedCount, 10) + 1 : 1249;
    localStorage.setItem("duo_visitor_count", nextCount.toString());
    setVisitors(nextCount);

    const updateClock = () => {
      const now = new Date();
      const hour = now.getHours();

      setYear(now.getFullYear());

      if (hour >= 5 && hour < 12) setGreeting("Good Morning");
      else if (hour >= 12 && hour < 17) setGreeting("Good Afternoon");
      else if (hour >= 17 && hour < 21) setGreeting("Good Evening");
      else setGreeting("Good Night");

      setTimeStr(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-blue-900/50 bg-[#040916]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Identitas Tim */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100/95 border border-sky-400/50 shadow-[0_0_12px_rgba(56,189,248,0.2)] overflow-hidden flex items-center justify-center shrink-0">
            <img
              src="/logo.png"
              alt="H&B TechLabs Logo"
              className="w-8 h-full object-contain scale-150"
            />
          </div>
          <div>
            <div className="text-sm font-extrabold text-white">
              H&amp;B TECHLABS
            </div>
            <div className="text-xs text-slate-400">
              © {year} Built by 2-Person Engineering Team.
            </div>
          </div>
        </div>

        {/* Status Real-Time: Visitor, Sapaan Waktu & Jam Berdetik */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
          <div className="px-3.5 py-2 rounded-xl bg-[#091229] border border-blue-900/60 flex items-center gap-2 text-slate-300">
            <Users className="w-3.5 h-3.5 text-sky-400" />
            <span>Visitors:</span>
            <span className="font-bold text-white">
              {visitors.toLocaleString("id-ID")}
            </span>
          </div>

          <div className="px-3.5 py-2 rounded-xl bg-[#091229] border border-blue-900/60 flex items-center gap-2 text-orange-300">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>{greeting}</span>
          </div>

          <div className="px-3.5 py-2 rounded-xl bg-[#091229] border border-blue-900/60 flex items-center gap-2 text-emerald-300">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span>{timeStr || "--:--:--"} WIB</span>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 flex items-center justify-center transition cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </footer>
  );
}