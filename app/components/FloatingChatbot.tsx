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
  "Pengalaman kerja Billy?",
  "Sertifikasi & pendidikan?",
  "Proyek IoT & Web apa saja?",
  "Kontak & WhatsApp Billy?",
];

function getBotReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("pengalaman") || q.includes("kerja") || q.includes("experience")) {
    return "Billy adalah Electrical & Instrumentation Technician di PT Maju Selaras Instrumindo (Des 2023–sekarang) yang menangani HVAS, WQMS, kalibrasi pra-KAN, USEPA Method 5/17/26/29, serta commissioning di Indonesia & Malaysia. Sebelumnya ia juga Asisten Lab Teknik Elektro UMB (2021–2023) dan Asisten Teknisi HVAC di Bil-Q Teknik Cool (2018–2021).";
  }
  if (q.includes("sertifikasi") || q.includes("pendidikan") || q.includes("kuliah") || q.includes("bnsp")) {
    return "Billy lulusan S1 Teknik Elektro Universitas Mercu Buana (IPK 3,50/4,00) dan tersertifikasi BNSP Level 6 Industrial Automation (2024) serta Isokinetic Sampling Methods (2026).";
  }
  if (q.includes("proyek") || q.includes("project") || q.includes("iot") || q.includes("web")) {
    return "Beberapa proyek unggulannya: (1) Dimsio Web POS + AI Assistant (Laravel & MySQL, 2026), (2) IoT Vehicle Exhaust Emission Monitoring berbasis ESP32 & Fuzzy Mamdani (2024), (3) Ambient Particulate Monitoring System peraih Bronze Award 2024, dan (4) End-to-End WQMS & HVAS Dashboard.";
  }
  if (q.includes("kontak") || q.includes("wa") || q.includes("whatsapp") || q.includes("email") || q.includes("linkedin")) {
    return "Anda dapat menghubungi Billy via WhatsApp di +62 857-1161-6091, Email ke billyshultan00@email.com, atau terhubung melalui LinkedIn: linkedin.com/in/billyshultan.";
  }
  return "Halo! Saya asisten virtual CV Billy Shultan Al Hadiy. Anda bisa menanyakan pengalaman kerja, sertifikasi BNSP, proyek IoT & Laravel, atau kontak langsung Billy.";
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Halo! Saya AI Assistant untuk portofolio Billy Shultan Al Hadiy. Silakan pilih pertanyaan cepat di bawah atau ketik pertanyaan Anda.",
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
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            className="mb-4 w-[330px] sm:w-[370px] rounded-3xl bg-[#081126]/95 backdrop-blur-xl border border-blue-800/80 shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 bg-gradient-to-r from-blue-950 via-[#0d1b3e] to-orange-950/60 border-b border-blue-800/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <span>Billy CV Assistant</span>
                    <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400">
                    ● Interactive Resume Bot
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

            <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto">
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

            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-blue-900/60 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanya tentang Billy..."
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

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open CV AI Chatbot"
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