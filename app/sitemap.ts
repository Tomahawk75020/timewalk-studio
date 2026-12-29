import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const PAGES = ["", "/collection", "/films", "/academy", "/offres", "/studio", "/contact", "/demonstrateur", "/lyceens", "/droit-et-data", "/mentions-legales"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: SITE + p }));
}
