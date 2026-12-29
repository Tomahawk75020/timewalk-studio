/* Annonces publiées sous /annonces. Une annonce = une page, une image et une image de partage
   (public/annonces/<slug>.jpg et <slug>-partage.jpg). L'ordre est celui de la rubrique. */
export type Annonce = {
  slug: string;
  /** Libellé du formulaire de contact. */
  court: string;
  titre: string;
  etat: string;
  chapo: string;
  alt: string;
  /** Mention obligatoire quand l'image a été créée ou retouchée avec l'IA. */
  mention?: string;
  faits: [string, string][];
  corps: { h: string; p?: string; l?: string[] }[];
  /** Lien d'action, le formulaire « Répondre à une annonce » par défaut. */
  action?: { href: string; texte: string }[];
};

export const TOKENISATION = "https://tomahawk.legal/prestations/tokenisation-actifs";
export const PUBLIEES = "2026-12-29";
export const STAGE = "stage-avatars-2d-ia";
const TOKENS = "En tokens, selon la part fixée par contrat";

export const ANNONCES: Annonce[] = [
  {
    slug: STAGE,
    court: "Stage, avatars 2D et production IA",
    titre: "Stage : création d’avatars 2D et production IA (H/F)",
    etat: "Dès janvier 2027",
    chapo: "Nous cherchons un ou une stagiaire pour fabriquer nos premiers avatars de figures historiques, du portrait de départ aux séquences prêtes pour le web.",
    alt: "Le portrait photographique de Victor Hugo, dont la moitié droite se transforme en points",
    faits: [
      ["Contrat", "Stage conventionné, de 2 à 6 mois selon le profil"],
      ["Démarrage", "Dès que possible, en janvier 2027"],
      ["Lieu", "Studio Ferber, Paris 20e, en présentiel ou en hybride"],
      ["Gratification", "Gratification légale de stage et prise en charge partielle des transports, selon la réglementation"],
    ],
    corps: [
      { h: "Le studio", p: "Timewalk Studio est un studio de création IA installé au Studio Ferber. Nous préparons vingt-trois avatars de figures historiques, chacun appuyé sur des textes identifiés du domaine public. La production commence avec Victor Hugo." },
      { h: "Vos missions", l: [
        "Créer les portraits de départ, à partir de documents d’époque : lumière en clair-obscur, cadrage en buste, costumes et décors justes.",
        "Animer ces portraits : boucles d’écoute, prises de parole synchronisées, transitions.",
        "Préparer les ambiances sonores, intégrer les voix et monter des vidéos courtes pour le site, LinkedIn et nos partenaires.",
        "Exporter des fichiers légers pour le web, suivre la charte graphique et noter la source de chaque élément.",
      ] },
      { h: "Votre profil", l: [
        "Vous suivez une formation en animation, design graphique, cinéma, audiovisuel, multimédia ou création numérique, de bac+2 à bac+5.",
        "Vous aimez l’image soignée, le cinéma et le patrimoine.",
        "Vous utilisez déjà des outils d’IA générative, ou vous voulez les apprendre. Nous travaillons avec les outils de Google et un logiciel de montage comme Premiere, DaVinci Resolve ou After Effects.",
        "Vous savez suivre un brief et documenter vos sources.",
        "Des notions de prompt, d’intégration web ou de son sont un plus.",
      ] },
      { h: "Ce que vous trouverez ici", p: "Des licences professionnelles pour expérimenter, des réalisations mises en ligne pendant le stage et une équipe où se croisent la création, la technique et le droit d’auteur." },
      { h: "Pour postuler", p: "Envoyez un lien vers votre portfolio ou votre showreel, un lien vers votre CV et quelques lignes sur vous. Des essais réalisés avec l’IA conviennent aussi." },
    ],
  },
  {
    slug: "co-editeurs-sources",
    court: "Co-éditeurs et chercheurs de sources",
    titre: "Appel aux co-éditeurs et aux chercheurs de sources",
    etat: "Ouvert en continu",
    chapo: "Marie Curie, Continsouza, Louise Dupin : chaque figure de la collection a besoin de personnes qui connaissent ses textes et ses archives.",
    alt: "Marie Curie, reliée à trois repères : sa thèse en 1903, sa conférence Nobel en 1911, son livre sur Pierre Curie en 1923",
    faits: [
      ["Pour qui", "Historiens, archivistes, bibliothécaires, enseignants, sociétés savantes, héritiers et fondations"],
      ["Contrepartie", TOKENS],
      ["Calendrier", "Ouvert en continu"],
    ],
    corps: [
      { h: "Votre rôle", l: [
        "Rassembler les textes, les images et les sons du domaine public ou sous licence, et repérer les éditions de référence.",
        "Vérifier l’exactitude historique des parcours pédagogiques.",
        "Dire ce que l’avatar peut restituer, et ce qu’il doit laisser de côté.",
      ] },
      { h: "Ce que reçoit un co-éditeur", p: "Votre nom figure sur la fiche de l’œuvre. Votre apport est enregistré avec le Legal Data Space, et votre part est calculée en fonction de ce que vous avez apporté au corpus." },
      { h: "Par où commencer", p: "Une seule référence suffit pour nous écrire : une lettre, une cote d’archives, une photographie de famille. La page Collection indique ce que nous cherchons pour chaque personnage." },
    ],
    action: [
      { href: "/contact?sujet=coediteur", texte: "Devenir co-éditeur" },
      { href: "/contact?sujet=source", texte: "Transmettre une source" },
    ],
  },
  {
    slug: "lycees-enseignants",
    court: "Classes pilotes, Espace Lycéens",
    titre: "Des classes pilotes pour l’Espace Lycéens",
    etat: "À partir de janvier 2027",
    chapo: "Nous ouvrons l’Espace Lycéens à des classes qui voudront l’essayer, le critiquer et nous aider à construire les supports de cours.",
    alt: "Émile Zola, entouré de questions d’élèves : pourquoi avoir écrit J’accuse, aviez-vous peur du procès, qui vous a répondu",
    faits: [
      ["Pour qui", "Lycées généraux, technologiques et professionnels ; professeurs de lettres, de philosophie, d’histoire et de sciences"],
      ["Contrepartie", "Les contributions pédagogiques sont rémunérées en tokens, selon la part fixée par contrat"],
      ["Calendrier", "Lancement en janvier 2027"],
    ],
    corps: [
      { h: "Le principe", p: "Les élèves dialoguent avec un corpus d’œuvres du domaine public. Le démonstrateur Victor Hugo répond déjà par écrit et cite ses sources. Les avatars animés viendront ensuite, avec la même règle : s’en tenir aux textes." },
      { h: "Ce que nous préparons ensemble", l: [
        "Des retours d’usage, recueillis en classe.",
        "Des grilles de questions qui aident les élèves à relancer et à vérifier une réponse.",
        "Des supports pédagogiques prêts à l’emploi.",
      ] },
      { h: "Pour participer", p: "Indiquez-nous votre établissement, le niveau de la classe et l’œuvre que vous étudiez cette année." },
    ],
  },
  {
    slug: "droits-et-tokens",
    court: "Juristes, ayants droit et institutions",
    titre: "Appel aux juristes, aux ayants droit et aux institutions",
    etat: "Chantier ouvert",
    chapo: "Comment suivre chaque source, recueillir un accord et répartir les recettes d’un avatar ? Nous cherchons des partenaires pour mettre ces règles à l’épreuve.",
    alt: "Honoré de Balzac, à côté d’une barre divisée en trois parts : contenus, coûts techniques, service",
    faits: [
      ["Pour qui", "Cabinets en propriété intellectuelle, sociétés de gestion collective, musées, fondations et plateformes d’archives"],
      ["Contrepartie", TOKENS],
      ["Avec", "Le Legal Data Space et Tomahawk.legal"],
    ],
    corps: [
      { h: "Le chantier", p: "Nous développons un outil de gestion des droits qui suit une source depuis la déclaration d’usage jusqu’à l’accord archivé. Le prix payé par le public se divise ensuite en trois postes : la rémunération des contenus, les coûts techniques et le service." },
      { h: "Comment y contribuer", l: [
        "Rejoindre nos groupes de travail juridiques.",
        "Examiner nos modèles de licence, y compris la façon dont un ayant droit donne ou retire son accord.",
        "Ouvrir un fonds d’archives protégées à un usage encadré et rémunéré.",
      ] },
    ],
  },
  {
    slug: "createurs-studio-ferber",
    court: "Créateurs, voix et techniciens au Studio Ferber",
    titre: "Image, voix et cinéma : créer au Studio Ferber",
    etat: "À partir de janvier 2027",
    chapo: "Nous invitons des artistes, des comédiens et des techniciens à travailler avec nous au Studio Ferber, sur des films et des avatars créés avec l’IA.",
    alt: "Une caméra devant l’enseigne du Studio Ferber, traversée par une onde sonore",
    mention: "Image réalisée avec l’IA.",
    faits: [
      ["Pour qui", "Réalisateurs, comédiens voix, ingénieurs du son, artistes 2D et 3D, prompt designers"],
      ["Contrepartie", "En tokens ou selon un modèle mixte, fixé par contrat pour chaque production"],
      ["Lieu", "Studio Ferber, Paris 20e"],
    ],
    corps: [
      { h: "Comédiens et techniciens du son", p: "Nous enregistrons des voix en studio. Une voix n’est clonée qu’avec l’accord écrit de la personne, qui précise les usages permis et ce qu’ils lui rapportent." },
      { h: "Artistes visuels", p: "Boucles d’animation, films sur le patrimoine, projets culturels ou immobiliers en immersion : nous cherchons des regards et des styles différents du nôtre." },
      { h: "Cinéma", p: "Documentaires et biopics autour des figures de la collection se préparent avec notre label, Les Productions du Capitaine Ferber." },
    ],
  },
  {
    slug: "recherche-europe",
    court: "Partenaires de recherche européens",
    titre: "Appel aux partenaires de recherche européens",
    etat: "Priorité du premier trimestre 2027",
    chapo: "Nous préparons un projet européen sur les nouvelles formes de médiation culturelle et nous cherchons des laboratoires, des studios et des éditeurs pour y travailler.",
    alt: "Un buste de Jules César dessiné en points, pris dans une sphère de lignes",
    faits: [
      ["Pour qui", "Laboratoires universitaires, studios de réalité virtuelle, éditeurs de contenus pédagogiques, partenaires européens"],
      ["Contrepartie", "En tokens pour les outils mis en commun, selon la part fixée par contrat"],
      ["Calendrier", "Premier trimestre 2027"],
    ],
    corps: [
      { h: "D’où nous partons", p: "Nous préparons un programme de recherche sur les avatars réalistes avec l’Institut Arts et Métiers de Laval (ENSAM)." },
      { h: "Ce que nous voulons développer", l: [
        "Des formats de médiation pour le web, la réalité virtuelle et l’hologramme.",
        "Des corpus et des agents conversationnels qui passent d’un pays et d’une plateforme à l’autre.",
        "Un partage des recettes qui fonctionne entre partenaires de plusieurs pays.",
      ] },
    ],
  },
  {
    slug: "formateurs-academy",
    court: "Formateurs de la Timewalk Academy",
    titre: "La Timewalk Academy cherche ses intervenants",
    etat: "Ouvert en continu",
    chapo: "Vous maîtrisez un métier de l’image, du son, du droit ou de la pédagogie ? Venez animer un atelier au Studio Ferber ou à distance.",
    alt: "L’entrée du Studio Ferber et les quatre thèmes des ateliers : avatars, corpus, droit, voix",
    mention: "Image retouchée avec l’IA, les panneaux Timewalk sont imaginés.",
    faits: [
      ["Pour qui", "Formateurs, enseignants, réalisateurs, créatifs, juristes, ingénieurs du son"],
      ["Contrepartie", "En tokens, sur chaque session et chaque support créé, selon la part fixée par contrat"],
      ["Lieu", "Studio Ferber, Paris 20e, et à distance"],
      ["Calendrier", "Premier et deuxième trimestres 2027"],
    ],
    corps: [
      { h: "Les ateliers à construire", l: [
        "Avatars 2D : direction artistique, génération d’images, boucles d’animation et montage pour le web.",
        "Corpus et pédagogie : choisir des sources du domaine public, écrire un parcours de questions, repérer les réponses inventées par l’IA.",
        "Droit et tokens : droits d’auteur, traçabilité des sources, transparence demandée par le règlement européen sur l’IA, partage des recettes.",
        "Son et voix : enregistrement en studio, consentement et clonage vocal.",
      ] },
      { h: "Votre rôle", p: "Vous concevez un module court, d’une demi-journée ou d’une journée, ou une masterclass. Vous l’animez devant des professionnels, des enseignants ou des étudiants, et vous validez les supports qui pourront resservir." },
    ],
  },
  {
    slug: "briques-technologiques",
    court: "Briques, modèles et infrastructures",
    titre: "Appel à briques technologiques",
    etat: "Ouvert en continu",
    chapo: "Logiciels, modèles, API, puissance de calcul : la plateforme Timewalk accueille des outils open source comme des solutions sous licence.",
    alt: "Réclame de 1924 pour le Pathé-Baby, avec les quatre lots de l’appel : voix et émotions, animation et 3D, dialogue et streaming, droits et traces",
    faits: [
      ["Pour qui", "Startups, laboratoires, développeurs open source, hébergeurs, éditeurs de modèles et studios de réalité virtuelle"],
      ["Contrepartie", "En tokens pour chaque outil intégré, selon la part fixée par contrat"],
      ["Calendrier", "Ouvert en continu"],
    ],
    corps: [
      { h: "Lot 1, voix et émotions", l: ["Clonage vocal avec consentement, réglage du timbre et du rythme de la parole.", "Reconnaissance et expression des émotions dans un dialogue."] },
      { h: "Lot 2, animation et 3D", l: ["Animation du visage et du corps à partir de la voix, avec des boucles d’écoute fluides.", "Passage de la 2D à la 3D, à la réalité virtuelle et à l’hologramme."] },
      { h: "Lot 3, dialogue et streaming", l: ["Agents qui répondent à partir d’un corpus sourcé, et capables de consulter des fonds numérisés comme Gallica.", "Enchaînement de séquences vidéo préparées à l’avance, avec un temps de chargement très court."] },
      { h: "Lot 4, droits et traçabilité", l: ["Suivi des sources, contrats de données, accord et retrait des ayants droit.", "Journal des échanges, pour répartir le prix entre les contenus, la technique et le service."] },
    ],
  },
  {
    slug: "historiens-ayants-droit",
    court: "Historiens référents et ayants droit",
    titre: "Appel aux historiens et aux ayants droit des 23 figures",
    etat: "Ouvert en continu",
    chapo: "À quoi ressemblait la voix de Jeanne d’Arc ? Personne ne le sait. Nous cherchons des spécialistes pour décider avec nous de ce qui peut être recréé.",
    alt: "Douze portraits de la collection, de Marie Curie à Jules César, dont deux dessinés en points",
    faits: [
      ["Pour qui", "Historiens, biographes, chercheurs, conservateurs, sociétés savantes, héritiers et titulaires du droit moral"],
      ["Contrepartie", TOKENS],
      ["Première production", "Victor Hugo, en janvier 2027"],
    ],
    corps: [
      { h: "Le droit moral", p: "Les œuvres de la collection appartiennent au domaine public, mais le respect dû à leurs auteurs demeure. Nous voulons éviter la caricature et l’anachronisme, dans les textes comme dans la voix et l’image." },
      { h: "Quand les archives manquent", l: [
        "Pour presque toutes les figures nées avant le XXe siècle, il n’existe aucun enregistrement de la voix.",
        "Certains portraits ont été peints après la mort du modèle, comme celui de Toussaint Louverture. Pour Jeanne d’Arc, aucun portrait fait d’après nature n’est connu.",
        "Pour Pierre-Victor Continsouza, nous cherchons encore un portrait libre de droits.",
      ] },
      { h: "Comment nous voulons travailler", l: [
        "Une fiche par personnage, où chaque trait du visage, de la voix et des gestes renvoie à ses sources et à un degré de certitude.",
        "Un visage reconstruit à partir de plusieurs documents, puis vérifié sous plusieurs angles.",
        "Une voix proposée d’après l’âge, l’origine et les témoignages, soumise à des tests d’écoute.",
        "Un seul âge à la fois : le personnage ignore ce qui lui arrivera plus tard.",
      ] },
      { h: "Avant toute mise en ligne", p: "Chaque reconstitution passe par une validation scientifique et historique. Quand un élément est incertain, le public le saura. Aucun avatar n’est en ligne aujourd’hui." },
    ],
    action: [
      { href: "/contact?sujet=annonce&annonce=historiens-ayants-droit", texte: "Répondre à cette annonce" },
      { href: "/collection", texte: "Voir les 23 figures" },
    ],
  },
];
