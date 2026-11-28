"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { revealAt } from "@/components/reveal";
import PacemateDemo from "@/components/visuals/PacemateDemo";

interface Project {
  id: string;
  name: string;
  type: string;
  points: string[];
  description: string;
  cta?: string;
  image?: string;
}

function getProjects(t: (key: string) => string): Project[] {
  return [
    {
      id: "search",
      name: t("projects.search.name"),
      type: t("projects.search.type"),
      points: [
        t("projects.search.point1"),
        t("projects.search.point2"),
        t("projects.search.point3"),
      ],
      description: t("projects.search.description"),
      cta: t("projects.search.cta"),
      // Pas d'image : Pacemate est montré par une démonstration codée.
    },
    {
      id: "dashboard",
      name: t("projects.dashboard.name"),
      type: t("projects.dashboard.type"),
      points: [
        t("projects.dashboard.point1"),
        t("projects.dashboard.point2"),
        t("projects.dashboard.point3"),
      ],
      description: t("projects.dashboard.description"),
      // Pas d'appel à l'action : c'est une référence, pas une offre.
      image: "/images/mouillerlemaillot.png",
    },
  ];
}

export default function Projects() {
  const { t } = useLanguage();
  const projects = getProjects(t);

  return (
    <>
      {projects.map((project, index) => (
        <motion.article
          key={project.id}
          {...revealAt(index)}
          id={index === 0 ? "projects" : undefined}
          className="glass-card group relative col-span-1 overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:border-white/20 md:col-span-6 md:p-10 lg:col-span-12"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="flex flex-col justify-center">
              <div className="mb-6">
                <span className="rounded border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  {project.type}
                </span>
              </div>

              <h3 className="mb-4 text-3xl font-medium tracking-tight text-white md:text-4xl">
                {project.name}
              </h3>

              <p className="mb-6 max-w-xl text-base leading-relaxed text-neutral-400">
                {project.description}
              </p>

              <ul className="mb-8 max-w-xl space-y-1.5">
                {project.points.map((point) => (
                  <li
                    key={point}
                    className="text-sm leading-relaxed text-neutral-500 before:mr-2 before:text-neutral-700 before:content-['—']"
                  >
                    {point}
                  </li>
                ))}
              </ul>

              {project.cta && (
                <div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 border-b border-white/30 pb-0.5 text-sm text-white transition-colors hover:border-white"
                  >
                    {project.cta}
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </a>
                </div>
              )}
            </div>

            <div className="flex min-w-0 justify-center lg:justify-end">
              {project.image ? (
                <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 24rem, 100vw"
                    className="object-cover opacity-70 grayscale transition-all duration-700 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>
              ) : (
                <PacemateDemo />
              )}
            </div>
          </div>
        </motion.article>
      ))}
    </>
  );
}
