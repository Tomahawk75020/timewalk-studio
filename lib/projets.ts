/* Les projets collectifs. « contact » est la clé utilisée par le formulaire. */
export const LISTE_PROJETS = [
  {
    slug: "conservatoire-des-interpretes",
    contact: "conservatoire",
    titre: "Le Conservatoire des interprètes",
    etat: "En préfiguration",
    chapo: "Un lieu où comédiens, danseurs et musiciens déposent leur travail et fixent les règles de sa transmission, y compris par l’IA.",
  },
  {
    slug: "legal-creative-x",
    contact: "legal-creative-x",
    titre: "Legal Creative X",
    etat: "En développement, prototype en ligne",
    chapo: "Un programme de recherche pour que chaque œuvre utilisée par une IA garde la trace de ses droits, et que ses auteurs soient payés.",
  },
] as const;
