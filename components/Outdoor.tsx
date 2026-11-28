"use client";

import { motion } from "framer-motion";
import { Mountain } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { reveal } from "@/components/reveal";
import AnnecyRidges from "@/components/visuals/AnnecyRidges";

export default function Outdoor() {
  const { t } = useLanguage();

  return (
    <motion.div
      {...reveal}
      id="outdoor"
      className="glass-card group relative col-span-1 overflow-hidden rounded-3xl transition-all duration-500 hover:border-white/20 md:col-span-6 lg:col-span-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="p-8 md:p-10">
          <div className="mb-8 flex items-center gap-3">
            <Mountain size={20} strokeWidth={1.5} className="text-white" />
            <h3 className="text-lg font-medium tracking-tight text-white">
              {t("outdoor.title")}
            </h3>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-neutral-400">{t("outdoor.p1")}</p>
          <p className="text-sm leading-relaxed text-neutral-500">{t("outdoor.p2")}</p>
        </div>

        {/* La montagne. Remplacer ce bloc par une <Image> suffit à y mettre une photo. */}
        <div className="relative min-h-[220px] lg:min-h-[280px]">
          <AnnecyRidges />
          {/* Le dégradé qui raccorde le dessin au panneau, à gauche sur grand écran. */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0e0f12] lg:via-transparent lg:to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}
