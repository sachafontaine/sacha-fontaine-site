"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mountain } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { reveal } from "@/components/reveal";

export default function Outdoor() {
  const { t } = useLanguage();

  return (
    <motion.div
      {...reveal}
      id="outdoor"
      className="glass-card group relative col-span-1 overflow-hidden rounded-3xl transition-all duration-500 hover:border-white/20 md:col-span-6 lg:col-span-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="order-2 p-8 md:p-10 lg:order-1">
          <div className="mb-8 flex items-center gap-3">
            <Mountain size={20} strokeWidth={1.5} className="text-white" />
            <h3 className="text-lg font-medium tracking-tight text-white">
              {t("outdoor.title")}
            </h3>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-neutral-400">{t("outdoor.p1")}</p>
          <p className="text-sm leading-relaxed text-neutral-500">{t("outdoor.p2")}</p>
        </div>

        <div className="relative order-1 min-h-[240px] lg:order-2 lg:min-h-[320px]">
          <Image
            src="/images/annecy.jpg"
            alt={t("outdoor.photoAlt")}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            /*
             * Le cadrage descend sous le centre : la photo est surtout du ciel
             * en haut, et ce sont les montagnes et le lac qu'on veut voir.
             */
            className="object-cover object-[center_72%]"
          />

          {/*
           * La photo est lumineuse, la page est presque noire. Sans ce
           * raccord, elle se lirait comme un rectangle plaqué. Un voile sombre
           * la pose dans la page, et un dégradé la fond dans le panneau — par
           * le bas sur un petit écran, par la gauche dès que le texte passe à
           * côté. Le voile s'éclaircit au survol.
           */}
          <div className="pointer-events-none absolute inset-0 bg-[#050505]/35 transition-colors duration-700 group-hover:bg-[#050505]/15" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/20 to-transparent lg:bg-gradient-to-r lg:from-[#0b0b0d] lg:via-[#0b0b0d]/10 lg:to-transparent" />

          <a
            href="https://unsplash.com/@mariana735"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-4 text-[10px] text-white/30 transition-colors hover:text-white/60"
          >
            Photo — Mariana Cassini
          </a>
        </div>
      </div>
    </motion.div>
  );
}
