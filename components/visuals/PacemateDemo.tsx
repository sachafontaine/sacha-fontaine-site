"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/*
 * Une représentation de Pacemate, codée — pas une capture.
 *
 * Une capture vieillit au premier changement du produit, pèse lourd, et ne
 * sait ni suivre la langue de la page ni s'arrêter sous
 * `prefers-reduced-motion`. Ici tout est du DOM : les libellés viennent des
 * traductions, et les trois gestes (les lignes qui montent, les barres qui
 * poussent, la courbe qui se trace) sont en CSS seul, définis dans
 * globals.css de telle sorte que l'état sans animation soit l'état final.
 *
 * Les chiffres sont une semaine type, pas un relevé : c'est une démonstration
 * de l'interface, pas une affirmation sur des données réelles.
 */

const sessions = [
  { day: "demo.d.mon", name: "demo.s.easy", distance: "8 km", load: 35 },
  { day: "demo.d.tue", name: "demo.s.intervals", distance: "10 km", load: 85 },
  { day: "demo.d.thu", name: "demo.s.tempo", distance: "9 km", load: 62 },
  { day: "demo.d.sat", name: "demo.s.rest", distance: "—", load: 0 },
  { day: "demo.d.sun", name: "demo.s.long", distance: "18 km", load: 100 },
];

/* Huit semaines de charge : trois semaines qui montent, une qui relâche. */
const LOAD_PATH = "M10,33 L47,28 L84,24 L121,34 L158,21 L195,17 L232,12 L269,27";

export default function PacemateDemo() {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d0c]/90 shadow-2xl shadow-black/60 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-sm font-medium tracking-tight text-white">Pacemate</span>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-emerald-300">
          <span className="breathe h-1 w-1 rounded-full bg-emerald-400" />
          {t("demo.generated")}
        </span>
      </div>

      <div className="flex items-baseline justify-between px-5 pt-5">
        <span className="text-xs uppercase tracking-wider text-neutral-500">
          {t("demo.week")}
        </span>
        <span className="font-mono text-xs text-neutral-400">
          45 km · 4 {t("demo.sessions")}
        </span>
      </div>

      <ul className="space-y-3 px-5 py-4">
        {sessions.map((session, index) => (
          <li
            key={session.day}
            className="rise flex items-center gap-2 sm:gap-3"
            style={{ "--i": index } as CSSProperties}
          >
            <span className="w-7 font-mono text-[11px] uppercase text-neutral-600">
              {t(session.day)}
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] text-white/90 sm:text-sm">
              {t(session.name)}
            </span>
            <span className="w-12 text-right font-mono text-[11px] text-neutral-500">
              {session.distance}
            </span>
            <span className="hidden h-1 w-14 overflow-hidden rounded-full bg-white/5 sm:block">
              <span
                className="grow block h-full rounded-full bg-emerald-400/70"
                style={{ width: `${session.load}%`, "--i": index } as CSSProperties}
              />
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-white/5 px-5 py-4">
        <div className="mb-2 flex items-baseline justify-between text-[10px] uppercase tracking-wider">
          <span className="text-neutral-500">{t("demo.load")}</span>
          <span className="text-neutral-400">
            {t("demo.recovery")} <span className="font-mono text-emerald-300">82%</span>
          </span>
        </div>

        <svg viewBox="0 0 280 56" className="h-14 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="pacemate-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(52 211 153)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="rgb(52 211 153)" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path d={`${LOAD_PATH} L269,50 L10,50 Z`} fill="url(#pacemate-area)" />
          <path
            d={LOAD_PATH}
            className="draw"
            style={{ "--len": 280 } as CSSProperties}
            fill="none"
            stroke="rgb(52 211 153)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="232" cy="12" r="2.5" fill="rgb(52 211 153)" />
        </svg>
      </div>
    </div>
  );
}
