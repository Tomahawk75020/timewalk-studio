import type {
  Accord,
  Declaration,
  Interaction,
  LignePrix,
  Ressource,
  Usage,
} from "./types";

/*
 * Barème d'illustration. Aucun de ces montants n'a été validé par la BnF,
 * Alien ou le Legal Data Space : ils servent à montrer la mécanique.
 */
export const BAREME = {
  contenuParTexteEtParMois: {
    pedagogique: 400,
    culturel: 900,
    commercial: 2500,
  } satisfies Record<Usage, number>,
  techniqueParQuestion: 2,
  serviceParMois: 3000,
};

export const USAGES: Record<Usage, string> = {
  pedagogique: "Pédagogique",
  culturel: "Culturel (médiation, exposition)",
  commercial: "Commercial",
};

export const CONDITIONS = [
  "Citation exacte des passages, avec le titre, la date et le lien vers la source.",
  "Usage limité au canal et à la durée déclarés.",
  "Interdiction d'attribuer à l'auteur un propos absent du corpus.",
  "Information du public : il dialogue avec un système automatique.",
  "Journal des interactions conservé pour établir le relevé d'usage.",
];

export function calculerPrix(
  nbTextes: number,
  declaration: Pick<Declaration, "usage" | "dureeMois">,
  nbQuestions: number,
): LignePrix[] {
  return [
    {
      poste: "contenus",
      centimes:
        nbTextes *
        BAREME.contenuParTexteEtParMois[declaration.usage] *
        declaration.dureeMois,
    },
    { poste: "technique", centimes: nbQuestions * BAREME.techniqueParQuestion },
    { poste: "service", centimes: BAREME.serviceParMois * declaration.dureeMois },
  ];
}

export const total = (lignes: LignePrix[]) =>
  lignes.reduce((somme, l) => somme + l.centimes, 0);

/*
 * Répartit la part « contenus » entre les textes de l'accord selon le nombre
 * de citations. Sans citation, la part est divisée également. Les centimes
 * restants vont aux plus fortes fractions, la somme reste donc exacte.
 */
export function repartirContenus(
  centimes: number,
  ids: string[],
  journal: Pick<Interaction, "statut" | "ressourceId">[],
): { id: string; citations: number; centimes: number }[] {
  const citations = ids.map(
    (id) =>
      journal.filter((i) => i.statut === "source" && i.ressourceId === id).length,
  );
  const cumul = citations.reduce((a, b) => a + b, 0);
  const brut = ids.map((_, i) =>
    cumul ? (centimes * citations[i]) / cumul : centimes / ids.length,
  );
  const parts = brut.map(Math.floor);
  const reste = centimes - parts.reduce((a, b) => a + b, 0);
  brut
    .map((b, i) => ({ i, fraction: b - parts[i] }))
    .sort((a, b) => b.fraction - a.fraction || a.i - b.i)
    .slice(0, reste)
    .forEach(({ i }) => (parts[i] += 1));
  return ids.map((id, i) => ({ id, citations: citations[i], centimes: parts[i] }));
}

/* Clés triées : le même accord donne toujours la même empreinte. */
function canonique(valeur: unknown): string {
  if (Array.isArray(valeur)) return `[${valeur.map(canonique).join(",")}]`;
  if (valeur && typeof valeur === "object") {
    return `{${Object.entries(valeur)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([k, v]) => `${JSON.stringify(k)}:${canonique(v)}`)
      .join(",")}}`;
  }
  return JSON.stringify(valeur);
}

export async function empreinteDe(contenu: object): Promise<string> {
  const octets = new TextEncoder().encode(canonique(contenu));
  const hash = await crypto.subtle.digest("SHA-256", octets);
  return Array.from(new Uint8Array(hash), (o) =>
    o.toString(16).padStart(2, "0"),
  ).join("");
}

export async function creerAccord(
  ressources: Ressource[],
  declaration: Declaration,
  maintenant: Date,
): Promise<Accord> {
  const horodatage = maintenant.toISOString();
  const contenu = {
    version: 1 as const,
    numero: `DEMO-${horodatage.slice(0, 10).replaceAll("-", "")}-${horodatage.slice(11, 19).replaceAll(":", "")}`,
    horodatage,
    statut: "demonstration" as const,
    ressources: ressources.map(({ id, titre, date, source }) => ({
      id,
      titre,
      date,
      source,
    })),
    declaration,
    conditions: CONDITIONS,
    prixEstime: calculerPrix(
      ressources.length,
      declaration,
      declaration.questionsEstimees,
    ),
  };
  return { ...contenu, empreinte: await empreinteDe(contenu) };
}

export async function accordIntact(accord: Accord): Promise<boolean> {
  const { empreinte, ...contenu } = accord;
  return empreinte === (await empreinteDe(contenu));
}
