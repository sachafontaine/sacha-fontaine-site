"use client";

import { Code2, Link2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

/*
 * L'adresse affichée est celle que portait déjà la section contact de
 * l'application. Le dépôt en compte trois autres (contact@sachafontaine.fr,
 * sachafontaine.pro@gmail.com, contact@sacha-fontaine.com) : à démêler.
 */
const EMAIL = "hello@sachafontaine.fr";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <footer
      id="contact"
      className="relative mt-auto w-full overflow-hidden border-t border-white/5 bg-black pb-12 pt-32"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-full max-w-lg -translate-x-1/2 bg-indigo-500/10 blur-[100px]" />

      <div className="relative z-10 mx-auto flex flex-col items-center justify-center px-6 text-center">
        <h2 className="mb-6 text-4xl font-medium tracking-tighter text-white md:text-5xl lg:text-6xl">
          {t("contact.title")}
        </h2>

        <p className="mx-auto mb-10 max-w-md text-lg font-light text-neutral-400">
          {t("contact.description")}
        </p>

        <a
          href={`mailto:${EMAIL}`}
          className="group relative inline-flex overflow-hidden rounded-full p-[1px]"
        >
          <span className="animate-spin-slow absolute inset-[-1000%] bg-[conic-gradient(from_90deg_at_50%_50%,#050505_0%,#ffffff_50%,#050505_100%)]" />
          <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-[#050505] px-10 py-4 text-base font-medium text-white backdrop-blur-3xl transition-colors group-hover:bg-[#0a0a0a]">
            {EMAIL}
          </span>
        </a>

        <div className="mt-20 flex w-full max-w-4xl flex-col items-center justify-between border-t border-white/5 pt-8 md:flex-row">
          <span className="mb-4 text-xs text-neutral-600 md:mb-0">
            © {new Date().getFullYear()} Sacha Fontaine
          </span>

          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/sacha-fontaine/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-neutral-500 transition-colors hover:text-white"
            >
              <Link2 size={16} strokeWidth={1.5} />
              LinkedIn
            </a>
            <a
              href="https://github.com/sachafontaine"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-neutral-500 transition-colors hover:text-white"
            >
              <Code2 size={16} strokeWidth={1.5} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
