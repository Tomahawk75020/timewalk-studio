import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import Menu from "../components/Menu";
import { ADRESSE, LINKEDIN, SITE } from "../lib/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "400 900",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "125%" }],
});

const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-newsreader",
});

const DESCRIPTION =
  "Studio de création IA au Studio Ferber, Paris 20e. Films, formation, et une collection d’avatars de figures historiques dont la production commence en janvier 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Timewalk, studio de création IA", template: "%s | Timewalk" },
  description: DESCRIPTION,
  openGraph: { type: "website", locale: "fr_FR", siteName: "Timewalk", description: DESCRIPTION },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${archivo.variable} ${newsreader.variable}`}>
      <body className="flex min-h-screen flex-col">
        <header className="entete">
          <div className="cadre">
            <Link href="/" aria-label="Timewalk, accueil">
              <Logo />
            </Link>
            <Menu />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-studio-paper/20 py-14">
          <div className="cadre duo">
            <div>
              <Logo className="grand" />
              <p className="mt-6">
                Studio Ferber
                <br />
                {ADRESSE}
              </p>
            </div>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              <li><Link className="lien" href="/demonstrateur">Démonstrateur Victor Hugo</Link></li>
              <li><Link className="lien" href="/lyceens">Espace Lycéens</Link></li>
              <li><Link className="lien" href="/droit-et-data">Droits et sources</Link></li>
              <li><a className="lien" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><Link className="lien" href="/contact">Nous écrire</Link></li>
              <li><Link className="lien" href="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
