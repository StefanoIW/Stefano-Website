"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import type { Locale } from "@/lib/site";

type ContactFormProps = {
  contactEmail: string;
  locale: Locale;
};

const labels = {
  id: {
    name: "Nama",
    email: "Email",
    message: "Pesan",
    namePlaceholder: "Nama Anda",
    emailPlaceholder: "email@anda.com",
    messagePlaceholder:
      "Ceritakan kebutuhan website Anda, jenis bisnis, atau target yang ingin dicapai.",
    submit: "Kirim Pesan",
    success: "Aplikasi email Anda sudah dibuka dengan pesan yang terisi otomatis.",
    subject: (name: string) => `Konsultasi website dari ${name}`,
  },
  en: {
    name: "Name",
    email: "Email",
    message: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@example.com",
    messagePlaceholder:
      "Tell me about your website needs, business type, or the result you want to achieve.",
    submit: "Send Message",
    success: "Your email app has been opened with the message pre-filled.",
    subject: (name: string) => `Website inquiry from ${name}`,
  },
};

export function ContactForm({ contactEmail, locale }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const copy = labels[locale];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const message = String(formData.get("message") || "");
    const subject = encodeURIComponent(copy.subject(name));
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setStatus("success");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-2 block text-sm text-white/65">{copy.name}</span>
        <input
          name="name"
          required
          aria-label={copy.name}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/25 focus:bg-white/8"
          placeholder={copy.namePlaceholder}
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm text-white/65">{copy.email}</span>
        <input
          name="email"
          type="email"
          required
          aria-label={copy.email}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/25 focus:bg-white/8"
          placeholder={copy.emailPlaceholder}
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm text-white/65">{copy.message}</span>
        <textarea
          name="message"
          required
          aria-label={copy.message}
          rows={5}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/25 focus:bg-white/8"
          placeholder={copy.messagePlaceholder}
        />
      </label>

      <motion.button
        whileHover={{ scale: 1.02, boxShadow: "0 0 28px rgba(118, 167, 255, 0.22)" }}
        whileTap={{ scale: 0.99 }}
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)] px-5 py-3 text-sm font-medium text-slate-950"
      >
        {copy.submit}
        <Send size={16} />
      </motion.button>

      {status === "success" ? <p className="text-sm text-white/55">{copy.success}</p> : null}
    </form>
  );
}
