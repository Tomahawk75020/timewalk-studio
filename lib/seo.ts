import type { Metadata } from "next";
import { SITE } from "./site";

/* Titre, résumé, adresse de référence et carte de partage d'une page.
   « long » : le titre se suffit, on n'ajoute pas « | Timewalk ». */
export function fiche(chemin: string, titre: string, resume: string, options: { image?: string; alt?: string; long?: boolean; article?: string } = {}): Metadata {
  const images = [{ url: options.image ?? "/opengraph-image.jpg", width: 1200, height: 630, alt: options.alt ?? titre }];
  const commun = { locale: "fr_FR", siteName: "Timewalk", title: titre, description: resume, url: chemin, images };
  return {
    title: options.long ? { absolute: titre } : titre,
    description: resume,
    alternates: { canonical: chemin, types: { "application/rss+xml": "/feed.xml" } },
    openGraph: options.article ? { ...commun, type: "article", publishedTime: options.article } : { ...commun, type: "website" },
    twitter: { card: "summary_large_image", title: titre, description: resume, images },
  };
}

/* Fil d'Ariane lu par les moteurs. */
export const fil = (...pas: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Accueil", "/"], ...pas].map(([name, chemin], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + chemin })),
});

export const donnees = (d: object) => ({ __html: JSON.stringify(d).replace(/</g, "\\u003c") });
