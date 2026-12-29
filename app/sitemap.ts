import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { ARTICLES, REDIGE } from "@/lib/veille";

const PAGES = ["", "/collection", "/films", "/academy", "/offres", "/veille", "/studio", "/contact", "/demonstrateur", "/lyceens", "/droit-et-data", "/mentions-legales"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: SITE + p })),
    ...ARTICLES.map((a) => ({ url: `${SITE}/veille/${a.slug}`, lastModified: REDIGE })),
  ];
}
