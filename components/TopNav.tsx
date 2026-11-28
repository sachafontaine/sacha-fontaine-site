"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const links = [
  { href: "#experience", key: "nav.experiences" },
  { href: "#projects", key: "nav.projects" },
  { href: "#hobbies", key: "nav.hobbies" },
];

export default function TopNav() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <motion.nav
      initial={{ y: -12 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
    >
      <div className="glass-card flex items-center justify-between gap-6 rounded-full px-6 py-3 shadow-2xl shadow-black/50">
        <a
          href="#top"
          className="text-sm font-medium tracking-tight text-white transition-colors hover:text-white/80"
        >
          SF.
        </a>

        <div className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs transition-colors hover:text-white"
            >
              {t(link.key)}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
          className="text-xs font-medium tracking-wide text-neutral-500 transition-colors hover:text-white"
          aria-label={language === "fr" ? "Switch to English" : "Passer en français"}
        >
          {language === "fr" ? "EN" : "FR"}
        </button>

        <a
          href="#contact"
          className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-black transition-colors hover:bg-neutral-200"
        >
          {t("nav.contact")}
        </a>
      </div>
    </motion.nav>
  );
}
