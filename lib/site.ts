export const SITE = "https://www.timewalk.studio";
export const ADRESSE = "6 rue Pierre Mouillard, 75020 Paris";
/* Comptes sociaux. Un compte sans adresse n’est pas affiché. */
export const LINKEDIN = "https://www.linkedin.com/company/112672860/";
export const FACEBOOK = "https://www.facebook.com/profile.php?id=61597805537868";
export const INSTAGRAM = "https://www.instagram.com/timewalk.studio.paris20/";
export const TARIF = "19,90 €";

export const MENU = [
  ["/collection", "Collection"],
  ["/films", "Films"],
  ["/academy", "Academy"],
  ["/innovation", "Innovation"],
  ["/actu-tech", "Actu Tech"],
  ["/annonces", "Annonces"],
  ["/offres", "Offres"],
  ["/studio", "Studio Ferber"],
] as const;

export const FILMS = [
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
    id: "dossier-bleu",
    titre: "Le Dossier Bleu",
    video: "N1kdx8BIfcY",
    debut: 0,
    image: "/films/dossier-bleu.jpg",
    alt: "Des experts débattent autour d’une table et d’un dossier bleu, devant un amphithéâtre",
    pour: "Pour l’AFDIT",
    texte:
      "Le film d’annonce des Assises du droit du numérique 2026, organisées le 9 octobre à l’Université Paris Cité.",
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
    debut: "2027-04-12",
    fin: "2027-04-14",
    jours: "12, 13, 14",
    mois: "avril 2027",
    dates: "Du lundi 12 au mercredi 14 avril 2027",
    court: "12 au 14 avril 2027",
    note: "Pendant les vacances de printemps de la zone C, celle de Paris.",
  },
  {
    id: "ete",
    debut: "2027-06-29",
    fin: "2027-07-01",
    jours: "29, 30, 1er",
    mois: "juin et juillet 2027",
    dates: "Du mardi 29 juin au jeudi 1er juillet 2027",
    court: "29 juin au 1er juillet 2027",
    note: "Même programme, sur trois jours.",
  },
  {
    id: "automne",
    debut: "2027-11-02",
    fin: "2027-11-04",
    jours: "2, 3, 4",
    mois: "novembre 2027",
    dates: "Du mardi 2 au jeudi 4 novembre 2027",
    court: "2 au 4 novembre 2027",
    note: "Même programme, avec les outils disponibles à cette date.",
  },
] as const;

export const FERBER = "https://www.capitaine-ferber.com";
