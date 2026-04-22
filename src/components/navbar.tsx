"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/site";

type NavbarProps = {
  activeSection: string;
  items: Array<{ label: string; href: string }>;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onNavigate?: (section: string) => void;
};

export function Navbar({
  activeSection,
  items,
  locale,
  onLocaleChange,
  onNavigate,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const localeToggle = (
    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/6 p-1">
      <Languages size={15} className="ml-2 text-white/55" />
      {(["id", "en"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => onLocaleChange(lang)}
          className={[
            "rounded-full px-3 py-1.5 text-xs font-medium uppercase",
            locale === lang ? "bg-white text-slate-950" : "text-white/60 hover:text-white",
          ].join(" ")}
        >
          {lang}
        </button>
      ))}
    </div>
  );

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div
        className={[
          "mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-3 sm:px-6",
          scrolled ? "glass-panel border-white/12" : "border-white/8 bg-white/5 backdrop-blur-xl",
        ].join(" ")}
      >
        <a
          href="#home"
          aria-label="Go to homepage"
          className="flex items-center gap-3 text-sm font-medium tracking-[0.24em] text-white/90 uppercase"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
            SI
          </span>
          <span className="hidden sm:inline">Stefano</span>
        </a>

        <div className="hidden items-center gap-3 md:flex">
          <nav className="flex items-center gap-2">
            {items.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => onNavigate?.(item.href.slice(1))}
                  className="group relative rounded-full px-4 py-2 text-sm text-white/70 hover:text-white"
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  ) : null}
                  <span
                    className={[
                      "absolute bottom-1 left-4 h-px bg-gradient-to-r from-[var(--accent-start)] to-[var(--accent-end)] transition-all duration-300",
                      isActive
                        ? "w-[calc(100%-2rem)] opacity-100"
                        : "w-0 opacity-0 group-hover:w-[calc(100%-2rem)]",
                    ].join(" ")}
                  />
                </a>
              );
            })}
          </nav>
          {localeToggle}
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="mx-auto mt-3 max-w-6xl rounded-3xl border border-white/10 bg-slate-950/85 p-3 backdrop-blur-2xl md:hidden"
          >
            <div className="mb-3 flex justify-end">{localeToggle}</div>
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  onNavigate?.(item.href.slice(1));
                  setOpen(false);
                }}
                className={[
                  "block rounded-2xl px-4 py-3 text-sm",
                  activeSection === item.href.slice(1)
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white",
                ].join(" ")}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
