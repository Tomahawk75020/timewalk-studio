export const SITE = "https://www.timewalk.studio";
export const ADRESSE = "6 rue Pierre Mouillard, 75020 Paris";
/* Comptes sociaux. Coller ici l’adresse publique de la page Facebook : le lien apparaîtra partout sur le site. */
export const LINKEDIN = "https://www.linkedin.com/company/112672860/";
export const FACEBOOK = "";
export const TARIF = "19,90 €";

export const MENU = [
  ["/collection", "Collection"],
  ["/films", "Films"],
  ["/academy", "Academy"],
  ["/projets", "Projets"],
  ["/actu-tech", "Actu Tech"],
  ["/offres", "Offres"],
  ["/studio", "Studio Ferber"],
] as const;

export const FILMS = [
  {
    id: "adopte-un-assistant",
    titre: "Adopte un assistant",
    video: "C_iD10SeKWs",
    debut: 0,
    image: "/films/adopte-un-assistant.jpg",
    alt: "Carton du film : 50 assistants IA cherchent leur avocat. Et si c’était vous ?",
    pour: "Pour l’ACE, avec le Legal Data Space",
    texte:
      "Une rencontre au bord de la mer pour présenter les cinquante assistants IA du Legal Data Space. Le film a été entièrement généré, et son générique le dit.",
    date: "Septembre 2026",
  },
  {
    id: "ai-is-law",
    titre: "AI is Law, la troisième voie",
    video: "-I2zrARNpbc",
    debut: 14,
    image: "/films/ai-is-law.jpg",
    alt: "Carton de fin du film AI is Law, produit par Timewalk Studio",
    pour: "Pour le consortium AI is Law",
    texte:
      "Comment l’Europe peut se servir du droit pour organiser l’IA qu’elle développe. Le film existe en français et en anglais. La version courte est présentée ici en anglais.",
    date: "2026",
  },
  {
    id: "phenix-league",
    titre: "Phenix League",
    video: "ucRnxFfTxDk",
    debut: 63,
    image: "/films/phenix-league.jpg",
    alt: "Une héroïne de la Phenix League, les bras ouverts, dans un hall de marbre",
    pour: "Pour la Phenix League",
    texte:
      "Le film de lancement d’une alliance entre le droit et la tech, avec une galerie de personnages créés pour l’occasion.",
    date: "",
  },
] as const;

/* Sessions de l'Academy. Le formulaire et l'accueil suivent cette liste. */
export const SESSIONS = [
  {
    id: "printemps",
    jours: "12, 13, 14",
    mois: "avril 2027",
    dates: "Du lundi 12 au mercredi 14 avril 2027",
    court: "12 au 14 avril 2027",
    note: "Pendant les vacances de printemps de la zone C, celle de Paris.",
  },
  {
    id: "automne",
    jours: "11, 12, 13",
    mois: "novembre 2027",
    dates: "Du 11 au 13 novembre 2027",
    court: "11 au 13 novembre 2027",
    note: "Mêmes contenus, avec les outils disponibles à cette date.",
  },
] as const;

export const FERBER = "https://www.capitaine-ferber.com";
