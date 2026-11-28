/* eslint-disable @next/next/no-img-element -- Satori rend du HTML brut : next/image n'y existe pas. */
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/*
 * La vignette que LinkedIn, Slack ou iMessage affichent quand on partage le
 * lien. Elle est générée par le site lui-même, à la construction : elle ne
 * peut donc pas se désynchroniser du contenu, et il n'y a pas d'export à
 * refaire dans un outil de design à chaque changement.
 *
 * Rendu par Satori, qui ne connaît qu'un sous-ensemble de CSS : flexbox
 * uniquement, pas de grille, et chaque conteneur doit déclarer son display.
 */

export const alt = "Sacha Fontaine — Product Builder, AI Product Manager @ Qwant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Satori ne va pas chercher les fichiers : la photo est inlinée en base64.
  const portrait = readFileSync(join(process.cwd(), "public/images/sacha.jpg"));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 72,
          padding: "0 96px",
          backgroundColor: "#050505",
          backgroundImage:
            "linear-gradient(135deg, rgba(99,102,241,0.18) 0%, rgba(5,5,5,0) 45%)",
        }}
      >
        <img
          src={portraitSrc}
          width={260}
          height={260}
          style={{
            borderRadius: 130,
            objectFit: "cover",
            border: "2px solid rgba(255,255,255,0.12)",
          }}
          alt=""
        />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 86,
              fontWeight: 600,
              color: "#ffffff",
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            Sacha Fontaine
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 32,
              color: "#a3a3a3",
              letterSpacing: -0.5,
            }}
          >
            Product Builder · AI Product Manager @ Qwant
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 28,
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: "#818cf8",
              }}
            />
            <div style={{ display: "flex", fontSize: 26, color: "#6b7280" }}>
              Annecy, France
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
