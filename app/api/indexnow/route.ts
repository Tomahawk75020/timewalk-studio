import { NextResponse } from "next/server";
import { SITE } from "../../../lib/site";
import sitemap from "../../sitemap";

/* Signale les pages du site à Bing et aux autres moteurs du protocole IndexNow.
   Appelé chaque lundi par Vercel (vercel.json). La clé est publique par principe :
   elle prouve que le site est à nous, son fichier est dans public/. */
const CLE = "46e1f0474ec65137de37fabfb3331217";
let dernier = 0;

export const dynamic = "force-dynamic";

export async function GET() {
  if (process.env.VERCEL_ENV !== "production") return NextResponse.json({ envoye: false, raison: "hors production" });
  if (Date.now() - dernier < 3_600_000) return NextResponse.json({ envoye: false, raison: "déjà fait dans l’heure" });
  dernier = Date.now();
  try {
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(SITE).host, key: CLE, keyLocation: `${SITE}/${CLE}.txt`, urlList: sitemap().map((p) => p.url) }),
      signal: AbortSignal.timeout(8000),
    });
    return NextResponse.json({ envoye: r.ok, code: r.status });
  } catch {
    dernier = 0;
    return NextResponse.json({ envoye: false, raison: "service injoignable" }, { status: 502 });
  }
}
