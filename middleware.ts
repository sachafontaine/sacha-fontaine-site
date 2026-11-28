import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Le site est une page unique, servie depuis `public/index.html`.
 *
 * - "/"           → réécriture interne vers /index.html.
 * - tout le reste → redirection vers "/".
 *
 * La réécriture remplace un `fetch` de la page sur elle-même : ce fetch
 * échoue dès que le déploiement est protégé (preview Vercel) ou indisponible,
 * et la requête retombait alors sur la redirection vers "/", qui se
 * redirigeait elle-même — boucle infinie. C'était déjà le cas pour toute
 * requête HEAD (robots, moniteurs de disponibilité, aperçus de lien).
 *
 * Le matcher laisse passer _next, /api, /images et tout chemin contenant un
 * point (favicon.png, index.html, le CV…) : le middleware ne tourne que sur
 * les chemins de navigation.
 */
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/") {
    return NextResponse.rewrite(new URL("/index.html", request.url));
  }

  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/((?!_next|api|images|.*\\..*).*)"],
};
