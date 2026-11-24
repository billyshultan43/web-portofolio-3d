"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  MessageSquare,
  Pin,
  CheckCircle2,
  Mail,
  Sparkles,
  ExternalLink,
  MapPin,
  Phone,
} from "lucide-react";
import { LinkedinIcon, WhatsappIcon, GithubIcon } from "./SocialIcons";

interface CommentItem {
  id: string;
  name: string;
  message: string;
  time: string;
  pinned?: boolean;
  avatarBg: string;
}

const initialComments: CommentItem[] = [
  {
    id: "pin-1",
    name: "Billy Shultan Al Hadiy",
    message:
      "Halo! Selamat datang di portofolio pribadi saya. Silakan tinggalkan pesan, masukan, atau diskusi terkait peluang kerja maupun proyek IoT, instrumentasi, dan web development!",
    time: "Pinned",
    pinned: true,
    avatarBg: "from-orange-500 to-amber-600",
  },
  {
    id: "c-2",
    name: "Rekan Teknik Elektro UMB",
    message:
      "Mantap Bil! Portofolio dari proyek emisi Fuzzy Mamdani sampai instrumentasi USEPA-nya lengkap banget.",
    time: "Baru-baru ini",
    avatarBg: "from-sky-500 to-blue-600",
  },
];

const avatarColors = [
  "from-sky-500 to-blue-600",
  "from-orange-500 to-red-500",
  "from-emerald-500 to-teal-600",
  "from-violet-500 to-indigo-600",
];

export default function ContactAndCommentsSection() {
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSent, setContactSent] = useState(false);

  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("billy_portfolio_comments");
    if (saved) {
      try {
        setComments(JSON.parse(saved));
      } catch {
        setComments(initialComments);
      }
    }
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) return;
    setContactSent(true);
    setTimeout(() => {
      setContactName("");
      setContactEmail("");
      setContactMessage("");
      setContactSent(false);
    }, 4000);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const randomBg =
      avatarColors[Math.floor(Math.random() * avatarColors.length)];

    const newComment: CommentItem = {
      id: Date.now().toString(),
      name: commentName.trim(),
      message: commentText.trim(),
      time: "Baru saja",
      avatarBg: randomBg,
    };

    const pinnedList = comments.filter((c) => c.pinned);
    const regularList = comments.filter((c) => !c.pinned);
    const updated = [...pinnedList, newComment, ...regularList];

    setComments(updated);
    localStorage.setItem("billy_portfolio_comments", JSON.stringify(updated));
    setCommentName("");
    setCommentText("");
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      handle: "in/billyshultan",
      href: "https://www.linkedin.com/in/billyshultan",
      Icon: LinkedinIcon,
      style: "hover:border-sky-400/70 hover:bg-sky-500/10 text-sky-400",
    },
    {
      name: "WhatsApp",
      handle: "+62 857-1161-6091",
      href: "https://wa.me/6285711616091",
      Icon: WhatsappIcon,
      style: "hover:border-emerald-400/70 hover:bg-emerald-500/10 text-emerald-400",
    },
    {
      name: "Email Direct",
      handle: "billyshultan00@email.com",
      href: "mailto:billyshultan00@email.com",
      Icon: Mail,
      style: "hover:border-orange-400/70 hover:bg-orange-500/10 text-orange-400",
    },
    {
      name: "GitHub",
      handle: "Explore Code",
      href: "https://github.com",
      Icon: GithubIcon,
      style: "hover:border-slate-400/70 hover:bg-slate-500/10 text-slate-200",
    },
  ];

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-mono text-orange-400 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>OPEN FOR OPPORTUNITIES &amp; COLLABORATION</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
          CONTACT <span className="text-orange-500">&amp; CONNECT</span>
        </h2>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-sky-400" />
            Jakarta Barat, DKI Jakarta
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="w-4 h-4 text-emerald-400" />
            +62 857-1161-6091
          </span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* KOLOM KIRI: Form Kontak + Direct Links */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="rounded-3xl bg-[#091229]/90 border border-blue-900/60 p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  Get In Touch
                </h3>
                <p className="text-xs text-slate-400">
                  Kirim pesan langsung ke Billy Shultan
                </p>
              </div>
            </div>

            {contactSent ? (
              <div className="mt-6 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="font-bold text-white text-sm">
                  Pesan Berhasil Terkirim!
                </div>
                <p className="text-xs text-slate-300">
                  Terima kasih telah menghubungi saya. Saya akan segera membalas
                  pesan Anda.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Nama Anda / Perusahaan"
                    className="w-full px-4 py-3 rounded-xl bg-[#060d1f] border border-blue-900/70 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#060d1f] border border-blue-900/70 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Message / Opportunity
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tuliskan pesan, tawaran kerja, atau diskusi proyek..."
                    className="w-full px-4 py-3 rounded-xl bg-[#060d1f] border border-blue-900/70 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:opacity-95 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Channels */}
          <div className="rounded-3xl bg-[#091229]/90 border border-blue-900/60 p-6">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
              Direct Channels
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {socialLinks.map((soc) => {
                const IconComp = soc.Icon;
                return (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3.5 rounded-xl bg-[#060d1f] border border-blue-900/60 flex items-center justify-between transition-all ${soc.style}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <IconComp className="w-5 h-5 shrink-0" />
                      <div className="truncate">
                        <div className="text-xs font-bold text-white">
                          {soc.name}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {soc.handle}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* KOLOM KANAN: Comments Wall */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 rounded-3xl bg-[#091229]/90 border border-blue-900/60 p-6 sm:p-8 shadow-xl"
        >
          <div className="flex items-center justify-between pb-5 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  Visitor Guestbook{" "}
                  <span className="text-sky-400">({comments.length})</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Tinggalkan jejak atau masukan di halaman ini
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleCommentSubmit} className="mt-5 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                placeholder="Nama Anda"
                className="sm:col-span-1 px-4 py-2.5 rounded-xl bg-[#060d1f] border border-blue-900/70 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 transition"
              />
              <input
                type="text"
                required
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Tulis komentar Anda di sini..."
                className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-[#060d1f] border border-blue-900/70 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 transition"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post Comment</span>
              </button>
            </div>
          </form>

          <div className="mt-6 space-y-3.5 max-h-[420px] overflow-y-auto pr-1">
            {comments.map((item) => {
              const initial = item.name.charAt(0).toUpperCase();
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition ${
                    item.pinned
                      ? "bg-orange-500/10 border-orange-500/40"
                      : "bg-[#060d1f]/90 border-blue-900/50"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.avatarBg} flex items-center justify-center font-black text-white text-sm shrink-0 shadow`}
                    >
                      {initial}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white">
                            {item.name}
                          </span>
                          {item.pinned && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30">
                              <Pin className="w-2.5 h-2.5" />
                              Pinned
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          {item.time}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {item.message}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}