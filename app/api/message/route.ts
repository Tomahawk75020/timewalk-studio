import { FORMULAIRES, rediger, visibles, type NomFormulaire } from "../../../lib/formulaires";

const refus = (status: number) => Response.json({ ok: false }, { status });

export async function POST(requete: Request) {
  const { RESEND_API_KEY, CONTACT_DESTINATAIRE, CONTACT_EXPEDITEUR } = process.env;
  if (!RESEND_API_KEY || !CONTACT_DESTINATAIRE) return refus(503);

  const origine = requete.headers.get("origin");
  if (!origine || new URL(origine).host !== requete.headers.get("host")) return refus(403);

  let corps: Record<string, unknown>;
  try {
    corps = await requete.json();
  } catch {
    return refus(400);
  }
  if (!corps || typeof corps !== "object") return refus(400);
  // Champ invisible : seuls les robots le remplissent.
  if (corps.site) return Response.json({ ok: true });

  if (typeof corps.formulaire !== "string" || !Object.hasOwn(FORMULAIRES, corps.formulaire)) return refus(400);
  const formulaire = corps.formulaire as NomFormulaire;
  const valeurs: Record<string, string> = {};
  for (const c of visibles(formulaire, corps)) {
    const v = typeof corps[c.nom] === "string" ? (corps[c.nom] as string).trim() : "";
    if ((c.requis && !v) || v.length > c.max) return refus(400);
    if (v && c.choix && !c.choix.includes(v)) return refus(400);
    valeurs[c.nom] = c.type === "textarea" ? v : v.replace(/\s+/g, " ");
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(valeurs.courriel ?? "")) return refus(400);

  const { objet, texte } = rediger(formulaire, valeurs);
  try {
    const envoi = await fetch(`${process.env.RESEND_API_URL ?? "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_EXPEDITEUR ?? "Site Timewalk <onboarding@resend.dev>",
        to: [CONTACT_DESTINATAIRE],
        reply_to: valeurs.courriel,
        subject: objet,
        text: texte,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!envoi.ok) {
      console.error("Envoi refusé par Resend", envoi.status);
      return refus(502);
    }
  } catch {
    console.error("Resend injoignable");
    return refus(502);
  }
  return Response.json({ ok: true });
}
