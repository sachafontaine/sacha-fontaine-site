/*
 * Une silhouette de montagne, dessinée — pas une photo de banque d'images.
 *
 * Trois plans, et c'est la perspective atmosphérique qui fait la profondeur :
 * le plan lointain est le plus PÂLE (la brume), le plan proche le plus SOMBRE.
 * Sur un fond presque noir, c'est donc le premier plan qui se lit comme une
 * silhouette découpée sur les crêtes claires du fond, et non l'inverse.
 *
 * Les crêtes sont irrégulières à dessein : des sommets de hauteurs et de
 * largeurs différentes, avec des épaules intermédiaires. Une alternance
 * régulière se lit comme un graphique, pas comme une montagne.
 *
 * Ce n'est PAS une carte : aucun sommet réel n'est représenté, aucune altitude
 * n'est affirmée. C'est une évocation.
 *
 * Le filet de crête se trace au chargement (classe .draw, déclarée dans
 * `prefers-reduced-motion: no-preference`) : sans animation, il est simplement
 * dessiné.
 */
import type { CSSProperties } from "react";

/* Plan lointain : les hauts sommets, délavés par la distance. */
const BACK =
  "M0,112 L44,94 L82,58 L102,72 L138,32 L174,64 L198,55 L240,88 L286,57 L330,80 L368,63 L400,86";
/* Plan intermédiaire. */
const MID =
  "M0,140 L38,126 L72,97 L95,110 L133,77 L167,106 L196,93 L236,122 L274,99 L314,118 L354,103 L400,126";
/* Premier plan : la silhouette sombre. */
const FRONT =
  "M0,168 L34,154 L69,162 L107,135 L141,158 L177,147 L213,166 L250,149 L292,164 L331,151 L367,166 L400,158";

const close = (ridge: string) => `${ridge} L400,200 L0,200 Z`;

export default function AnnecyRidges() {
  return (
    <svg
      viewBox="0 0 400 200"
      className="h-full w-full"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="annecy-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgb(129 140 248)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="rgb(129 140 248)" stopOpacity="0.02" />
        </linearGradient>
        <radialGradient id="annecy-moon">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="334" cy="40" r="20" fill="url(#annecy-moon)" />
      <circle cx="334" cy="40" r="4.5" fill="#ffffff" fillOpacity="0.5" />

      <path d={close(BACK)} fill="#ffffff" fillOpacity="0.07" />
      <path d={close(MID)} fill="rgb(129 140 248)" fillOpacity="0.13" />
      <path d={close(FRONT)} fill="#06070b" />

      {/* La crête de devant, éclairée par la lune. */}
      <path
        d={FRONT}
        className="draw"
        style={{ "--len": 440 } as CSSProperties}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Le lac. */}
      <rect x="0" y="180" width="400" height="20" fill="url(#annecy-lake)" />
      <line x1="0" y1="180" x2="400" y2="180" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.75" />
    </svg>
  );
}
