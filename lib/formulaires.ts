import { FIGURES } from "./collection";

/* Champs partagés entre les pages et la route d'envoi. */
export type Champ = {
  nom: string;
  libelle: string;
  type: "text" | "email" | "select" | "textarea";
  choix?: string[];
  requis?: boolean;
  max: number;
  auto?: string;
};

const NOM: Champ = { nom: "nom", libelle: "Votre nom", type: "text", requis: true, max: 120, auto: "name" };
const COURRIEL: Champ = { nom: "courriel", libelle: "Votre adresse e-mail", type: "email", requis: true, max: 200, auto: "email" };

export const FORMULAIRES = {
  ouverture: {
    titre: "Liste d’ouverture",
    bouton: "Me prévenir de l’ouverture",
    merci: "Vous êtes sur la liste. Nous vous écrirons à l’ouverture des abonnements.",
    usage: "Votre adresse sert uniquement à vous prévenir de l’ouverture. Vous ne payez rien et vous ne vous engagez à rien.",
    champs: [
      COURRIEL,
      {
        nom: "figure",
        libelle: "Avec qui voulez-vous parler en premier ?",
        type: "select",
        requis: true,
        max: 60,
        choix: FIGURES.map((f) => f.nom),
      },
    ] as Champ[],
  },
  academy: {
    titre: "Academy",
    bouton: "Demander une place",
    merci: "Votre demande est envoyée. Nous vous répondrons par e-mail avec le tarif et les modalités.",
    usage: "Ces informations servent uniquement à traiter votre demande.",
    champs: [
      NOM,
      COURRIEL,
      {
        nom: "profil",
        libelle: "Le ou la stagiaire est",
        type: "select",
        requis: true,
        max: 80,
        choix: ["Lycéen ou lycéenne", "Étudiant ou étudiante", "Professionnel ou professionnelle", "Je représente un établissement"],
      },
      { nom: "message", libelle: "Votre projet ou vos questions (facultatif)", type: "textarea", max: 5000 },
    ] as Champ[],
  },
  contact: {
    titre: "Message",
    bouton: "Envoyer",
    merci: "Votre message est envoyé. Nous vous répondrons par e-mail.",
    usage: "Ces informations servent uniquement à traiter votre message.",
    champs: [
      NOM,
      COURRIEL,
      {
        nom: "sujet",
        libelle: "Sujet",
        type: "select",
        requis: true,
        max: 80,
        choix: [
          "Un film ou un pack",
          "Un avatar sur mesure",
          "Une coproduction",
          "Investir dans Timewalk",
          "Un projet scolaire",
          "Presse",
          "Autre",
        ],
      },
      { nom: "message", libelle: "Votre message", type: "textarea", requis: true, max: 5000 },
    ] as Champ[],
  },
};
export type NomFormulaire = keyof typeof FORMULAIRES;
