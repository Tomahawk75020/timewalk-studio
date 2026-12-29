import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { ANNONCES, PUBLIEES } from "@/lib/annonces";
import { ARTICLES, REDIGE } from "@/lib/actu";

const PAGES = ["", "/collection", "/films", "/academy", "/innovation", "/innovation/conservatoire-des-interpretes", "/innovation/legal-creative-x", "/innovation/legal-creative-x/prototype", "/innovation/avatars-realistes", "/annonces", "/offres", "/actu-tech", "/studio", "/contact", "/demonstrateur", "/lyceens", "/droit-et-data", "/mentions-legales"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: SITE + p })),
    ...ANNONCES.map((a) => ({ url: `${SITE}/annonces/${a.slug}`, lastModified: PUBLIEES, images: [`${SITE}/annonces/${a.slug}.jpg`] })),
    ...ARTICLES.map((a) => ({ url: `${SITE}/actu-tech/${a.slug}`, lastModified: REDIGE, images: [`${SITE}/actu-tech/${a.slug}.jpg`] })),
  ];
}
