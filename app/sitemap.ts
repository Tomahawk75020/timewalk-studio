import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { ARTICLES, REDIGE } from "@/lib/actu";

const PAGES = ["", "/collection", "/films", "/academy", "/innovation", "/innovation/conservatoire-des-interpretes", "/innovation/legal-creative-x", "/innovation/avatars-realistes", "/offres", "/actu-tech", "/studio", "/contact", "/demonstrateur", "/lyceens", "/droit-et-data", "/mentions-legales"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: SITE + p })),
    ...ARTICLES.map((a) => ({ url: `${SITE}/actu-tech/${a.slug}`, lastModified: REDIGE })),
  ];
}
