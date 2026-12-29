import { ANNONCES, STAGE } from "./annonces";
import { FIGURES } from "./collection";
import { SESSIONS } from "./site";

/* Champs partagés entre les pages et la route d'envoi. */
export type Champ = {
  nom: string;
  libelle: string;
  /** « choix » affiche des boutons, « select » une liste déroulante. */
  type: "text" | "email" | "choix" | "select" | "textarea";
  choix?: readonly string[];
  requis?: boolean;
  max: number;
  auto?: string;
  aide?: string;
  /** Le champ n'apparaît que si un autre champ a l'une de ces valeurs. */
  si?: [champ: string, valeurs: string[]];
};
export type Valeurs = Record<string, string>;

const NOM: Champ = { nom: "nom", libelle: "Votre nom", type: "text", requis: true, max: 120, auto: "name" };
const COURRIEL: Champ = { nom: "courriel", libelle: "Votre adresse e-mail", type: "email", requis: true, max: 200, auto: "email" };
export const AUTRE_FIGURE = "Un autre personnage";
const AVATAR = "Un avatar 2D ou 3D";
const NOMS = FIGURES.map((f) => f.nom);

/* Les clés servent dans les liens : /contact?sujet=source&figure=curie */
export const SUJETS = {
  source: "Transmettre une source",
  coediteur: "Devenir co-éditeur",
  production: "Décrire un projet à produire",
  tournage: "Tourner au Studio Ferber",
  projet: "Rejoindre un projet",
  annonce: "Répondre à une annonce",
  investir: "Coproduire ou investir",
  scolaire: "Un projet scolaire",
  presse: "Presse",
  autre: "Autre demande",
} as const;
export const PROJETS = {
  conservatoire: "Le Conservatoire des interprètes",
  "legal-creative-x": "Legal Creative X",
  "avatars-realistes": "Des avatars plus réalistes",
} as const;
const S = SUJETS;
const ANNONCE = ANNONCES.map((a) => a.court);
const LE_STAGE = ANNONCES.filter((a) => a.slug === STAGE).map((a) => a.court);
const LES_APPELS = ANNONCE.filter((a) => !LE_STAGE.includes(a));
const sujet = (...v: string[]): Champ["si"] => ["sujet", v];

export const FORMULAIRES = {
  ouverture: {
    titre: "Liste d’ouverture",
    bouton: "Me prévenir de l’ouverture",
    merci: "Vous êtes sur la liste. Nous vous écrirons à l’ouverture des abonnements.",
    usage: "Votre adresse sert uniquement à vous prévenir de l’ouverture. Vous ne payez rien et vous ne vous engagez à rien.",
    champs: [
      COURRIEL,
      { nom: "figure", libelle: "Avec qui voulez-vous parler en premier ?", type: "select", requis: true, max: 60, choix: NOMS },
    ] as Champ[],
  },
  academy: {
    titre: "Academy",
    bouton: "Demander une place",
    merci: "Votre demande est envoyée. Nous vous répondrons par e-mail avec le tarif et les modalités.",
    usage: "Ces informations servent uniquement à traiter votre demande.",
    champs: [
      { nom: "session", libelle: "La session qui vous intéresse", type: "choix", requis: true, max: 60, choix: SESSIONS.map((s) => s.court) },
      {
        nom: "profil",
        libelle: "Le ou la stagiaire est",
        type: "select",
        requis: true,
        max: 80,
        choix: ["Lycéen ou lycéenne", "Étudiant ou étudiante", "Professionnel ou professionnelle", "Je représente un établissement"],
      },
      { nom: "age", libelle: "Âge au moment du stage", type: "text", requis: true, max: 20, si: ["profil", ["Lycéen ou lycéenne"]], aide: "Pour un mineur, la demande est faite par un parent." },
      { nom: "etablissement", libelle: "Établissement et ville", type: "text", requis: true, max: 160, si: ["profil", ["Je représente un établissement"]] },
      { nom: "effectif", libelle: "Nombre de participants envisagé", type: "text", max: 40, si: ["profil", ["Je représente un établissement"]] },
      NOM,
      COURRIEL,
      { nom: "message", libelle: "Votre projet ou vos questions (facultatif)", type: "textarea", max: 5000 },
    ] as Champ[],
  },
  contact: {
    titre: "Message",
    bouton: "Envoyer",
    merci: "Votre message est envoyé. Nous vous répondrons par e-mail.",
    usage: "Ces informations servent uniquement à traiter votre message.",
    champs: [
      { nom: "sujet", libelle: "Vous souhaitez", type: "choix", requis: true, max: 80, choix: Object.values(S) },

      { nom: "figure", libelle: "Pour quel personnage ?", type: "select", requis: true, max: 60, choix: [...NOMS, AUTRE_FIGURE], si: sujet(S.source, S.coediteur) },
      { nom: "autre", libelle: "Lequel ?", type: "text", requis: true, max: 120, si: ["figure", [AUTRE_FIGURE]] },
      { nom: "nature", libelle: "Ce que vous avez trouvé", type: "select", requis: true, max: 80, si: sujet(S.source), choix: ["Un livre ou un article", "Une lettre ou un manuscrit", "Une photographie ou un portrait", "Un enregistrement ou un film", "Un souvenir de famille", "Autre chose"] },
      { nom: "reference", libelle: "La référence", type: "text", requis: true, max: 400, si: sujet(S.source), aide: "Titre, auteur, date, lieu de conservation ou cote, selon ce que vous avez." },
      { nom: "lien", libelle: "Un lien vers le document (facultatif)", type: "text", max: 400, si: sujet(S.source) },
      { nom: "droits", libelle: "À qui appartiennent les droits ?", type: "select", requis: true, max: 80, si: sujet(S.source), choix: ["Domaine public", "À moi ou à ma famille", "À quelqu’un d’autre", "Je ne sais pas"] },

      { nom: "profil", libelle: "Vous êtes", type: "select", requis: true, max: 80, si: sujet(S.coediteur), choix: ["Historien ou historienne", "Chercheur ou chercheuse", "Enseignant ou enseignante", "Bibliothécaire ou archiviste", "Descendant ou ayant droit", "Passionné ou passionnée"] },
      { nom: "parcours", libelle: "Vos travaux sur ce personnage", type: "textarea", requis: true, max: 3000, si: sujet(S.coediteur), aide: "Publications, recherches, conférences, site personnel ou des années de lecture." },

      { nom: "metier", libelle: "Votre projet", type: "select", requis: true, max: 80, si: sujet(S.production), choix: ["Un film ou des formats courts", AVATAR, "Des effets visuels", "Une expérience immersive", "Un cadre juridique ou un partage de recettes", "Je ne sais pas encore"] },
      { nom: "personne", libelle: "Qui serait représenté ?", type: "select", requis: true, max: 80, si: ["metier", [AVATAR]], choix: ["Moi-même", "Une autre personne vivante", "Un personnage historique", "Un personnage inventé"], aide: "Pour une personne vivante, nous demandons son accord écrit avant de commencer." },
      { nom: "tournage", libelle: "Que voulez-vous tourner ?", type: "choix", requis: true, max: 80, si: sujet(S.tournage), choix: ["Une interview", "Une émission", "Un podcast", "Un film ou un clip", "Autre chose"] },
      { nom: "dates", libelle: "Dates et durée souhaitées", type: "text", requis: true, max: 160, si: sujet(S.tournage), aide: "Par exemple : une demi-journée, première quinzaine de mars." },
      { nom: "equipe", libelle: "Nombre de personnes sur place (facultatif)", type: "text", max: 60, si: sujet(S.tournage) },
      { nom: "projet", libelle: "Quel projet ?", type: "choix", requis: true, max: 80, si: sujet(S.projet), choix: Object.values(PROJETS) },
      { nom: "annonce", libelle: "Quelle annonce ?", type: "select", requis: true, max: 80, si: sujet(S.annonce), choix: ANNONCE },
      { nom: "portfolio", libelle: "Un lien vers votre portfolio ou votre showreel", type: "text", requis: true, max: 400, si: ["annonce", LE_STAGE] },
      { nom: "cv", libelle: "Un lien vers votre CV", type: "text", requis: true, max: 400, si: ["annonce", LE_STAGE], aide: "Drive, Dropbox ou LinkedIn. Vérifiez que le lien s’ouvre sans mot de passe." },
      { nom: "formation", libelle: "Votre école, votre niveau et vos dates de stage", type: "text", requis: true, max: 200, si: ["annonce", LE_STAGE] },
      { nom: "fonction", libelle: "Votre métier ou votre fonction", type: "text", requis: true, max: 160, si: ["annonce", LES_APPELS] },
      { nom: "structure", libelle: "Votre établissement ou votre organisation (facultatif)", type: "text", max: 160, auto: "organization", si: ["annonce", LES_APPELS] },
      { nom: "apport", libelle: "Votre démarche", type: "select", requis: true, max: 80, si: sujet(S.investir), choix: ["Investir dans la société", "Coproduire un avatar", "Coproduire un film", "Mécénat"] },
      { nom: "etablissement", libelle: "Établissement et ville", type: "text", requis: true, max: 160, si: sujet(S.scolaire) },
      { nom: "media", libelle: "Votre média", type: "text", requis: true, max: 160, si: sujet(S.presse) },
      { nom: "organisation", libelle: "Votre organisation (facultatif)", type: "text", max: 160, auto: "organization", si: sujet(S.production, S.tournage, S.projet, S.investir) },
      { nom: "delai", libelle: "Votre échéance (facultatif)", type: "text", max: 120, si: sujet(S.production, S.presse) },
      { nom: "budget", libelle: "Votre budget (facultatif)", type: "select", max: 60, si: sujet(S.production), choix: ["Moins de 2 000 €", "De 2 000 à 5 000 €", "De 5 000 à 10 000 €", "Plus de 10 000 €", "À définir ensemble"] },

      { nom: "message", libelle: "Un commentaire (facultatif)", type: "textarea", max: 5000, si: sujet(S.source, S.coediteur) },
      { nom: "message", libelle: "Décrivez votre projet", type: "textarea", requis: true, max: 5000, si: sujet(S.production, S.tournage), aide: "Ce que vous voulez montrer, à qui, et où ce sera diffusé." },
      { nom: "message", libelle: "Votre message", type: "textarea", requis: true, max: 5000, si: sujet(S.projet, S.annonce, S.investir, S.scolaire, S.presse, S.autre) },
      { ...NOM, si: sujet(...Object.values(S)) },
      { ...COURRIEL, si: sujet(...Object.values(S)) },
    ] as Champ[],
  },
};
export type NomFormulaire = keyof typeof FORMULAIRES;

/* Un champ conditionnel suit aussi la visibilité de celui dont il dépend. */
export const visibles = (nom: NomFormulaire, v: Record<string, unknown>) => {
  const vus = new Set<string>();
  return FORMULAIRES[nom].champs.filter((c) => {
    const vu = !c.si || (vus.has(c.si[0]) && c.si[1].includes(String(v[c.si[0]] ?? "")));
    if (vu) vus.add(c.nom);
    return vu;
  });
};

/** Objet et texte du message, pour l'envoi par e-mail comme pour la copie. */
export function rediger(nom: NomFormulaire, v: Valeurs) {
  const objet = [v.sujet ?? v.session, v.figure ?? v.annonce ?? v.projet ?? v.metier ?? v.tournage ?? v.profil, v.nom ?? v.courriel].filter(Boolean).join(", ");
  return {
    objet: `[${FORMULAIRES[nom].titre}] ${objet}`,
    texte: visibles(nom, v).filter((c) => v[c.nom]).map((c) => `${c.libelle.replace(/ \(facultatif\)| \?$/, "")} :\n${v[c.nom]}`).join("\n\n"),
  };
}
