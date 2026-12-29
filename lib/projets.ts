/* Les projets d'innovation, dans l'ordre : la recherche, les droits, le lieu.
   « contact » est la clé utilisée par le formulaire. */
export const LISTE_PROJETS = [
  {
    slug: "avatars-realistes",
    contact: "avatars-realistes",
    titre: "Des avatars plus réalistes",
    etat: "Programme de recherche en préparation",
    chapo: "Un programme préparé avec l’Institut Arts et Métiers de Laval (ENSAM) pour créer des avatars 2D et 3D aussi crédibles que possible.",
    role: "La recherche",
    apport: "Rendre crédible un avatar 2D ou 3D : son visage, sa voix, ses gestes et sa façon d’écouter.",
  },
  {
    slug: "legal-creative-x",
    contact: "legal-creative-x",
    titre: "Legal Creative X",
    etat: "En développement, prototype en ligne",
    chapo: "Un programme de recherche pour que chaque œuvre utilisée par une IA garde la trace de ses droits, et que ses auteurs soient payés.",
    role: "Les droits",
    apport: "Enregistrer ce que chaque auteur ou interprète autorise, suivre les usages et calculer ce qui lui revient.",
  },
  {
    slug: "conservatoire-des-interpretes",
    contact: "conservatoire",
    titre: "Le Conservatoire des interprètes",
    etat: "En préfiguration",
    chapo: "Un lieu où comédiens, danseurs et musiciens déposent leur travail et fixent les règles de sa transmission, y compris par l’IA.",
    role: "Le lieu",
    apport: "Accueillir le travail des interprètes et, avec leur accord, le transmettre par des avatars 2D et 3D.",
  },
] as const;
