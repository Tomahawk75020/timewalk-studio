import type { Passage, Reponse, Ressource } from "./types";

/*
 * Agent sans modèle génératif : il retrouve un passage et le cite tel quel.
 * Un modèle pourra reformuler plus tard, à partir du passage choisi ici.
 */

const VIDES = new Set(
  "a ai as au aux avec avez ce ces cela comme comment dans de des dire dites du elle en es est et etait etes eu il ils j je l la le les leur lui ma mais me mes mon ne nos notre nous on ont ou par pas pensez pense penser pour pourquoi qu que quel quelle quelles quels qui quoi sa se ses si son sont sur ta te tes ton tu un une victor hugo vos votre vous y avis parlez parler".split(
    " ",
  ),
);

/* Mots trop courants pour désigner un sujet à eux seuls. */
const FAIBLES = new Set(
  "moi soi vie lecteur jean femme force image role france roman social air combat technique peuple nation machine retour ame joie courage".split(
    " ",
  ),
);

const ANACHRONISMES =
  /\b(cinema|films?|televisions?|tele|radio|internet|web|ordinateurs?|smartphones?|telephones?|portable|ia|intelligence artificielle|chatgpt|gemini|robots?|algorithmes?|reseaux? sociaux|tiktok|instagram|voitures?|avions?|nucleaire|guerres? mondiales?|union europeenne|euro|macron|le pen|melenchon|trump|poutine|ukraine|gaza|covid|rechauffement|climatique|aujourd hui|actualite|actuel|actuelle|presidentielles?)\b/;

export function normaliser(texte: string): string {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/etats?[\s-]+unis/g, "etats-unis")
    .replace(/[^a-z0-9-]+/g, " ")
    .trim();
}

const racine = (mot: string) =>
  mot.length > 4 ? mot.replace(/(aux|s|x)$/, (f) => (f === "aux" ? "al" : "")) : mot;

function motsUtiles(question: string): Set<string> {
  return new Set(
    normaliser(question)
      .split(" ")
      .filter((m) => m && !VIDES.has(m))
      .map(racine),
  );
}

type Candidat = {
  ressource: Ressource;
  passage: Passage;
  score: number;
  mots: string[];
};

function classer(question: string, catalogue: Ressource[]): Candidat[] {
  const mots = motsUtiles(question);
  return catalogue
    .flatMap((ressource) =>
      ressource.passages.map((passage) => {
        const trouves = [...new Set(passage.motsCles.map(racine))].filter((m) =>
          mots.has(m),
        );
        const score = trouves.reduce((s, m) => s + (FAIBLES.has(m) ? 0.5 : 1), 0);
        return { ressource, passage, score, mots: trouves };
      }),
    )
    .filter((c) => c.score >= 1)
    .sort((a, b) => b.score - a.score);
}

export function repondre(
  question: string,
  options: {
    catalogue: Ressource[];
    autorises: string[];
    anneeLimite: number;
    dejaCites?: string[];
  },
): Reponse {
  const { catalogue, autorises, anneeLimite, dejaCites = [] } = options;
  const texte = normaliser(question);

  const annees = (texte.match(/\b(1[0-9]{3}|2[0-9]{3})\b/g) ?? []).map(Number);
  const tropTard = annees.find((a) => a > anneeLimite);
  const mot = texte.match(ANACHRONISMES)?.[0];
  if (tropTard || mot) {
    return {
      statut: "anachronisme",
      explication: tropTard
        ? `La question porte sur ${tropTard}, après l'année choisie (${anneeLimite}). L'agent s'arrête là.`
        : "La question renvoie à une réalité que Victor Hugo n'a pas connue ou à un débat actuel. L'agent ne lui prête pas d'avis.",
    };
  }

  /*
   * Seuls les passages les plus pertinents du catalogue comptent. Un texte
   * autorisé mais plus éloigné du sujet ne remplace pas celui qui manque.
   */
  const candidats = classer(question, catalogue);
  const meilleurs = candidats.filter((c) => c.score === candidats[0].score);
  const datables = meilleurs.filter((c) => c.ressource.annee <= anneeLimite);
  const citables = datables.filter((c) => autorises.includes(c.ressource.id));

  if (citables.length) {
    /* À pertinence égale, préférer un passage qui n'a pas encore été cité. */
    const choix =
      citables.find((c) => !dejaCites.includes(c.passage.id)) ?? citables[0];
    return {
      statut: "source",
      ressource: choix.ressource,
      passage: choix.passage,
      explication: `Mots reconnus : ${choix.mots.join(", ")}. Passages du catalogue traitant le sujet : ${candidats.length}. Texte cité sans modification.`,
    };
  }
  if (datables.length) {
    return {
      statut: "non-autorise",
      ressource: datables[0].ressource,
      explication:
        "Un texte du catalogue traite ce sujet, mais il ne figure pas dans votre accord. L'agent ne peut pas le citer.",
    };
  }
  if (meilleurs.length) {
    return {
      statut: "hors-date",
      ressource: meilleurs[0].ressource,
      explication: `Le texte qui répond à cette question est postérieur à ${anneeLimite}.`,
    };
  }
  return {
    statut: "silence",
    explication:
      "Aucun passage du catalogue ne répond à cette question. L'agent préfère se taire.",
  };
}
