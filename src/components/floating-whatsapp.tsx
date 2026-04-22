"use client";

import { motion } from "framer-motion";
import { MessageCircleMore } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat WhatsApp"
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.4, ease: "easeInOut" }}
      whileHover={{ scale: 1.05, boxShadow: "0 0 36px rgba(118, 167, 255, 0.28)" }}
      whileTap={{ scale: 0.98 }}
      className="fixed bottom-5 right-5 z-[70] inline-flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/85 px-4 py-3 text-sm text-white shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)] text-slate-950">
        <MessageCircleMore size={18} />
      </span>
      <span className="hidden sm:block">
        <span className="block text-xs text-white/45">WhatsApp</span>
        <span className="font-medium text-white">082229617675</span>
      </span>
    </motion.a>
  );
}
