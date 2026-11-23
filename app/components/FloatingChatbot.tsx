"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const quickPrompts = [
  "Siapa tim di balik website ini?",
  "Layanan apa saja yang tersedia?",
  "Tech stack yang dipakai?",
  "Cara order / konsultasi proyek?",
];

function getBotReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("siapa") || q.includes("tim") || q.includes("anggota")) {
    return "Kami adalah tim engineering beranggotakan 2 orang: DEV 01 fokus pada Frontend, 3D Web & UI/UX, sedangkan DEV 02 fokus pada Backend, Database & Cloud System.";
  }
  if (q.includes("layanan") || q.includes("jasa") || q.includes("buat")) {
    return "Kami melayani pembuatan Website Company Profile, Portofolio Interaktif, Sistem Manajemen / Portal Web Fullstack, Dashboard IoT, hingga Aplikasi Kasir (POS).";
  }
  if (q.includes("tech") || q.includes("stack") || q.includes("bahasa")) {
    return "Tech stack utama kami meliputi React, Next.js, TypeScript, Tailwind CSS, Three.js, Node.js, Laravel, dan Supabase.";
  }
  if (q.includes("order") || q.includes("harga") || q.includes("kontak") || q.includes("konsultasi")) {
    return "Anda bisa langsung mengisi form 'Get In Touch' di bagian Contact atau klik tombol WhatsApp di halaman ini untuk diskusi gratis mengenai proyek Anda!";
  }
  return "Terima kasih atas pertanyaannya! Untuk diskusi teknis lebih detail dengan tim 2 orang kami, silakan kirim pesan lewat form Contact atau klik ikon WhatsApp di bawah ya.";
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Halo! Saya AI Assistant dari Duo Creative Lab. Ada yang ingin ditanyakan tentang tim atau layanan kami?",
    },
  ]);

  const sendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend.trim(),
    };

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: "bot",
      text: getBotReply(textToSend),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Jendela Chat AI */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            className="mb-4 w-[330px] sm:w-[370px] rounded-3xl bg-[#081126]/95 backdrop-blur-xl border border-blue-800/80 shadow-2xl overflow-hidden"
          >
            {/* Header Chatbot */}
            <div className="px-5 py-4 bg-gradient-to-r from-blue-950 via-[#0d1b3e] to-orange-950/60 border-b border-blue-800/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <span>Duo AI Assistant</span>
                    <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400">
                    ● Online Ready
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-900/80 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Area Percakapan */}
            <div className="p-4 h-64 overflow-y-auto space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-orange-500 text-slate-950 font-semibold rounded-br-sm"
                        : "bg-[#0e1b3b] border border-blue-800/60 text-slate-200 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Pertanyaan Cepat */}
            <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-slate-900 border border-blue-800/70 hover:border-orange-400 text-[10px] text-slate-300 hover:text-white transition cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Pesan */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-blue-900/60 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanya sesuatu..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#050b1a] border border-blue-900/70 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 flex items-center justify-center transition cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tombol Bulat Melayang */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open AI Chatbot"
        className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-500 via-blue-600 to-orange-500 p-0.5 shadow-[0_0_25px_rgba(56,189,248,0.45)] cursor-pointer ml-auto flex items-center justify-center"
      >
        <div className="w-full h-full rounded-full bg-[#060d1f] flex items-center justify-center text-white">
          {isOpen ? (
            <X className="w-6 h-6 text-orange-400" />
          ) : (
            <Bot className="w-6 h-6 text-sky-400" />
          )}
        </div>
      </motion.button>
    </div>
  );
}