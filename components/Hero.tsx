"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

/*
 * Les cinq noms de la pile viennent des étiquettes du projet Pacemate dans la
 * maquette : ce sont les outils annoncés par le site lui-même, pas une liste
 * inventée. Ils sont écrits en toutes lettres plutôt qu'en logos — on ne
 * redessine pas une marque qu'on n'a pas en fichier.
 */
const stack = ["Next.js", "Vercel", "Supabase", "TypeScript", "OpenAI"];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-36 text-center"
    >
      <motion.span
        initial={{ y: 10 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[10px] uppercase tracking-widest text-indigo-300"
      >
        {t("hero.available")}
      </motion.span>

      <motion.h1
        initial={{ y: 16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="mb-6 text-5xl font-medium leading-[0.9] tracking-tighter text-white md:text-7xl lg:text-8xl"
      >
        Product <br /> <span className="text-gradient">Building.</span>
      </motion.h1>

      <motion.p
        initial={{ y: 16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-3 text-lg font-normal text-white md:text-xl"
      >
        Sacha Fontaine — {t("hero.subtitle")}
      </motion.p>

      <motion.p
        initial={{ y: 16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mx-auto mb-10 max-w-xl text-lg font-light leading-relaxed text-neutral-400"
      >
        {t("hero.description1")}
      </motion.p>

      <motion.div
        initial={{ y: 16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-col items-center gap-4 sm:flex-row"
      >
        {/* Le bouton à bordure tournante, signature de la maquette. */}
        <a href="#contact" className="group relative inline-flex overflow-hidden rounded-full p-[1px]">
          <span className="animate-spin-slow absolute inset-[-1000%] bg-[conic-gradient(from_90deg_at_50%_50%,#050505_0%,#ffffff_50%,#050505_100%)]" />
          <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-[#050505] px-8 py-3 text-sm font-medium text-white backdrop-blur-3xl transition-colors group-hover:bg-[#0a0a0a]">
            {t("hero.contactMe")}
          </span>
        </a>

        <a
          href="#projects"
          className="glass-card rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5"
        >
          {t("hero.seeProjects")}
        </a>

        <a
          href="/sacha_fontaine_cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5"
        >
          {t("hero.downloadCV")}
        </a>
      </motion.div>

      <div className="mx-auto mt-24 w-full max-w-4xl">
        <div className="relative overflow-hidden border-y border-white/5 bg-neutral-900/10 py-10">
          <div className="absolute bottom-0 left-0 top-0 z-10 w-24 bg-gradient-to-r from-[#050505] to-transparent" />
          <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#050505] to-transparent" />

          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 px-8 md:gap-x-16">
            {stack.map((name) => (
              <span
                key={name}
                className="text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-white"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-4 text-center text-xs uppercase tracking-wide text-neutral-600">
          {t("hero.stack")}
        </p>
      </div>
    </section>
  );
}
