import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { Providers } from "@/components/Providers";

/*
 * La maquette aura.build pose `font-['Geist']` sur le corps de page, et
 * chargeait 22 feuilles Google dont 21 n'étaient jamais utilisées. On ne garde
 * que Geist, par le paquet officiel de Vercel : la police est auto-hébergée,
 * donc aucune requête vers Google au chargement. `next/font/google` ne la
 * connaît pas sur Next 14.
 */

export const metadata: Metadata = {
  /*
   * Sans cette base, Next résout og:image en URL relative à localhost : les
   * aperçus de lien (LinkedIn, Slack, iMessage) ne trouvent alors aucune image.
   */
  metadataBase: new URL("https://www.sachafontaine.fr"),
  title: "Sacha Fontaine | Product Builder",
  description:
    "Product builder, AI enthusiast, passionné par le développement de produits digitaux et le sport.",
  openGraph: {
    title: "Sacha Fontaine | Product Builder",
    description:
      "Product builder based in Annecy. What I build, how I work, and the running that shapes both.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.className} flex min-h-screen flex-col overflow-x-hidden`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
