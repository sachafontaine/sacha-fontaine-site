/*
 * L'apparition au défilement du site, en un seul endroit.
 *
 * Elle ne touche QUE la position : pas d'`opacity`. Un `initial: { opacity: 0 }`
 * est rendu par le serveur dans le style en ligne de l'élément, donc le
 * contenu reste invisible tant que le JavaScript n'a pas pris la main — et
 * définitivement si quelque chose échoue. Ici le texte est lisible dès le
 * premier rendu, et l'animation ne fait que l'accompagner.
 */
export const reveal = {
  initial: { y: 14 },
  whileInView: { y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

/** La même chose, décalée, pour une liste d'éléments. */
export function revealAt(index: number) {
  return {
    ...reveal,
    transition: { ...reveal.transition, delay: index * 0.08 },
  };
}
