import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import Menu from "../components/Menu";
import Reseaux from "../components/Reseaux";
import { ADRESSE, FACEBOOK, INSTAGRAM, LINKEDIN, SITE } from "../lib/site";
import "./globals.css";

const instrument = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 600",
  variable: "--font-inter",
});

const DESCRIPTION =
  "Studio de création IA au Studio Ferber, Paris 20e. Films, formation, et une collection d’avatars de figures historiques dont la production commence en janvier 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Timewalk, studio de création IA à Paris 20e", template: "%s | Timewalk" },
  description: DESCRIPTION,
  openGraph: { type: "website", locale: "fr_FR", siteName: "Timewalk" },
};

const ORGANISATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organisation`,
  alternateName: "Timewalk",
  description: DESCRIPTION,
  name: "Timewalk Studio",
  url: SITE,
  logo: `${SITE}/marque/logo.png`,
  address: { "@type": "PostalAddress", streetAddress: "6 rue Pierre Mouillard", postalCode: "75020", addressLocality: "Paris", addressCountry: "FR" },
  sameAs: [LINKEDIN, FACEBOOK, INSTAGRAM].filter(Boolean),
  areaServed: "FR",
  knowsAbout: ["Création vidéo par intelligence artificielle", "Avatars de figures historiques", "Avatars conversationnels", "Formation à la création de films avec l’IA", "Droit d’auteur et intelligence artificielle", "Tournage et podcast"],
};

const SITE_WEB = { "@context": "https://schema.org", "@type": "WebSite", name: "Timewalk", alternateName: "Timewalk Studio", url: SITE, inLanguage: "fr", publisher: { "@id": `${SITE}/#organisation` } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${instrument.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ORGANISATION, SITE_WEB]) }} />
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
              <p className="label mt-8">Studio Ferber · Paris XX</p>
              <p className="mt-3">{ADRESSE}</p>
              <Reseaux className="mt-8" />
            </div>
            <ul className="grid content-start gap-x-8 gap-y-4 sm:grid-cols-2">
              <li><Link className="lien" href="/lyceens">Espace Lycéens</Link></li>
              <li><Link className="lien" href="/droit-et-data">Droits et sources</Link></li>
              <li><Link className="lien" href="/actu-tech">Raccord</Link></li>
              <li><Link className="lien" href="/innovation">Innovation</Link></li>
              <li><Link className="lien" href="/annonces">Annonces</Link></li>
              <li><Link className="lien" href="/contact">Nous écrire</Link></li>
              <li><a className="lien" href="/feed.xml">Flux RSS</a></li>
              <li><Link className="lien" href="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
