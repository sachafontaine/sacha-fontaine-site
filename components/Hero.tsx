"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

/*
 * Tout le mouvement du hero est en CSS, pas en JavaScript.
 *
 * Les gestes sont déclarés dans `prefers-reduced-motion: no-preference`
 * (globals.css), donc l'état par défaut — celui que le serveur rend — est
 * déjà l'état final : photo, titre et texte en place. Rien à rattraper si le
 * JavaScript tarde, et rien ne bouge si la personne demande moins de
 * mouvement.
 */
export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-32 text-center"
    >
      <span
        className="rise relative mb-8 block"
        style={{ "--i": 0 } as CSSProperties}
      >
        <span className="absolute inset-0 -z-10 rounded-full bg-indigo-500/20 blur-2xl" />
        <Image
          src="/images/sacha.jpg"
          alt={t("hero.photoAlt")}
          width={128}
          height={128}
          priority
          className="h-24 w-24 rounded-full border border-white/10 object-cover shadow-2xl shadow-black/60 md:h-32 md:w-32"
        />
      </span>

      <span
        className="rise mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[10px] uppercase tracking-widest text-indigo-300"
        style={{ "--i": 1 } as CSSProperties}
      >
        <span className="breathe h-1.5 w-1.5 rounded-full bg-indigo-400" />
        {t("hero.available")}
      </span>

      <h1 className="mb-6 text-5xl font-medium leading-[0.9] tracking-tighter text-white md:text-7xl lg:text-8xl">
        <span className="block">
          <span className="line-rise block" style={{ "--i": 0 } as CSSProperties}>
            Sacha
          </span>
        </span>
        <span className="block">
          <span
            className="line-rise text-gradient block"
            style={{ "--i": 1 } as CSSProperties}
          >
            Fontaine.
          </span>
        </span>
      </h1>

      <p
        className="rise mb-3 text-lg font-normal text-white md:text-xl"
        style={{ "--i": 3 } as CSSProperties}
      >
        {t("hero.subtitle")}
      </p>

      <p
        className="rise mx-auto mb-10 max-w-xl text-lg font-light leading-relaxed text-neutral-400"
        style={{ "--i": 4 } as CSSProperties}
      >
        {t("hero.description1")}
      </p>

      <div
        className="rise flex flex-col items-center gap-4 sm:flex-row"
        style={{ "--i": 5 } as CSSProperties}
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
      </div>
    </section>
  );
}
