"use client";

import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { reveal } from "@/components/reveal";

interface Hobby {
  title: string;
  description: string;
}

function getHobbies(t: (key: string) => string): Hobby[] {
  return [
    { title: t("hobbies.running.title"), description: t("hobbies.running.desc") },
    { title: t("hobbies.ai.title"), description: t("hobbies.ai.desc") },
  ];
}

export default function Hobbies() {
  const { t } = useLanguage();
  const hobbies = getHobbies(t);

  return (
    <motion.div
      {...reveal}
      id="hobbies"
      className="glass-card col-span-1 rounded-3xl p-8 transition-all duration-500 hover:border-white/20 md:col-span-6 lg:col-span-12"
    >
      <div className="mb-10 flex items-center gap-3">
        <Compass size={20} strokeWidth={1.5} className="text-white" />
        <h3 className="text-lg font-medium tracking-tight text-white">
          {t("hobbies.title")}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {hobbies.map((hobby) => (
          <div key={hobby.title}>
            <h4 className="mb-2 text-base font-medium text-white">{hobby.title}</h4>
            <p className="text-sm leading-relaxed text-neutral-500">{hobby.description}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
