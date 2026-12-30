import { ARTICLES, redige } from "../../lib/actu";
import { ANNONCES, PUBLIEES } from "../../lib/annonces";
import { SITE } from "../../lib/site";

export const dynamic = "force-static";

const net = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const jour = (d: string) => new Date(`${d}T08:00:00Z`).toUTCString();

/* Flux RSS : les articles d'Actu Tech, puis les annonces. */
export function GET() {
  const entrees = [
    ...ARTICLES.map((a) => ({ titre: a.titre, texte: a.chapo, url: `${SITE}/actu-tech/${a.slug}`, date: redige(a), rubrique: a.secteur })),
    ...ANNONCES.map((a) => ({ titre: a.titre, texte: a.chapo, url: `${SITE}/annonces/${a.slug}`, date: PUBLIEES, rubrique: "Annonces" })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Timewalk, Actu Tech et annonces</title>
<link>${SITE}</link>
<description>L’actualité de l’IA, des expériences immersives et du cinéma numérique, avec ses sources, et les annonces du studio.</description>
<language>fr</language>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${entrees.map((e) => `<item><title>${net(e.titre)}</title><link>${e.url}</link><guid>${e.url}</guid><pubDate>${jour(e.date)}</pubDate><category>${net(e.rubrique)}</category><description>${net(e.texte)}</description></item>`).join("\n")}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
