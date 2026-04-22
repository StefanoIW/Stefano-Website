"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Camera,
  Code2,
  Database,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Globe,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AnimatedSection } from "@/components/animated-section";
import { Navbar } from "@/components/navbar";
import {
  CONTACT_EMAIL,
  GITHUB_USERNAME,
  INSTAGRAM_URL,
  PROFILE_IMAGE_SRC,
  WHATSAPP_URL,
  navItems,
  serviceItems,
  skillGroups,
  techStack,
  timelineEntries,
  type Locale,
} from "@/lib/site";
import { getAllProjectDetails } from "@/lib/projects";
import type { PortfolioData } from "@/types/github";

type PortfolioPageProps = {
  data: PortfolioData;
};

const sectionIds = ["home", "about", "services", "stack", "projects", "experience", "contact"];

const skillIcons = {
  frontend: Code2,
  backend: Database,
  tools: Wrench,
};

const techIcons = [Code2, Layers3, Database, Sparkles];

const copy = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      services: "Layanan",
      projects: "Proyek",
      contact: "Kontak",
    },
    badge: "Tersedia untuk proyek website profesional",
    heroTitleLead: "Halo, saya",
    role: "Fullstack Developer",
    tagline:
      "Saya membantu bisnis dan personal brand tampil lebih profesional lewat website yang modern, cepat, dan terasa premium sejak first impression.",
    primaryCta: "Lihat Portofolio",
    secondaryCta: "Diskusi Proyek",
    stats: [
      { value: "8+", label: "Portofolio website nyata" },
      { value: "3.94", label: "IPK Cumlaude" },
      { value: "3.5 Tahun", label: "Waktu studi S1" },
    ],
    profileCards: [
      ["Fokus", "Company profile, landing page, marketplace, dan web app kustom."],
      ["Tech Stack", "Next.js, Laravel, TypeScript, PHP, MySQL, Tailwind CSS."],
      ["Value", "Desain rapi, alur jelas, performa cepat, dan siap digunakan bisnis."],
    ],
    aboutEyebrow: "Tentang Saya",
    aboutTitle: "Membangun website yang bukan hanya bagus dilihat, tapi juga meyakinkan calon klien.",
    aboutBody:
      "Website ini dibuat untuk menunjukkan bahwa saya sudah membangun berbagai portfolio untuk diri sendiri dan untuk kebutuhan bisnis. Saya juga membuka jasa pembuatan website untuk berbagai jenis kebutuhan, mulai dari company profile, landing page, marketplace, hingga sistem web kustom.",
    educationCardTitle: "Pendidikan",
    educationCardBody:
      "S1 Sistem Informasi di Universitas Katolik Soegijapranata Semarang, 2022-2026. Lulus dalam 3.5 tahun dengan IPK 3.94 dan predikat Cumlaude.",
    serviceEyebrow: "Layanan",
    serviceTitle: "Jasa pembuatan website yang fokus pada hasil, tampilan, dan kredibilitas bisnis.",
    serviceIntro:
      "Saya merancang website agar tidak sekadar hadir online, tetapi benar-benar membantu bisnis terlihat lebih kuat, lebih jelas, dan lebih siap dipercaya.",
    stackEyebrow: "Tech Stack",
    stackTitle: "Perpaduan teknologi modern untuk tampilan solid dan sistem yang stabil.",
    projectsEyebrow: "Portofolio",
    projectsTitle: "Gabungan proyek pilihan dari portfolio lama dan repository GitHub terbaru.",
    projectsIntro:
      "Bagian ini menampilkan karya unggulan yang pernah saya bangun, termasuk website company profile, AI project, sistem internal, marketplace, serta repo terbaru dari GitHub.",
    filterAll: "Semua",
    filterLive: "Ada Demo",
    featuredLabel: "Proyek unggulan",
    githubLabel: "Repo terbaru GitHub",
    caseStudyLabel: "Portfolio pilihan",
    actionsCode: "GitHub",
    actionsLive: "Live Preview",
    actionsDetail: "Lihat Detail",
    experienceEyebrow: "Perjalanan",
    experienceTitle: "Pengalaman kerja, studi, dan proyek yang membentuk arah karier saya.",
    contactEyebrow: "Kontak",
    contactTitle: "Siap membantu pembuatan website yang lebih menarik, profesional, dan efektif.",
    contactBody:
      "Jika Anda butuh website untuk bisnis, personal branding, atau sistem internal, saya terbuka untuk diskusi dan kolaborasi.",
    contactCards: {
      whatsapp: "Chat WhatsApp",
      email: "Kirim Email",
      instagram: "Instagram",
      github: "GitHub",
    },
    contactPanelTitle: "Kenapa klien nyaman bekerja sama dengan saya",
    contactHighlights: [
      {
        title: "Komunikasi jelas",
        body: "Saya membahas kebutuhan website dengan bahasa yang mudah dipahami dan fokus pada tujuan bisnis, bukan istilah teknis yang membingungkan.",
      },
      {
        title: "Desain lebih meyakinkan",
        body: "Tampilan diarahkan agar bisnis terlihat profesional, modern, dan lebih siap dipercaya sejak kunjungan pertama.",
      },
      {
        title: "Eksekusi cepat dan rapi",
        body: "Pengerjaan frontend dan backend saya fokuskan pada performa, struktur yang bersih, dan kemudahan pengembangan ke depan.",
      },
    ],
    contactPanelCta: "Mulai konsultasi via WhatsApp",
    footer:
      "Dibuat untuk menunjukkan karya, kualitas, dan jasa pembuatan website Stefano Indra Wibowo.",
    projectCount: "projek unggulan",
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
    },
    badge: "Available for professional website projects",
    heroTitleLead: "Hi, I'm",
    role: "Fullstack Developer",
    tagline:
      "I help businesses and personal brands look more professional through modern, fast, and premium-feeling websites that make a strong first impression.",
    primaryCta: "View Portfolio",
    secondaryCta: "Start a Project",
    stats: [
      { value: "8+", label: "Real website portfolios" },
      { value: "3.94", label: "Cum Laude GPA" },
      { value: "3.5 Years", label: "Bachelor completion time" },
    ],
    profileCards: [
      ["Focus", "Company profiles, landing pages, marketplaces, and custom web apps."],
      ["Tech Stack", "Next.js, Laravel, TypeScript, PHP, MySQL, Tailwind CSS."],
      ["Value", "Clean design, clear flow, fast performance, and business-ready delivery."],
    ],
    aboutEyebrow: "About",
    aboutTitle: "Building websites that look polished and make businesses feel trustworthy.",
    aboutBody:
      "This website is built to show that I have created multiple portfolios for myself and for real business needs. I also offer website development services for a wide range of use cases, from company profiles and landing pages to marketplaces and custom web systems.",
    educationCardTitle: "Education",
    educationCardBody:
      "Bachelor of Information Systems at Soegijapranata Catholic University Semarang, 2022-2026. Graduated in 3.5 years with a 3.94 GPA and Cum Laude distinction.",
    serviceEyebrow: "Services",
    serviceTitle: "Website development services focused on results, presentation, and business credibility.",
    serviceIntro:
      "I design websites not just to exist online, but to help a business look stronger, clearer, and more trustworthy from the first visit.",
    stackEyebrow: "Tech Stack",
    stackTitle: "A modern toolkit for polished interfaces and reliable systems.",
    projectsEyebrow: "Portfolio",
    projectsTitle: "A blend of selected legacy projects and the latest GitHub repositories.",
    projectsIntro:
      "This section highlights the work I have built across company profiles, AI projects, internal systems, marketplaces, and the most recent repositories from GitHub.",
    filterAll: "All",
    filterLive: "Has Demo",
    featuredLabel: "Featured project",
    githubLabel: "Latest GitHub repo",
    caseStudyLabel: "Selected portfolio",
    actionsCode: "GitHub",
    actionsLive: "Live Preview",
    actionsDetail: "View Details",
    experienceEyebrow: "Journey",
    experienceTitle: "Work, study, and project milestones that shaped my direction.",
    contactEyebrow: "Contact",
    contactTitle: "Ready to help build websites that feel more attractive, professional, and effective.",
    contactBody:
      "If you need a website for business, personal branding, or an internal system, I am open to discussion and collaboration.",
    contactCards: {
      whatsapp: "Chat on WhatsApp",
      email: "Send Email",
      instagram: "Instagram",
      github: "GitHub",
    },
    contactPanelTitle: "Why clients feel comfortable working with me",
    contactHighlights: [
      {
        title: "Clear communication",
        body: "I discuss website needs in simple terms and stay focused on business goals instead of overwhelming technical language.",
      },
      {
        title: "More convincing design",
        body: "The visual direction is crafted to make your business look professional, modern, and easier to trust from the first visit.",
      },
      {
        title: "Fast and clean execution",
        body: "I build the frontend and backend with performance, clarity, and future development in mind.",
      },
    ],
    contactPanelCta: "Start consultation on WhatsApp",
    footer:
      "Built to showcase Stefano Indra Wibowo's work, quality, and website development services.",
    projectCount: "featured projects",
  },
} as const;

export function PortfolioPage({ data }: PortfolioPageProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [locale, setLocale] = useState<Locale>("id");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.2,
  });
  const heroOffset = useTransform(scrollY, [0, 600], [0, 140]);
  const heroOpacity = useTransform(scrollY, [0, 360], [1, 0.32]);
  const t = copy[locale];
  const profileImageSrc = PROFILE_IMAGE_SRC;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        threshold: [0.12, 0.25, 0.4, 0.55],
        rootMargin: "-12% 0px -45% 0px",
      },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const localizedNavItems = navItems.map((item) => ({
    href: item.href,
    label: t.nav[item.key],
  }));

  const mergedProjects = useMemo(() => getAllProjectDetails(data), [data]);

  const filterOptions = useMemo(() => {
    const base = [
      { key: "all", label: t.filterAll },
      { key: "live", label: t.filterLive },
    ];

    const tags = new Set<string>();
    mergedProjects.forEach((project) => {
      project.tags.slice(0, 2).forEach((tag) => tags.add(tag));
    });

    return [...base, ...Array.from(tags).slice(0, 6).map((tag) => ({ key: tag, label: tag }))];
  }, [mergedProjects, t.filterAll, t.filterLive]);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "all") return mergedProjects;
    if (selectedFilter === "live") return mergedProjects.filter((project) => project.homepage);

    return mergedProjects.filter((project) => project.tags.includes(selectedFilter));
  }, [mergedProjects, selectedFilter]);

  const socialLinks = [
    {
      label: t.contactCards.whatsapp,
      href: WHATSAPP_URL,
      icon: Phone,
      value: "082229617675",
    },
    {
      label: t.contactCards.email,
      href: `mailto:${CONTACT_EMAIL}`,
      icon: Mail,
      value: CONTACT_EMAIL,
    },
    {
      label: t.contactCards.instagram,
      href: INSTAGRAM_URL,
      icon: Camera,
      value: "@stfnooo",
    },
    {
      label: t.contactCards.github,
      href: data.user.profileUrl,
      icon: GitBranch,
      value: `github.com/${data.user.login}`,
    },
  ];

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="relative overflow-hidden"
    >
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-gradient-to-r from-[var(--accent-start)] via-white to-[var(--accent-end)]"
      />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animated-orb absolute left-[-10%] top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(118,167,255,0.2),_transparent_70%)] blur-3xl" />
        <div className="animated-orb-delayed absolute right-[-8%] top-[18rem] h-96 w-96 rounded-full bg-[radial-gradient(circle,_rgba(139,125,255,0.16),_transparent_68%)] blur-3xl" />
        <div className="animated-grid absolute inset-x-0 top-[30rem] h-[32rem] bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.06),_transparent_55%)] blur-3xl" />
      </div>

      <Navbar
        activeSection={activeSection}
        items={localizedNavItems}
        locale={locale}
        onLocaleChange={setLocale}
        onNavigate={setActiveSection}
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-28 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <motion.section
          id="home"
          style={{ y: heroOffset, opacity: heroOpacity }}
          className="relative min-h-screen scroll-mt-32 pt-10"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-[0.28em] text-white/55 uppercase backdrop-blur-xl"
              >
                <Sparkles size={14} />
                {t.badge}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7, ease: "easeInOut" }}
                className="font-[family-name:var(--font-poppins)] text-5xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl"
              >
                {t.heroTitleLead} <span className="text-gradient">Stefano Indra Wibowo</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.7, ease: "easeInOut" }}
                className="mt-6 text-xl font-medium text-white/78 sm:text-2xl"
              >
                {t.role}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.7, ease: "easeInOut" }}
                className="mt-6 max-w-2xl text-base leading-8 text-white/58 sm:text-lg"
              >
                {t.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-10 flex flex-col gap-4 sm:flex-row"
              >
                <motion.a
                  whileHover={{ scale: 1.03, boxShadow: "0 0 38px rgba(118, 167, 255, 0.18)" }}
                  whileTap={{ scale: 0.98 }}
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)] px-6 py-3.5 text-sm font-medium text-slate-950"
                >
                  {t.primaryCta}
                  <ArrowRight size={16} />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3.5 text-sm font-medium text-white shadow-[0_20px_60px_rgba(15,23,42,0.24)] backdrop-blur-xl"
                >
                  {t.secondaryCta}
                  <Mail size={16} />
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.62, duration: 0.6 }}
                className="mt-12 grid max-w-2xl gap-4 sm:grid-cols-3"
              >
                {t.stats.map((stat) => (
                  <div key={stat.label} className="glass-panel rounded-3xl px-5 py-4">
                    <div className="text-2xl font-semibold text-white">{stat.value}</div>
                    <div className="mt-1 text-sm text-white/50">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.75, ease: "easeInOut" }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="accent-ring glass-panel rounded-[2rem] p-5">
                <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.95),rgba(15,23,42,0.72))] p-6">
                  <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,_rgba(118,167,255,0.18),_transparent_65%)]" />
                  <div className="relative flex items-center gap-4">
                    <motion.div whileHover={{ scale: 1.04 }} className="relative">
                      <Image
                        src={profileImageSrc}
                        alt="Stefano Indra Wibowo profile photo"
                        width={88}
                        height={88}
                        priority
                        className="rounded-3xl border border-white/12 object-cover"
                      />
                    </motion.div>
                    <div>
                      <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold text-white">
                        Stefano IW
                      </h2>
                      <p className="mt-1 text-sm text-white/55">{t.role}</p>
                      <div className="mt-3 inline-flex items-center gap-2 text-xs text-white/45">
                        <MapPin size={14} />
                        {data.user.location || "Semarang, Indonesia"}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    {t.profileCards.map(([label, value]) => (
                      <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs tracking-[0.24em] text-white/38 uppercase">{label}</p>
                        <p className="mt-2 text-sm leading-7 text-white/68">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <AnimatedSection id="about" className="scroll-mt-28">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm tracking-[0.28em] text-white/38 uppercase">{t.aboutEyebrow}</p>
            <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-3xl font-semibold text-white sm:text-4xl">
              {t.aboutTitle}
            </h2>
            <p className="mt-5 text-base leading-8 text-white/58">{t.aboutBody}</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              whileHover={{ y: -6, rotateX: 3, rotateY: -4 }}
              transition={{ duration: 0.35 }}
              className="accent-ring glass-panel overflow-hidden rounded-[2rem]"
            >
              <div className="relative aspect-[4/4.4] overflow-hidden">
                <Image
                  src={profileImageSrc}
                  alt="Stefano portrait"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent" />
              </div>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-3">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[group.icon];

                return (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ delay: index * 0.1, duration: 0.45 }}
                    whileHover={{ y: -8, boxShadow: "0 22px 70px rgba(10, 16, 30, 0.38)" }}
                    className="glass-panel rounded-[1.8rem] p-6"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 text-white">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-white">
                      {group.title}
                    </h3>
                    <div className="mt-5 space-y-3">
                      {group.items.map((item, itemIndex) => (
                        <div key={item} className="space-y-2">
                          <div className="flex items-center justify-between text-sm text-white/62">
                            <span>{item}</span>
                            <span>{92 - itemIndex * 6}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/6">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${92 - itemIndex * 6}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.2 + itemIndex * 0.08, duration: 0.6 }}
                              className="h-full rounded-full bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 glass-panel rounded-[2rem] p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/8 text-white">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-white">
                  {t.educationCardTitle}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">
                  {t.educationCardBody}
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="services" className="scroll-mt-28">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm tracking-[0.28em] text-white/38 uppercase">{t.serviceEyebrow}</p>
            <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-3xl font-semibold text-white sm:text-4xl">
              {t.serviceTitle}
            </h2>
            <p className="mt-5 text-base leading-8 text-white/58">{t.serviceIntro}</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {serviceItems.map((service, index) => (
              <motion.div
                key={service.title.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -10, boxShadow: "0 26px 80px rgba(9, 15, 30, 0.42)" }}
                className="accent-ring glass-panel rounded-[1.8rem] p-6"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 text-white">
                  <Globe size={20} />
                </div>
                <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold text-white">
                  {service.title[locale]}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/58">{service.description[locale]}</p>
                <div className="mt-5 space-y-3">
                  {service.bullets.map((bullet) => (
                    <div
                      key={bullet.id}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/65"
                    >
                      {bullet[locale]}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection id="stack" className="scroll-mt-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm tracking-[0.28em] text-white/38 uppercase">{t.stackEyebrow}</p>
            <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-3xl font-semibold text-white sm:text-4xl">
              {t.stackTitle}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {techStack.map((item, index) => {
              const Icon = techIcons[index % techIcons.length];

              return (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ delay: index * 0.05, duration: 0.35 }}
                  whileHover={{
                    y: -8,
                    scale: 1.01,
                    boxShadow: "0 26px 80px rgba(9, 15, 30, 0.42)",
                  }}
                  className="group accent-ring glass-panel rounded-[1.6rem] p-5"
                  title={item}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 text-white transition-transform duration-300 group-hover:scale-110">
                      <Icon size={20} />
                    </div>
                    <span className="text-xs tracking-[0.24em] text-white/30 uppercase">Stack</span>
                  </div>
                  <h3 className="mt-8 font-[family-name:var(--font-poppins)] text-lg font-semibold text-white">
                    {item}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </AnimatedSection>

        <AnimatedSection id="projects" className="scroll-mt-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm tracking-[0.28em] text-white/38 uppercase">{t.projectsEyebrow}</p>
              <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-3xl font-semibold text-white sm:text-4xl">
                {t.projectsTitle}
              </h2>
              <p className="mt-5 text-base leading-8 text-white/58">{t.projectsIntro}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterOptions.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setSelectedFilter(filter.key)}
                  className={[
                    "rounded-full border px-4 py-2 text-sm",
                    selectedFilter === filter.key
                      ? "border-white/20 bg-white/12 text-white"
                      : "border-white/10 bg-white/5 text-white/55 hover:border-white/16 hover:text-white",
                  ].join(" ")}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 text-sm text-white/40">
            <Star size={15} />
            <span>
              {mergedProjects.length} {t.projectCount}
            </span>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -10, rotateX: 3, rotateY: -3 }}
                className="group accent-ring glass-panel overflow-hidden rounded-[2rem]"
              >
                <div className="relative overflow-hidden border-b border-white/8 p-6">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(118,167,255,0.12),_transparent_42%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between gap-5">
                    <div>
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/45">
                          <FolderGit2 size={14} />
                          {project.source === "github" ? t.githubLabel : t.caseStudyLabel}
                        </span>
                        {project.featured ? (
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/45">
                            {t.featuredLabel}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold text-white">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-sm text-white/45">{project.category[locale]}</p>
                      <p className="mt-4 max-w-xl text-sm leading-7 text-white/58">
                        {project.description[locale]}
                      </p>
                    </div>
                    <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/7 text-white/70 sm:flex">
                      <Code2 size={24} />
                    </div>
                  </div>
                </div>

                <div className="space-y-6 p-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.length > 0 ? (
                      project.tags.map((tag) => (
                        <span
                          key={`${project.id}-${tag}`}
                          className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/62"
                        >
                          {tag}
                        </span>
                      ))
                    ) : (
                      <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/62">
                        Project
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-5 text-sm text-white/45">
                    {project.source === "github" ? (
                      <span className="inline-flex items-center gap-2">
                        <Star size={16} />
                        {project.stars}
                      </span>
                    ) : null}
                    <span>
                      {new Date(project.updatedAt).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-white hover:scale-[1.03]"
                    >
                      {t.actionsDetail}
                      <ArrowRight size={16} />
                    </Link>

                    {project.url ? (
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-white"
                      >
                        {t.actionsCode}
                        <GitBranch size={16} />
                      </motion.a>
                    ) : null}

                    {project.homepage ? (
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        href={project.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)] px-4 py-2 text-sm font-medium text-slate-950"
                      >
                        {t.actionsLive}
                        <ExternalLink size={16} />
                      </motion.a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection id="experience" className="scroll-mt-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm tracking-[0.28em] text-white/38 uppercase">{t.experienceEyebrow}</p>
            <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-3xl font-semibold text-white sm:text-4xl">
              {t.experienceTitle}
            </h2>
          </div>

          <div className="relative ml-3 border-l border-white/10 pl-8 md:ml-6">
            {timelineEntries.map((item, index) => {
              const Icon =
                item.title.id.includes("S1") || item.title.en.includes("Bachelor")
                  ? GraduationCap
                  : BriefcaseBusiness;

              return (
                <motion.div
                  key={`${item.year}-${item.title.id}`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.12, duration: 0.45 }}
                  className="relative pb-10 last:pb-0"
                >
                  <div className="absolute -left-[3.2rem] top-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950 text-white">
                    <Icon size={18} />
                  </div>
                  <div className="glass-panel rounded-[1.8rem] p-6">
                    <p className="text-xs tracking-[0.24em] text-white/35 uppercase">{item.year}</p>
                    <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-2xl font-semibold text-white">
                      {item.title[locale]}
                    </h3>
                    <p className="mt-1 text-sm text-white/52">{item.place[locale]}</p>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/58">
                      {item.description[locale]}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatedSection>

        <AnimatedSection id="contact" className="scroll-mt-28">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass-panel rounded-[2rem] p-7">
              <p className="text-sm tracking-[0.28em] text-white/38 uppercase">{t.contactEyebrow}</p>
              <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-3xl font-semibold text-white sm:text-4xl">
                {t.contactTitle}
              </h2>
              <p className="mt-5 text-base leading-8 text-white/58">{t.contactBody}</p>

              <div className="mt-8 space-y-3">
                {socialLinks.map(({ label, href, icon: Icon, value }) => (
                  <motion.a
                    key={label}
                    whileHover={{ x: 4 }}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70 hover:bg-white/8 hover:text-white"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon size={18} />
                      <span>
                        <span className="block text-white">{label}</span>
                        <span className="text-xs text-white/45">{value}</span>
                      </span>
                    </span>
                    <ArrowRight size={16} />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-7">
              <h3 className="mb-5 font-[family-name:var(--font-poppins)] text-2xl font-semibold text-white">
                {t.contactPanelTitle}
              </h3>
              <div className="space-y-4">
                {t.contactHighlights.map((item) => (
                  <div key={item.title} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                    <p className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-white/58">{item.body}</p>
                  </div>
                ))}
              </div>
              <motion.a
                whileHover={{ scale: 1.02, boxShadow: "0 0 28px rgba(118, 167, 255, 0.22)" }}
                whileTap={{ scale: 0.99 }}
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)] px-5 py-3 text-sm font-medium text-slate-950"
              >
                {t.contactPanelCta}
                <ArrowRight size={16} />
              </motion.a>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <footer className="border-t border-white/8 px-4 py-8 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-white/42 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>© {new Date().getFullYear()} Stefano Indra Wibowo. {t.footer}</p>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white/70"
          >
            github.com/{data.user.login}
          </a>
        </motion.div>
      </footer>
    </motion.main>
  );
}
