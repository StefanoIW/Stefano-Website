"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BriefcaseBusiness,
  ExternalLink,
  GitBranch,
  Globe,
  Languages,
  MessageCircleMore,
} from "lucide-react";
import { useState } from "react";
import type { ProjectDetail } from "@/lib/projects";
import { WHATSAPP_URL, type Locale } from "@/lib/site";

type ProjectDetailPageProps = {
  project: ProjectDetail;
};

const copy = {
  id: {
    back: "Kembali ke Beranda",
    overview: "Gambaran Proyek",
    challenge: "Tantangan",
    solution: "Pendekatan & Solusi",
    impact: "Impact",
    tech: "Teknologi",
    live: "Live Preview",
    code: "GitHub",
    ctaTitle: "Ingin website dengan kualitas presentasi seperti ini?",
    ctaBody:
      "Saya terbuka untuk project company profile, landing page, marketplace, dan web app kustom yang perlu terlihat lebih profesional dan meyakinkan.",
    ctaAction: "Chat WhatsApp",
  },
  en: {
    back: "Back to Home",
    overview: "Project Overview",
    challenge: "Challenge",
    solution: "Approach & Solution",
    impact: "Impact",
    tech: "Technology",
    live: "Live Preview",
    code: "GitHub",
    ctaTitle: "Want a website presented with this level of quality?",
    ctaBody:
      "I am open to company profile, landing page, marketplace, and custom web app projects that need to look more professional and convincing.",
    ctaAction: "Chat on WhatsApp",
  },
} as const;

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const [locale, setLocale] = useState<Locale>("id");
  const t = copy[locale];

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft size={16} />
            {t.back}
          </Link>

          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/6 p-1">
            <Languages size={15} className="ml-2 text-white/55" />
            {(["id", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLocale(lang)}
                className={[
                  "rounded-full px-3 py-1.5 text-xs font-medium uppercase",
                  locale === lang ? "bg-white text-slate-950" : "text-white/60 hover:text-white",
                ].join(" ")}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="glass-panel rounded-[2rem] p-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/45">
            <BriefcaseBusiness size={14} />
            {project.category[locale]}
          </div>

          <h1 className="mt-6 font-[family-name:var(--font-poppins)] text-4xl font-semibold text-white sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/58">
            {project.description[locale]}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/62"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.homepage ? (
              <a
                href={project.homepage}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)] px-5 py-3 text-sm font-medium text-slate-950"
              >
                {t.live}
                <ExternalLink size={16} />
              </a>
            ) : null}

            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-5 py-3 text-sm text-white"
              >
                {t.code}
                <GitBranch size={16} />
              </a>
            ) : null}
          </div>
        </motion.section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {[
            { title: t.overview, body: project.overview[locale], icon: Globe },
            { title: t.challenge, body: project.challenge[locale], icon: BriefcaseBusiness },
            { title: t.solution, body: project.solution[locale], icon: GitBranch },
            { title: t.impact, body: project.impact[locale], icon: MessageCircleMore },
          ].map(({ title, body, icon: Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * index, duration: 0.45 }}
              className="glass-panel rounded-[1.8rem] p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 text-white">
                <Icon size={18} />
              </div>
              <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold text-white">
                {title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/58">{body}</p>
            </motion.article>
          ))}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="glass-panel mt-8 rounded-[2rem] p-8"
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-semibold text-white">
            {t.ctaTitle}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/58">{t.ctaBody}</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)] px-5 py-3 text-sm font-medium text-slate-950"
          >
            {t.ctaAction}
            <MessageCircleMore size={16} />
          </a>
        </motion.section>
      </div>
    </main>
  );
}
