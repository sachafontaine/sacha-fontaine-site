"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { reveal } from "@/components/reveal";

interface Experience {
  title: string;
  organization: string;
  period: string;
  points: string[];
}

function getExperiences(t: (key: string) => string): Experience[] {
  return [
    {
      title: t("exp.qwant.title"),
      organization: t("exp.qwant.org"),
      period: t("exp.qwant.period"),
      points: [t("exp.qwant.point1"), t("exp.qwant.point2"), t("exp.qwant.point3")],
    },
    {
      title: t("exp.startup.title"),
      organization: t("exp.startup.org"),
      period: t("exp.startup.period"),
      points: [
        t("exp.startup.point1"),
        t("exp.startup.point2"),
        t("exp.startup.point3"),
      ],
    },
    {
      title: t("exp.freelance.title"),
      organization: t("exp.freelance.org"),
      period: t("exp.freelance.period"),
      points: [
        t("exp.freelance.point1"),
        t("exp.freelance.point2"),
        t("exp.freelance.point3"),
      ],
    },
    {
      title: t("exp.media.title"),
      organization: t("exp.media.org"),
      period: t("exp.media.period"),
      points: [t("exp.media.point1"), t("exp.media.point2"), t("exp.media.point3")],
    },
  ];
}

export default function Experiences() {
  const { t } = useLanguage();
  const experiences = getExperiences(t);

  return (
    <motion.div
      {...reveal}
      id="experience"
      className="glass-card col-span-1 rounded-3xl p-8 transition-all duration-500 hover:border-white/20 md:col-span-6 lg:col-span-12"
    >
      <div className="mb-10 flex items-center gap-3">
        <Briefcase size={20} strokeWidth={1.5} className="text-white" />
        <h3 className="text-lg font-medium tracking-tight text-white">{t("exp.title")}</h3>
      </div>

      <div className="relative">
        {/* Le filet horizontal, derrière les repères, sur grand écran. */}
        <div className="absolute left-0 top-[9px] z-0 hidden h-px w-full bg-neutral-800 md:block" />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {experiences.map((experience, index) => (
            <div key={experience.organization + experience.period} className="group relative">
              {/* Le filet vertical du mobile, sauf sous le dernier élément. */}
              {index < experiences.length - 1 && (
                <div className="absolute bottom-[-40px] left-[3.5px] top-[9px] z-0 w-px bg-neutral-800 md:hidden" />
              )}

              <div className="flex flex-row items-start gap-6 md:flex-col md:gap-0">
                <div className="relative z-10 mt-2 h-2 w-2 flex-shrink-0 rounded-full border border-neutral-600 bg-[#050505] transition-all duration-300 group-hover:scale-125 group-hover:border-white md:mb-6 md:mt-0" />

                <div className="flex-1">
                  <h4 className="text-base font-medium text-white">{experience.title}</h4>
                  <span className="mt-0.5 block font-mono text-xs text-neutral-500">
                    {experience.period}
                  </span>
                  <p className="mb-3 mt-1 text-sm font-medium text-indigo-300">
                    {experience.organization}
                  </p>
                  <ul className="space-y-1.5">
                    {experience.points.map((point) => (
                      <li
                        key={point}
                        className="text-sm leading-relaxed text-neutral-500 before:mr-2 before:text-neutral-700 before:content-['—']"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
