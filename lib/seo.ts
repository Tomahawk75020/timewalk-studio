import type { Metadata } from "next";
import { SITE } from "./site";

/* Titre, résumé, adresse de référence et carte de partage d'une page.
   « long » : le titre se suffit, on n'ajoute pas « | Timewalk ». */
/* Les moteurs coupent la description vers 155 caractères : on s'arrête à la fin d'une phrase,
   sinon d'un mot, pour que l'extrait affiché reste lisible. Le texte complet reste sur la page. */
export function resumer(texte: string, max = 155): string {
  if (texte.length <= max) return texte;
  const coupe = texte.slice(0, max);
  const phrase = coupe.lastIndexOf(". ");
  if (phrase > max * 0.55) return coupe.slice(0, phrase + 1);
  return coupe.slice(0, coupe.lastIndexOf(" ")).replace(/[,;:\s]+$/, "") + "…";
}

export function fiche(chemin: string, titre: string, texte: string, options: { image?: string; alt?: string; long?: boolean; article?: string } = {}): Metadata {
  const resume = resumer(texte);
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
