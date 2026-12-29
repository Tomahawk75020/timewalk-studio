import Anthropic from "@anthropic-ai/sdk";
import exil from "../../../lib/corpus-hugo.json";
import vie from "../../../lib/textes-hugo.json";
import { converser } from "../../../lib/hugo";
import { consignes, controler, LONGUEUR_QUESTION, masquer, schema, TOURS_TRANSMIS, type Echange } from "../../../lib/hugo-libre";
import type { Ressource } from "../../../lib/types";

export const maxDuration = 30;

const CATALOGUE: Ressource[] = [...exil, ...vie];
const CONSIGNES = consignes(CATALOGUE);
const SCHEMA = schema(CATALOGUE);
const refus = (status: number) => Response.json({ ok: false }, { status });

/* Frein par visiteur, propre à chaque instance. Le plafond de dépense se règle chez le fournisseur. */
const FENETRE = 10 * 60_000;
const MAXIMUM = 25;
const passages = new Map<string, number[]>();
function tropDeQuestions(cle: string) {
  const maintenant = Date.now();
  if (passages.size > 5000) passages.clear();
  const recents = (passages.get(cle) ?? []).filter((t) => maintenant - t < FENETRE);
  recents.push(maintenant);
  passages.set(cle, recents);
  return recents.length > MAXIMUM;
}

const court = (v: unknown, max: number) => (typeof v === "string" ? masquer(v.trim().slice(0, max)) : "");

export async function POST(requete: Request) {
  const modele = process.env.ANTHROPIC_MODEL;
  if (!process.env.ANTHROPIC_API_KEY || !modele) return refus(503);
  const origine = requete.headers.get("origin");
  if (!origine || !URL.canParse(origine) || new URL(origine).host !== requete.headers.get("host")) return refus(403);

  let corps: Record<string, unknown>;
  try {
    corps = await requete.json();
  } catch {
    return refus(400);
  }
  const question = court(corps?.question, LONGUEUR_QUESTION);
  const annee = Number(corps?.annee);
  if (!question || !Number.isInteger(annee) || annee < 1802 || annee > 1885) return refus(400);

  /* Les situations de détresse et les questions sur l'avatar ont une réponse fixe, sans modèle. */
  const fixe = converser(question, { catalogue: CATALOGUE, annee, precedents: [] });
  if (fixe.fixe) return Response.json({ ok: true, tour: fixe });

  if (tropDeQuestions(requete.headers.get("x-forwarded-for")?.split(",")[0] ?? "inconnu")) return refus(429);

  const precedents: Echange[] = (Array.isArray(corps.precedents) ? corps.precedents : [])
    .slice(-TOURS_TRANSMIS)
    .map((t) => ({ question: court(t?.question, LONGUEUR_QUESTION), reponse: court(t?.reponse, 1500) }))
    .filter((t) => t.question && t.reponse);

  try {
    const client = new Anthropic({ timeout: 25_000, maxRetries: 0 });
    const reponse = await client.beta.messages.create({
      model: modele,
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
      system: [{ type: "text", text: CONSIGNES, cache_control: { type: "ephemeral" } }],
      messages: [
        ...precedents.flatMap((t) => [
          { role: "user" as const, content: t.question },
          { role: "assistant" as const, content: t.reponse },
        ]),
        {
          role: "user" as const,
          content: `Année : ${annee}. Mots simples : ${corps.simple === true ? "oui" : "non"}.\nQuestion du visiteur : ${question}`,
        },
      ],
    });
    if (reponse.stop_reason !== "end_turn") {
      console.error("Conversation libre interrompue", reponse.stop_reason);
      return refus(502);
    }
    const texte = reponse.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    const tour = controler(JSON.parse(texte), question, annee, CATALOGUE);
    if (!tour) console.error("Conversation libre : réponse écartée à la relecture");
    return tour ? Response.json({ ok: true, tour }) : refus(502);
  } catch (e) {
    /* Ni la question ni la réponse ne sont écrites dans les journaux. */
    if (e instanceof Anthropic.RateLimitError) console.error("Conversation libre : quota atteint");
    else if (e instanceof Anthropic.APIError) console.error("Conversation libre : erreur", e.status);
    else console.error("Conversation libre : réponse illisible");
    return refus(502);
  }
}
