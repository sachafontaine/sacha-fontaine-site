"use client";

import { motion } from "framer-motion";
import { MapPin, UserRound } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { reveal } from "@/components/reveal";

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <motion.div
        {...reveal}
        className="glass-card group flex flex-col justify-between rounded-3xl p-8 transition-all duration-500 hover:border-white/20 md:col-span-6 lg:col-span-8"
      >
        <div>
          <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-white">
            <UserRound size={20} strokeWidth={1.5} />
          </div>
          <h3 className="mb-4 text-xl font-medium tracking-tight text-white">
            {t("about.title")}
          </h3>
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-neutral-400">{t("about.p1")}</p>
            <p className="text-sm leading-relaxed text-neutral-500">{t("about.p2")}</p>
            <p className="text-sm leading-relaxed text-neutral-500">{t("about.p3")}</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-6 md:col-span-6 lg:col-span-4">
        <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-6 text-center transition-all duration-500 hover:border-white/20">
          <p className="mb-1 text-4xl font-medium tracking-tighter text-white">5+</p>
          <p className="text-xs uppercase tracking-wider text-neutral-500">
            {t("about.years")}
          </p>
        </div>

        <div className="glass-card relative flex flex-col items-center justify-center overflow-hidden rounded-3xl p-6 text-center transition-all duration-500 hover:border-white/20">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-indigo-500/10 blur-[60px]" />
          <div className="relative z-10">
            <MapPin size={24} strokeWidth={1.5} className="mx-auto mb-2 text-white" />
            <p className="text-sm font-medium text-white">{t("about.location")}</p>
          </div>
        </div>
      </div>
    </>
  );
}
