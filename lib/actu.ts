/* Raccord, le journal de Timewalk (adresse : /actu-tech). Ajouter un article : copier un bloc, changer le slug, citer ses sources.
   Chaque fait daté doit renvoyer à une source de la liste. */

export type Bloc = { h: string } | { p: string };
export type Article = {
  slug: string;
  secteur: string;
  /** Date du fait commenté. Les articles sont classés du plus récent au plus ancien. */
  date: string;
  /** Date de rédaction, si elle diffère de celle de la première série. */
  redige?: string;
  /** Remplace « Actualité du … » si la date exacte n’a pas de sens. */
  quand?: string;
  /** Le grand repère du visuel et sa légende. */
  repere: [string, string];
  titre: string;
  chapo: string;
  corps: Bloc[];
  chez: string;
  sources: { titre: string; editeur: string; url: string }[];
};

/** Date de rédaction de la première série. */
export const REDIGE = "2026-12-29";

const SERIE: Article[] = [
  {
    slug: "gods-dont-give-gifts-film-ia",
    secteur: "Cinéma et création numérique",
    date: "2026-12-04",
    redige: "2026-12-30",
    repere: ["31", "personnes environ ont travaillé un an sur le film, selon son réalisateur"],
    titre: "Un long métrage aux images 100 % IA sort en salle, la critique l’étrille",
    chapo:
      "« Gods Don’t Give Gifts » est sorti le 4 décembre dans une salle de Los Angeles. Une sortie plus large est annoncée pour le 22 janvier. Les images viennent toutes de l’IA, les voix et la musique sont humaines.",
    corps: [
      { p: "Le film dure 1 h 47. C’est une suite de quatre récits de science-fiction, réalisée par Zack London, connu en ligne sous le nom de Gossip Goblin, et produite par Fable. CBS News y voit la première grande sortie en salle d’un long métrage dont chaque image a été générée." },
      { h: "Une équipe et un scénariste" },
      { p: "Le réalisateur affirme à CBS qu’environ 31 personnes ont travaillé sur le film, pendant un an et à raison de soixante heures par semaine. Le scénario est crédité à Jacob Batchelor. London compare l’outil à de nouveaux effets numériques, qui rendent possible ce qui aurait coûté trop cher autrement." },
      { p: "L’accueil est rude. IndieWire décrit un film hideux et pénible, sans continuité d’un moment à l’autre. Le journal reconnaît que l’on finit par s’habituer aux images, puis que l’attention se perd." },
      { h: "Écarté de l’Oscar du film d’animation" },
      { p: "L’Académie des Oscars a jugé le film inéligible dans la catégorie animation, dont les règles définissent l’animation comme un travail humain. La semaine d’exploitation à Los Angeles devait pourtant le qualifier pour la saison des prix, selon IndieWire." },
      { p: "La formule « entièrement généré » mérite d’être précisée à chaque fois. Ici, elle vaut pour les images. Le texte, le jeu vocal et la musique ont des auteurs et des interprètes identifiés, ce qui change la réponse aux questions de droits et d’aides publiques." },
    ],
    chez: "Nos films générés portent une mention à l’écran ou au générique. Nous indiquons aussi ce qui a été écrit, joué ou composé par des personnes.",
    sources: [
      { titre: "First-ever fully AI movie hits theaters", editeur: "CBS News, 4 décembre 2026", url: "https://www.cbsnews.com/news/gods-dont-give-gifts-first-fully-ai-movie-theaters/" },
      { titre: "« Gods Don’t Give Gifts » Review", editeur: "IndieWire, 10 décembre 2026", url: "https://www.indiewire.com/criticism/movies/gods-dont-give-gifts-ai-movie-review-1235234403/" },
      { titre: "Gods Don’t Give Gifts (2026), fiche du film", editeur: "The Numbers", url: "https://www.the-numbers.com/movie/Gods-Dont-Give-Gifts-(2026)" },
    ],
  },
  {
    slug: "kaix-seoul-films-ia-en-salle",
    secteur: "Cinéma et création numérique",
    date: "2026-12-03",
    redige: "2026-12-30",
    repere: ["43", "œuvres produites avec l’IA au programme, en trois jours"],
    titre: "À Séoul, 43 films faits avec l’IA projetés dans un cinéma",
    chapo:
      "La conférence KAIX a réservé du 3 au 5 décembre des écrans du CGV Daehangno à des œuvres faites avec l’IA. Leurs auteurs viennent du cinéma, des séries et de la publicité.",
    corps: [
      { p: "L’événement est porté par deux laboratoires de l’Université nationale des arts de Corée, l’AT Lab et le KKAI Lab. Les œuvres sortent d’un programme de six mois ouvert en juillet et soutenu par l’agence coréenne des contenus créatifs, la KOCCA." },
      { h: "Des professionnels déjà installés" },
      { p: "Les 43 participants sont réalisateurs, acteurs, producteurs, chefs opérateurs ou scénaristes. Certains ont travaillé sur « Exhuma » ou « All of Us Are Dead ». Parmi les réalisateurs annoncés figurent Choo Chang-min et Lee Seok-hoon." },
      { p: "Deux façons de travailler coexistaient. Dans les projets individuels, le réalisateur manipulait lui-même les outils. Dans les projets d’équipe, il dirigeait et prenait part à la fabrication." },
      { h: "Une formation qui va jusqu’à la salle" },
      { p: "Le programme associe un financement public, une formation longue et une projection en public. Le laboratoire veut ensuite aider ces œuvres à trouver des coproducteurs, des investisseurs et des distributeurs. L’annonce, publiée avant l’événement, ne donne ni budget ni chiffres de fréquentation." },
      { p: "En France, les règles d’aide se resserrent autour de la présence d’un auteur. La Corée travaille sur un autre point, l’apprentissage des équipes en activité. Les deux sujets finiront par se rencontrer dans les coproductions." },
    ],
    chez: "Timewalk Academy propose des stages courts où chaque participant réalise un film avec l’IA, puis le montre à ses proches lors d’une projection.",
    sources: [
      { titre: "43 Generative AI-Made Films to Premiere in Theaters at KAIX 2026", editeur: "SBS News, 2 décembre 2026", url: "https://news.sbs.co.kr/english/article.do?news_id=N1008874697" },
    ],
  },
  {
    slug: "guide-production-virtuelle-cst",
    secteur: "Cinéma et création numérique",
    date: "2026-10-20",
    redige: "2026-12-30",
    repere: ["2 parties", "l’une pour décider, l’autre pour les équipes techniques"],
    titre: "Murs LED, décors 3D : la CST publie un guide de la production virtuelle",
    chapo:
      "La Commission supérieure technique de l’image et du son a mis en ligne le 20 octobre un guide en français. Il aide une production à décider si elle a besoin d’un plateau virtuel, et à quel moment.",
    corps: [
      { p: "La production virtuelle regroupe plusieurs pratiques : la prévisualisation, le tournage devant des murs LED, les dispositifs hybrides sur fond vert ou bleu, et l’animation fabriquée avec des outils du jeu vidéo. Le guide se concentre sur la fiction de cinéma et la publicité." },
      { h: "D’abord choisir, ensuite s’équiper" },
      { p: "La première partie s’adresse aux producteurs, aux réalisateurs et aux chefs de poste. Elle décrit les rôles, les étapes et l’impact environnemental, avec des logigrammes pour la décision. La seconde entre dans la technique : capture des décors, suivi de la caméra, éclairage, couleur, prise de son." },
      { p: "Pour un petit budget, le calendrier est le premier point à regarder. Un décor virtuel se prépare avant le tournage, avec des essais, alors qu’un fond vert repousse une partie des choix après. La dépense se déplace donc vers la préparation." },
      { h: "L’IA étudiée à part" },
      { p: "Le même jour, la CST réunissait des professionnels à Orly, avec l’École Méliès, autour du temps réel et des outils d’IA en fiction. Elle porte aussi un projet d’évaluation de ces outils selon la qualité des œuvres, la propriété intellectuelle, l’environnement et les métiers. Ce projet cherche encore son financement." },
      { p: "Le guide s’obtient sur demande, depuis la page de la CST." },
    ],
    chez: "Le Studio Ferber accueille des tournages à Paris 20e. Pour un film qui mêle prises réelles et décors générés, écrivez-nous avant de fixer les dates de tournage.",
    sources: [
      { titre: "Production virtuelle : le guide pratique", editeur: "CST, 20 octobre 2026", url: "https://cst.fr/production-virtuelle-guide-pratique/" },
      { titre: "La CST en 2026", editeur: "CST, 29 décembre 2026", url: "https://cst.fr/cst-2026/" },
    ],
  },
  {
    slug: "oscars-2027-regles-ia",
    secteur: "Cinéma et création numérique",
    date: "2026-05-01",
    redige: "2026-12-30",
    quand: "Règles publiées le 1er mai 2026",
    repere: ["14 mars", "2027 : la cérémonie concernée par ces règles"],
    titre: "Oscars 2027 : seuls des humains pourront être nommés pour le jeu et le scénario",
    chapo:
      "Les nominations seront annoncées le 21 janvier. Le règlement exige désormais un jeu d’acteur accompli par un humain consentant et un scénario écrit par un humain.",
    corps: [
      { p: "L’Académie a publié ses règles le 1er mai. Dans les catégories d’interprétation, un rôle doit figurer au générique contractuel du film et avoir été joué, de façon démontrable, par une personne qui y a consenti. Dans les catégories de scénario, le texte doit avoir un auteur humain." },
      { h: "L’IA reste permise ailleurs" },
      { p: "Le règlement n’interdit pas l’IA dans la fabrication d’un film. L’Académie se réserve le droit de demander des précisions sur l’usage qui en a été fait et sur la part humaine. Un film peut donc concourir avec des effets générés, à condition de pouvoir répondre." },
      { p: "Le mot « démontrable » a une conséquence pratique. Une production a intérêt à garder les versions du scénario, les rushes, les contrats des interprètes et la liste des plans retouchés. Reconstituer ces preuves après la sortie est difficile." },
      { h: "Le CNC a retenu un critère voisin" },
      { p: "Depuis le 1er novembre, une aide du CNC suppose au moins un auteur au scénario. Un prix américain et une aide publique française n’ont ni le même but ni la même portée juridique. Les deux demandent pourtant au producteur de prouver qui a écrit." },
    ],
    chez: "Nos films générés portent une mention à l’écran ou au générique. Le visage ou la voix d’une personne vivante n’est utilisé qu’avec son accord écrit.",
    sources: [
      { titre: "Biggest takeaways from 2027 Oscar rules changes", editeur: "Gold Derby, 1er mai 2026", url: "https://www.goldderby.com/film/2026/biggest-takeaways-2027-oscar-rules-changes-anti-ai/" },
    ],
  },
  {
    slug: "mika-ninagawa-grand-palais",
    secteur: "Expériences immersives",
    date: "2026-12-16",
    redige: "2026-12-30",
    repere: ["3 mois", "d’exposition, du 16 décembre au 21 mars 2027"],
    titre: "Mika Ninagawa installe ses fleurs et ses ombres au Grand Palais",
    chapo:
      "La photographe japonaise et son collectif EiM présentent « Alive with Shadows » jusqu’au 21 mars 2027. Le Grand Palais parle de sa première grande exposition institutionnelle en Europe.",
    corps: [
      { p: "Née à Tokyo en 1972, Mika Ninagawa est connue pour des photographies aux couleurs saturées, peuplées de fleurs, de poissons rouges et de fragments de ville. L’exposition mêle photographies, vidéos et installations à grande échelle. La scénographie est de l’atelier Tsuyoshi Tane Architects." },
      { h: "Un collectif au générique" },
      { p: "EiM, pour « Eternity in a Moment », a été fondé en 2022. Le collectif conçoit des environnements où les images projetées se mêlent à des objets, à la lumière et au son. Son nom figure dans le titre de l’exposition, à côté de celui de l’artiste." },
      { p: "Ce choix règle une question que beaucoup de projets immersifs laissent ouverte. Une installation de ce type réunit des images, une scénographie, une bande sonore et de la programmation. Nommer le collectif dès le titre fait savoir au public que l’œuvre a plusieurs auteurs." },
      { h: "L’immersif revient par les artistes" },
      { p: "Le Grand Palais Immersif, qui occupait une salle à la Bastille, a quitté Paris. Quelques mois plus tard, le Grand Palais accueille des salles immersives dans une exposition d’art contemporain, au milieu de tirages et de vidéos." },
    ],
    chez: "Legal Creative X, notre projet de recherche, part de la même question : relier une œuvre, ses auteurs et leurs droits, pour savoir qui doit être payé.",
    sources: [
      { titre: "De la photographie à l’expérience immersive", editeur: "Grand Palais", url: "https://www.grandpalais.fr/fr/magazine/de-la-photographie-lexperience-immersive-lexposition-de-mika-ninagawa-ouvre-ses-portes-au" },
      { titre: "Mika Ninagawa with EiM, Alive with Shadows", editeur: "Grand Palais", url: "https://www.grandpalais.fr/en/program/mika-ninagawa-eim-alive-shadows" },
      { titre: "Le Grand Palais Immersif, histoire d’un demi-fiasco", editeur: "Le Journal des Arts, 12 juin 2026", url: "https://www.lejournaldesarts.fr/expositions/le-grand-palais-immersif-histoire-dun-demi-fiasco-184169" },
    ],
  },
  {
    slug: "cnc-creation-immersive-decembre-2026",
    secteur: "Expériences immersives",
    date: "2026-12-07",
    redige: "2026-12-30",
    repere: ["1 M€", "environ, pour 29 projets, d’après notre addition"],
    titre: "Création immersive : le CNC répartit un million d’euros entre 29 projets",
    chapo:
      "Les commissions du 7 décembre ont retenu des projets d’écriture, de préproduction et de production. Les montants vont de 7 000 à 125 000 euros.",
    corps: [
      { p: "Dix projets reçoivent 10 000 euros chacun pour l’écriture. Cinq sont aidés en préproduction, entre 20 000 et 50 000 euros, dont « Montmartre 1891 » d’Arstoria et « Libre Isadora » de Lucid Realities. Huit entrent en production, avec des aides de 30 000 à 125 000 euros. La plus élevée va à « Repenser l’exil queer », porté par Adventice." },
      { p: "Six opérations collectives complètent la liste, parmi lesquelles les rencontres Calipso à Chaillot et une résidence de vidéo mapping à Lille. L’ensemble approche 1 015 000 euros, d’après notre addition des montants publiés." },
      { h: "Des règles changées cet été" },
      { p: "Une délibération entrée en vigueur le 24 juillet a simplifié le fonds. La commission est passée de 19 à 12 membres et ses deux collèges ont fusionné. L’aide à l’écriture est versée jusqu’à 85 % dès l’attribution, sans convention préalable. L’auteur a ensuite douze mois pour remettre ses justificatifs." },
      { h: "Ce que les montants disent du secteur" },
      { p: "Les aides à la production de cette session s’élèvent en moyenne à 75 600 euros. Une expérience en réalité virtuelle destinée à un musée réunit donc d’autres financements : un lieu, une région, un coproducteur étranger ou une billetterie. Le dossier gagne à montrer tôt où l’œuvre sera vue." },
    ],
    chez: "Nous pouvons aider un porteur de projet à préciser les droits, les auteurs et la part d’IA avant le dépôt d’un dossier.",
    sources: [
      { titre: "Fonds d’aide à la création immersive : résultats des commissions du 7 décembre 2026", editeur: "CNC", url: "https://www.cnc.fr/professionnels/aides-et-financements/resultats-commissions/fonds-daide-a-la-creation-immersive--resultats-des-commissions-du-7-decembre-2026_2718703" },
      { titre: "La grande réforme des aides du CNC de l’été 2026", editeur: "Juris Métiers, 24 juillet 2026", url: "https://jurismetiers.fr/aides-du-cnc-nouvelles-regles-pour-le-jeu-video-et-limmersif/" },
    ],
  },
  {
    slug: "eclipso-montparnasse-realite-virtuelle",
    secteur: "Expériences immersives",
    date: "2026-11-20",
    redige: "2026-12-30",
    repere: ["1 500 m²", "environ, au 80 avenue du Maine à Paris"],
    titre: "Eclipso quitte Bercy et ouvre 1 500 m² de réalité virtuelle à Montparnasse",
    chapo:
      "Le centre a ouvert le 20 novembre aux Ateliers Gaîté, avec cinq visites en casque. On y marche dans l’Égypte antique, à Carcassonne ou dans le Paris des impressionnistes.",
    corps: [
      { p: "Le site de Bercy Village est définitivement fermé. À Montparnasse, les visiteurs se déplacent à pied et en groupe, casque sur la tête, pendant 35 à 45 minutes. Il n’y a ni score ni énigme. Le billet adulte était annoncé à 32 euros, le tarif réduit à 25 euros." },
      { h: "Des musées parmi les coproducteurs" },
      { p: "Excurio produit ou coproduit les cinq titres. « Mondes disparus » est fait avec le Muséum national d’Histoire naturelle, « Les Derniers Remparts » avec le Centre des monuments nationaux, « Un soir avec les impressionnistes » avec GEDEON Experiences et le musée d’Orsay. « Éternelle Notre-Dame » devait s’y ajouter le 16 décembre." },
      { p: "Le même titre peut donc passer d’un musée à un centre commercial. Pour l’institution, c’est un second public, et une œuvre qui continue de vivre après l’exposition. Pour l’exploitant, un catalogue de plusieurs visites donne une raison de revenir." },
      { h: "Le lieu compte autant que l’œuvre" },
      { p: "La marche libre demande de la surface, des casques et du personnel à chaque départ. Ces coûts reviennent tous les jours, alors qu’un film se copie sans frais. Un contrat de diffusion doit donc préciser le nombre de visiteurs par créneau, la durée d’exploitation et qui paie les mises à jour." },
    ],
    chez: "Nos personnages historiques sont pensés pour servir dans plusieurs lieux, musées, écoles ou parcours de visite. La production commence avec Victor Hugo.",
    sources: [
      { titre: "Réalité virtuelle à Montparnasse : cinq voyages à vivre chez Eclipso", editeur: "Sortir à Paris, 7 décembre 2026", url: "https://www.sortiraparis.com/loisirs/gaming/articles/358572-realite-virtuelle-a-montparnasse-cinq-voyages-a-vivre-chez-eclipso-dans-le-14e" },
      { titre: "Voyagez au cœur de l’histoire en réalité virtuelle", editeur: "Culture Évasion, 18 novembre 2026", url: "https://cultureevasion.com/voyagez-au-coeur-de-lhistoire-en-realite-virtuelle-aux-ateliers-gaite-des-le-20-novembre/" },
      { titre: "Eclipso Paris : cinq expériences VR à Montparnasse", editeur: "W3sh, 13 novembre 2026", url: "https://w3sh.com/2026/11/eclipso-paris-vr-montparnasse/" },
    ],
  },
  {
    slug: "statue-liberte-realite-virtuelle-orsay",
    secteur: "Expériences immersives",
    date: "2026-09-15",
    redige: "2026-12-30",
    quand: "À voir jusqu’au 31 janvier 2027",
    repere: ["35 min", "sous casque, au cœur d’une visite de 50 minutes"],
    titre: "À Orsay, la statue de la Liberté renaît dans un Paris peint en réalité virtuelle",
    chapo:
      "« Une statue pour la liberté » suit Bartholdi de Versailles à New York. Les décors ont été peints à la main dans le casque, et l’atelier parisien disparu a été reconstitué d’après les archives.",
    corps: [
      { p: "Le parcours occupe près de 700 m² au musée d’Orsay, jusqu’au 31 janvier 2027. La visite dure 50 minutes, dont 35 en réalité virtuelle, en dix chapitres. Stéphane Landowski l’a écrite et la coréalise avec Jonathan Astruc. GEDEON Experiences la produit avec le studio BackLight, le musée d’Orsay et VIVE Arts." },
      { h: "Le choix de la peinture" },
      { p: "L’équipe a écarté le photoréalisme. Les artistes ont peint les décors en volume avec le logiciel Quill, sous la direction artistique de Claire Allante. Les personnages suivent le même style, d’après des photographies d’époque. Le visiteur voit tout de suite qu’il regarde une interprétation." },
      { h: "Un atelier retrouvé dans les cadastres" },
      { p: "Entre 1881 et 1884, la statue a été montée rue de Chazelles, dans le 17e arrondissement, chez Gaget, Gauthier & Cie. L’atelier n’existe plus. La société Aristeas l’a restitué à partir de plans, de cadastres et de photographies. Les commissaires de l’exposition Bartholdi ont suivi le projet comme conseillers scientifiques." },
      { p: "Le récit prend une liberté. Une scène réunit Laboulaye, Bartholdi, Eiffel et Pulitzer dans un bureau new-yorkais, alors que Laboulaye est mort en 1883, avant la souscription de 1885. Expo Paris le signale dans sa présentation. Une reconstitution gagne à indiquer elle-même ce genre d’écart." },
    ],
    chez: "Dans notre démonstrateur, Victor Hugo répond à partir de textes dont la source est affichée. Nous préparons sur le même principe une fiche par personnage, avec un degré de certitude pour chaque trait.",
    sources: [
      { titre: "Une statue pour la liberté au musée d’Orsay", editeur: "Expo Paris", url: "https://expo.paris/immersif/une-statue-pour-la-liberte-vr-musee-d-orsay-2026" },
    ],
  },
  {
    slug: "venise-immersive-2026-palmares",
    secteur: "Expériences immersives",
    date: "2026-09-12",
    redige: "2026-12-30",
    repere: ["30", "projets en compétition à Venice Immersive"],
    titre: "Venise prime une œuvre immersive chinoise, « The Pigeon Ring »",
    chapo:
      "La Mostra a remis le 12 septembre ses trois prix immersifs. Le Grand Prix va à Shixin Tao et Yuqi Zhang, les deux autres à des projets américains sur le climat.",
    corps: [
      { p: "Le jury était présidé par Paul Raphaël, avec Négar Motevalymeidanshah et Kate Voet. Il a vu trente projets. Ses prix ont été annoncés pendant la cérémonie qui a remis le Lion d’or à « Woman Unknown », de May el-Toukhy." },
      { h: "Los Angeles après les incendies" },
      { p: "Le prix spécial du jury revient à « Out of the Ashes », de Rory Mitchell et Nonny de la Peña. Le projet documente en sept tableaux les maisons détruites par les incendies de janvier 2025. Les deux artistes ont grandi à Los Angeles et veulent garder la mémoire de ceux qui vivaient là." },
      { h: "Une fiction en réalité augmentée" },
      { p: "Le prix de l’accomplissement va à « Empire at Sea », de Peter Flaherty, une commande du Lincoln Center. Des climatologues installés sur une plateforme pétrolière y perdent le contact avec le continent. Orlando Jones et Ayelet Zurer font partie de la distribution. L’équipe parle d’une technologie holographique." },
      { p: "L’un montre des maisons réelles, l’autre des acteurs reconnaissables. Les deux posent donc les questions d’un tournage : l’accord des personnes, celui des habitants, et la durée de conservation des fichiers. Nous n’avons pas vu ces œuvres et nous nous appuyons sur leur présentation officielle." },
    ],
    chez: "Nous demandons un accord écrit avant tout travail sur le visage, le corps ou la voix d’une personne vivante.",
    sources: [
      { titre: "Official awards of the 83rd Venice International Film Festival", editeur: "La Biennale di Venezia", url: "https://www.labiennale.org/en/news/official-awards-83rd-venice-international-film-festival" },
      { titre: "Out of the Ashes", editeur: "La Biennale di Venezia", url: "https://www.labiennale.org/en/cinema/2026/venice-immersive/out-ashes" },
      { titre: "Empire at Sea", editeur: "La Biennale di Venezia", url: "https://www.labiennale.org/en/cinema/2026/venice-immersive/empire-sea" },
    ],
  },
  {
    slug: "grand-palais-immersif-quitte-paris",
    secteur: "Expériences immersives",
    date: "2026-06-12",
    redige: "2026-12-30",
    repere: ["550 000", "à 600 000 visiteurs en trois ans, selon Le Journal des Arts"],
    titre: "Le Grand Palais Immersif perd sa salle de la Bastille et quitte Paris",
    chapo:
      "La salle de l’Opéra Bastille est vide depuis octobre 2025. Le Journal des Arts a raconté en juin la fin de l’aventure parisienne et le changement de programme qui l’accompagne.",
    corps: [
      { p: "Ouvert en 2022 par la Réunion des musées nationaux et ses partenaires, le Grand Palais Immersif est contrôlé depuis 2024 par Chargeurs Museum Studio. Sa présidente, Delphine de Canecaude, explique que l’Opéra a repris la salle pour ses travaux. Une installation au Grand Palais a été étudiée, puis écartée." },
      { h: "Un écart de fréquentation" },
      { p: "Selon le journal, le lieu a reçu entre 550 000 et 600 000 visiteurs en trois ans. L’Atelier des Lumières en aurait compté 3 millions sur la même période. L’exposition sur Pompéi a fait le meilleur score, avec 169 000 entrées entre décembre 2024 et mai 2025." },
      { p: "Christophe Chauffour, de Grand Palais-RMN, décrit une ligne difficile à tenir entre l’émotion et l’exigence scientifique. La suite passera par de grandes figures, à commencer par Napoléon, et par des expositions capables de voyager à l’étranger." },
      { h: "D’autres lieux ont ouvert" },
      { p: "Le public parisien n’a pas abandonné ces formats. Eclipso a ouvert en novembre 1 500 m² à Montparnasse, et le musée d’Orsay consacre près de 700 m² à une visite en réalité virtuelle. Ces deux offres racontent une histoire précise, que l’on parcourt en groupe, souvent avec un musée ou un monument parmi les coproducteurs." },
      { p: "Pour un porteur de projet, le lieu est un risque à part. Une œuvre pensée pour une seule salle s’arrête avec le bail. Prévoir dès l’écriture une version pour un autre espace coûte moins cher que de l’adapter ensuite." },
    ],
    chez: "Victor Hugo, premier personnage de notre collection, est pensé pour un écran, une salle de classe ou un parcours de visite.",
    sources: [
      { titre: "Le Grand Palais Immersif, histoire d’un demi-fiasco", editeur: "Le Journal des Arts, 12 juin 2026", url: "https://www.lejournaldesarts.fr/expositions/le-grand-palais-immersif-histoire-dun-demi-fiasco-184169" },
      { titre: "Réalité virtuelle à Montparnasse", editeur: "Sortir à Paris, 7 décembre 2026", url: "https://www.sortiraparis.com/loisirs/gaming/articles/358572-realite-virtuelle-a-montparnasse-cinq-voyages-a-vivre-chez-eclipso-dans-le-14e" },
      { titre: "Une statue pour la liberté au musée d’Orsay", editeur: "Expo Paris", url: "https://expo.paris/immersif/une-statue-pour-la-liberte-vr-musee-d-orsay-2026" },
    ],
  },
  {
    slug: "raffaella-carra-concert-hologramme",
    secteur: "Expériences immersives",
    date: "2026-12-28",
    repere: ["100 min", "de concert annoncées, avec une artiste disparue en 2021"],
    titre: "Raffaella Carrà à l’affiche à Rome, en hologramme",
    chapo:
      "Un concert de cent minutes était programmé à Rome le 28 décembre, avec une chanteuse disparue en 2021. L’organisateur annonce l’accord des ayants droit. Cet accord doit couvrir plusieurs droits à la fois.",
    corps: [
      { p: "Le spectacle s’intitule « Raffaella Carrà, The Show Must Go On ». L’office de tourisme de Rome l’annonçait à l’Atlantico pour le 28 décembre, avec une vingtaine de chansons, des danseurs sur scène et un hologramme de l’artiste. La production est signée Laserman Industries." },
      { h: "Une signature, plusieurs autorisations" },
      { p: "Un hologramme de scène assemble des éléments qui n’appartiennent pas aux mêmes personnes. Les chansons relèvent des auteurs, des compositeurs et de leurs éditeurs. Les enregistrements d’origine relèvent du producteur et des artistes-interprètes. L’apparence de la chanteuse et sa voix relèvent d’un autre régime encore, qui change d’un pays à l’autre." },
      { p: "En France, l’artiste-interprète a droit au respect de son nom, de sa qualité et de son interprétation. Ce droit passe à ses héritiers, qui protègent l’interprétation et la mémoire du défunt (article L. 212-2 du code de la propriété intellectuelle). Un héritier peut donc avoir autorisé le spectacle et contester plus tard une chanson ou une réplique que l’artiste n’a jamais interprétée." },
      { h: "La voix est mieux protégée depuis juin" },
      { p: "Le 24 juin 2026, la Cour de cassation a reconnu la voix comme un attribut de la personnalité, protégé par l’article 9 du code civil. Ce droit se met en balance avec la liberté d’expression. L’affaire concernait un journaliste dont la voix avait été reprise dans une chanson. La portée de l’arrêt pour les voix recréées d’artistes décédés reste à préciser." },
      { p: "Pour un producteur, le plus sûr est de lister dans le contrat ce qui est recréé : le visage, la gestuelle, la voix, les chansons et les paroles inédites. Il faut aussi fixer les territoires, la durée, et la personne qui valide le rendu avant la première." },
    ],
    chez: "Notre collection commence par des figures dont les écrits sont dans le domaine public. Pour une personne vivante, nous demandons un accord écrit avant tout travail sur son visage ou sa voix.",
    sources: [
      { titre: "Raffaella Carrà Official Hologram Concert", editeur: "Turismo Roma", url: "https://www.turismoroma.it/en/events/raffaella-carr%C3%A0-official-hologram-concert" },
      { titre: "Raffaella Carrà returns to the stage as a hologram in Rome", editeur: "Romeing", url: "https://www.romeing.it/raffaella-carra-returns-to-the-stage-as-a-hologram-in-rome/" },
      { titre: "Article L. 212-2 du code de la propriété intellectuelle", editeur: "Légifrance", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032859425" },
      { titre: "La Cour de cassation et la voix, 24 juin 2026, n° 25-20.483", editeur: "Hiro Avocats", url: "https://hiro-avocats.com/la-cour-de-cassation-confirme-la-reconnaissance-de-la-voix-comme-un-attribut-autonome-de-la-personnalite-beneficiant-dune-protection-propre-civ-1re-24-juin-2026-n-25-20-483/" },
    ],
  },
  {
    slug: "meta-hologram-visage-voix",
    secteur: "Avatars",
    date: "2026-12-24",
    repere: ["0 caméra", "tournée vers le visage : les expressions viennent de la voix"],
    titre: "Meta lance des appels vidéo où un double généré remplace le visage",
    chapo:
      "Meta ouvre aux États-Unis des appels vidéo où le porteur de lunettes apparaît sous la forme d’un double généré. Le procédé tient en une capture du visage, ce qui en fait un bon cas d’école pour les contrats.",
    corps: [
      { p: "La fonction s’appelle Hologram. Elle est proposée en accès anticipé aux propriétaires américains des Ray-Ban Display, pour les appels WhatsApp. L’utilisateur filme son visage une fois dans l’application Meta AI. Pendant l’appel, le système produit une vidéo de son buste en temps réel." },
      { p: "Les lunettes ne filment pas le visage de celui qui les porte. Les expressions sont donc calculées à partir de la voix. Votre correspondant peut voir un sourire que vous n’avez pas fait." },
      { h: "Ce que dit Meta de la capture" },
      { p: "Selon l’entreprise, supprimer son hologramme efface aussi les images fournies à la création, et ces images ne servent pas à entraîner ses modèles. Ces engagements viennent de Meta et n’ont pas été vérifiés par un tiers à notre connaissance." },
      { p: "En Europe, une capture de visage est une donnée personnelle. Elle entre dans la catégorie des données biométriques sensibles lorsqu’elle sert à identifier une personne de façon unique. Le climat est tendu : le 24 décembre, un juge des référés d’Amsterdam a interdit la vente aux Pays-Bas de lunettes à caméra de Meta, en s’appuyant sur le RGPD. La décision est provisoire et porte sur les modèles examinés dans cette affaire." },
      { h: "Ce que le contrat d’un avatar professionnel doit prévoir" },
      { p: "Un dirigeant ou un médecin qui confie son visage à un studio a intérêt à savoir où sont conservés les fichiers de capture, qui peut les réutiliser et à quelle date ils seront détruits. Il faut aussi décider qui valide les expressions et les paroles ajoutées, puisque l’avatar peut montrer une émotion que la personne n’a pas eue." },
    ],
    chez: "Nos avatars d’experts, à partir de 5 000 € HT, sont créés avec l’accord écrit de la personne et sous son contrôle.",
    sources: [
      { titre: "How We Built Hologram", editeur: "Meta", url: "https://www.meta.com/blog/introducing-hologram-most-powerful-way-connect-using-meta-ray-ban-display/" },
      { titre: "How to create and use your hologram on Meta Ray-Ban Display", editeur: "Meta, centre d’aide", url: "https://www.meta.com/en-gb/help/ai-glasses/3031825250486031/" },
      { titre: "Meta’s Realistic Hologram Avatars Begin Rolling Out", editeur: "UploadVR", url: "https://www.uploadvr.com/metas-realistic-hologram-avatars-begin-rolling-out-on-meta-ray-ban-display-in-the-us/" },
      { titre: "Rechter verbiedt verkoop Meta-camerabrillen in Nederland", editeur: "NUVO", url: "https://www.nuvo.nl/rechter-verbiedt-verkoop-meta-camerabrillen-in-nederland/" },
    ],
  },
  {
    slug: "musiciens-ia-nouvel-usage",
    secteur: "Rémunération et aides",
    date: "2026-12-18",
    repere: ["7 artistes", "ont accepté la licence proposée par Secretly"],
    titre: "Accords avec l’IA : les musiciens américains attaquent Universal et Warner",
    chapo:
      "Le syndicat américain des musiciens attaque Universal et Warner sur leurs accords avec des sociétés d’IA. Le juge vient de refuser d’élargir l’affaire, pour l’instant.",
    corps: [
      { p: "L’American Federation of Musicians a saisi un tribunal fédéral de New York en juin 2026. Elle reproche aux deux maisons de disques d’avoir cédé à Suno et Udio des enregistrements joués par ses membres, sans les payer ni les créditer." },
      { p: "Le débat porte sur une clause de leur convention collective, dite de « nouvel usage » : quand un enregistrement sert à autre chose que ce qui était prévu, les musiciens touchent un complément. Les maisons de disques répondent que les cachets déjà versés couvrent ces accords." },
      { h: "Où en est la procédure" },
      { p: "Le 14 décembre, le syndicat a voulu ajouter à sa plainte deux accords d’Universal, avec Spotify et avec TYGER. Le juge Edgardo Ramos a refusé le 18 décembre. Il examinera d’abord les demandes de rejet déposées par les deux maisons, et le syndicat pourra revenir ensuite. Aucune décision n’a été rendue sur le fond." },
      { h: "L’autre méthode, demander avant" },
      { p: "Secretly, un distributeur de labels indépendants, a proposé une licence ElevenLabs à plus de cent labels partenaires, chacun restant libre d’accepter. Trois labels et sept artistes ont dit oui." },
      { p: "En droit français, l’autorisation écrite de l’artiste-interprète est requise pour fixer sa prestation, la reproduire et la communiquer au public. Elle l’est aussi pour utiliser séparément le son et l’image (article L. 212-3 du code de la propriété intellectuelle). Un contrat signé avant l’arrivée de ces outils a peu de chances d’avoir prévu l’entraînement d’un modèle. Mieux vaut le relire avant d’ouvrir ses archives." },
    ],
    chez: "Dans nos coproductions, à partir de 10 000 € HT, le partage des recettes est proportionnel à l’apport de chacun et il est écrit avant le début de la production.",
    sources: [
      { titre: "US musicians’ union moves to expand AI lawsuit", editeur: "Music Business Worldwide", url: "https://www.musicbusinessworldwide.com/us-musicians-union-moves-to-expand-ai-lawsuit-against-universal-and-warner-citing-universals-spotify-and-tyger-deals/" },
      { titre: "Judge blocks musicians’ union from widening AI lawsuit for now", editeur: "Muzer", url: "https://muzer.ai/news/judge-denies-musicians-union-amend-ai-lawsuit-universal-warner" },
      { titre: "Indie labels on AI deals: consent first, and few takers so far", editeur: "Muzer", url: "https://muzer.ai/news/indie-labels-ai-licensing-consent-a2im-merlin-secretly" },
      { titre: "Article L. 212-3 du code de la propriété intellectuelle", editeur: "Légifrance", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043499669" },
    ],
  },
  {
    slug: "prouver-entrainement-ia",
    secteur: "Droit et IA",
    date: "2026-11-19",
    repere: ["110", "amendements sur un texte d’un seul article"],
    titre: "Entraînement des IA : les auteurs butent sur la preuve",
    chapo:
      "À Luxembourg, un avocat général écarte une partie du débat faute de preuve. À Paris, le texte qui devait alléger cette preuve a quitté l’ordre du jour de l’Assemblée.",
    corps: [
      { p: "L’éditeur de presse hongrois Like Company poursuit Google au sujet de son agent conversationnel. L’affaire est devant la Cour de justice de l’Union européenne (C-250/25). L’avocat général Maciej Szpunar a présenté ses conclusions le 3 novembre 2026." },
      { p: "Il propose de déclarer irrecevables les questions sur l’entraînement. L’une de ses raisons est que rien, dans le dossier, ne montre que les articles de l’éditeur aient servi à entraîner Gemini. Il invite la Cour à se concentrer sur les réponses affichées par l’outil. Ces conclusions ne lient pas la Cour, dont l’arrêt est attendu." },
      { h: "La présomption française attend" },
      { p: "La proposition de loi de la sénatrice Laure Darcos part de la même difficulté. Un indice rendant vraisemblable l’usage d’une œuvre suffirait, et ce serait au fournisseur d’IA de démontrer le contraire. Le Sénat l’a adoptée à l’unanimité le 8 avril 2026. À l’Assemblée nationale, elle devait être examinée le 19 novembre. Avec 110 amendements déposés sur un texte d’un seul article, elle a été retirée de l’ordre du jour." },
      { h: "Ce que peut faire un auteur ou un musée" },
      { p: "En attendant, la preuve se prépare en amont. Il est utile de dater ses dépôts et de conserver les journaux de visites des robots sur son site. L’opposition à la fouille de textes doit être lisible par une machine, par exemple dans le fichier robots.txt ou dans les métadonnées, en plus des conditions générales." },
      { p: "Du côté des studios, la question se pose à l’envers. Un client peut demander quels textes et quelles images ont nourri un personnage, et il vaut mieux avoir la liste sous la main." },
    ],
    chez: "Notre avatar de Victor Hugo cite vingt-six de ses textes mot pour mot. Chaque passage renvoie à sa source.",
    sources: [
      { titre: "Conclusions dans l’affaire C-250/25, Like Company", editeur: "Cour de justice de l’Union européenne", url: "https://curia.europa.eu/site/jcms/p1_1000088866/fr/conclusions-affaire-c-250/25-like-company" },
      { titre: "First Reflections on AG Szpunar’s Opinion in Like Company", editeur: "Kluwer Copyright Blog", url: "https://legalblogs.wolterskluwer.com/copyright-blog/first-reflections-on-ag-szpunars-opinion-in-like-company/" },
      { titre: "Dossier législatif de la proposition de loi", editeur: "Assemblée nationale", url: "https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N53359" },
      { titre: "Droits d’auteur et IA : l’Assemblée nationale bloque la loi", editeur: "Le Journal des Arts", url: "https://www.lejournaldesarts.fr/actualites/droits-dauteur-et-ia-lassemblee-nationale-bloque-la-loi-183923" },
    ],
  },
  {
    slug: "aides-creation-ia-2027",
    secteur: "Rémunération et aides",
    date: "2026-12-16",
    repere: ["2 pièces", "à joindre au dossier dès janvier 2027"],
    titre: "Culture : les œuvres 100 % IA privées des aides du ministère",
    chapo:
      "Le ministère de la Culture a publié le 16 décembre 2026 un cadre de référence pour ses aides. Il s’applique à partir de janvier 2027.",
    corps: [
      { p: "Les candidats devront joindre deux pièces à leur dossier : une déclaration sur l’honneur et une note d’intention. Ils y indiqueront s’ils recourent à l’IA, dans quel but, à quel degré et avec quels outils. L’absence d’IA se déclare aussi. Le ministère fournit des modèles, que chaque service peut adapter." },
      { h: "Ce qui est exclu, ce qui reste possible" },
      { p: "Les œuvres entièrement générées par l’IA n’auront plus accès à ces aides. Les projets qui mêlent travail humain et IA restent éligibles, à condition d’être transparents. Au Centre national du cinéma, une règle proche s’applique depuis le 1er novembre 2026 : il faut justifier d’au moins un auteur." },
      { p: "Les règles valent aussi pour ceux qui jugent. Les membres des commissions et les agents chargés de l’instruction ne pourront pas transmettre un dossier à un système d’IA, qu’il s’agisse d’un scénario, d’une partition ou d’une vidéo." },
      { h: "Préparer son dossier dès maintenant" },
      { p: "La note d’intention sera plus facile à écrire si l’équipe a tenu un journal de production. On y note, étape par étape, l’outil employé, ce qu’il a produit et ce que les auteurs ont gardé, corrigé ou refait. Ce journal sert ensuite pour le générique et pour les contrats de diffusion." },
      { p: "Le cadre repose sur les déclarations des candidats. Avant un dépôt, vérifiez la version publiée par le service qui instruit votre demande, car les modèles peuvent varier." },
    ],
    chez: "Le générique de notre film Adopte un assistant indique que les images ont été générées. À la Timewalk Academy, la transparence sur l’IA est travaillée tout au long du stage.",
    sources: [
      { titre: "Communiqué sur le cadre de référence", editeur: "Ministère de la Culture", url: "https://www.culture.gouv.fr/presse/communiques-de-presse/le-ministere-de-la-culture-publie-un-cadre-de-reference-pour-definir-l-usage-de-l-intelligence-artificielle-dans-les-aides-a-la-creation" },
      { titre: "Cadre de référence relatif à l’usage de l’IA dans les aides à la création", editeur: "Ministère de la Culture", url: "https://www.culture.gouv.fr/thematiques/innovation-numerique/cadre-de-reference-relatif-a-l-usage-de-l-intelligence-artificielle-dans-les-dispositifs-d-aides-a-la-creation" },
      { titre: "Les aides à la création conditionnées à une déclaration sur l’utilisation de l’IA", editeur: "Artcena", url: "https://www.artcena.fr/fil-vie-pro/les-aides-a-la-creation-conditionnees-a-une-declaration-sur-lutilisation-de-lia" },
    ],
  },
  {
    slug: "signaler-un-avatar-ia",
    secteur: "Avatars",
    date: "2026-12-02",
    repere: ["Article 50", "du règlement européen sur l’IA"],
    titre: "Avatars et hypertrucages : ce que l’Europe oblige à signaler",
    chapo:
      "Les obligations de transparence du règlement européen sur l’IA s’appliquent depuis le 2 août 2026. Voici ce qu’elles demandent à un musée, à une école ou à une marque qui met un personnage en ligne.",
    corps: [
      { p: "L’article 50 du règlement (UE) 2024/1689 distingue celui qui fournit le système et celui qui s’en sert. Le fournisseur conçoit l’outil pour que le public sache qu’il parle à une IA, sauf si c’est évident. Il marque aussi les contenus générés dans un format lisible par une machine. Pour les systèmes déjà sur le marché avant août, ce marquage avait un délai, qui a pris fin le 2 décembre 2026." },
      { p: "Celui qui diffuse un hypertrucage doit indiquer que le contenu a été généré ou manipulé. L’information est donnée clairement, au plus tard au premier contact." },
      { h: "Le cas des œuvres" },
      { p: "Le règlement prévoit un régime plus souple pour une œuvre manifestement artistique, satirique ou de fiction. L’existence du contenu généré doit être signalée, mais d’une manière qui ne gêne pas la présentation de l’œuvre. Un carton au générique ou une mention sur le cartel d’exposition peuvent convenir." },
      { h: "Personnage dessiné ou double réaliste" },
      { p: "Un Victor Hugo dessiné en 2D ne risque guère de passer pour une vidéo d’époque. Un double réaliste d’une personne vivante, si. En France, diffuser sans son accord l’image ou les paroles générées d’une personne est un délit quand le procédé n’est ni évident ni signalé. La peine peut atteindre deux ans de prison et 45 000 € d’amende en ligne (article 226-8 du code pénal)." },
      { p: "Pour un dialogue avec un personnage historique, nous conseillons une phrase avant la première question, une mention visible pendant l’échange et une source sous chaque citation. Le visiteur distingue alors ce que l’auteur a écrit de ce que la machine formule." },
    ],
    chez: "Notre démonstrateur Victor Hugo répond par des citations exactes, avec leur source, et le dit quand les textes choisis ne permettent pas de répondre.",
    sources: [
      { titre: "Règlement (UE) 2024/1689, article 50", editeur: "EUR-Lex", url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32024R1689" },
      { titre: "Règlement (UE) 2026/1744 du 8 juillet 2026", editeur: "EUR-Lex", url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32026R1744" },
      { titre: "Code de bonnes pratiques sur les contenus générés par l’IA", editeur: "Commission européenne", url: "https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content" },
      { titre: "Article 226-8 du code pénal", editeur: "Légifrance", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049571542" },
    ],
  },
  {
    slug: "danemark-loi-visage-voix",
    secteur: "Avatars",
    date: "2026-12-03",
    repere: ["97 à 13", "le vote du Parlement danois"],
    titre: "Le Danemark interdit de publier un double numérique sans accord",
    chapo:
      "Le Parlement danois a adopté le 3 décembre une loi sur les imitations réalistes du visage et de la voix. Elle s’applique le 1er janvier 2027.",
    corps: [
      { p: "Le ministre de la Culture Zenia Stampe avait déposé le texte le 8 octobre. Il a été voté par 97 voix contre 13. Un nouvel article 73 a entre dans la loi sur le droit d’auteur : une imitation numérique réaliste des traits d’une personne ne peut pas être mise à la disposition du public sans son consentement." },
      { p: "La règle vaut pour tout le monde, célèbre ou non. Un autre volet protège les artistes-interprètes contre l’imitation de leurs prestations." },
      { h: "Les exceptions" },
      { p: "La caricature, la satire, la parodie et la critique du pouvoir ou de la société restent permises. Selon le cabinet Bech-Bruun, la rédaction de cette exception a changé entre l’avant-projet et le texte déposé. Son étendue se précisera avec les premiers litiges." },
      { h: "Et pour un studio français" },
      { p: "Un avatar diffusé en ligne franchit les frontières. Si une campagne vise le public danois, l’accord de la personne doit couvrir le Danemark. L’idée la plus simple est de demander une autorisation écrite qui nomme les pays, les supports et la durée, quel que soit le lieu de tournage." },
      { p: "Le code pénal français punit déjà la diffusion, sans accord, d’un contenu généré représentant une personne, quand le procédé n’est ni évident ni signalé (article 226-8). La loi danoise part du consentement, y compris lorsque l’imitation est signalée." },
    ],
    chez: "Aucun visage ni aucune voix d’une personne réelle n’entre dans nos productions d’avatars sans son accord écrit.",
    sources: [
      { titre: "Folketinget vedtager deepfake-lov", editeur: "Lovguiden", url: "https://www.lovguiden.dk/det-offentlige/kulturministeriet/2026-12-03-folketinget-vedtager-deepfake-lov-deling-af-digitale-efterligninger-kraever-samtykke" },
      { titre: "Projet de loi L 49, texte déposé", editeur: "Retsinformation", url: "https://www.retsinformation.dk/eli/ft/202612L00049" },
      { titre: "Nyt lovforslag om deepfakes afviger fra tidligere udkast", editeur: "Bech-Bruun", url: "https://bechbruun.com/da/viden/nyheder-og-cases/nyt-lovforslag-om-deepfakes-afviger-fra-tidligere-udkast/" },
      { titre: "Article 226-8 du code pénal", editeur: "Légifrance", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049571542" },
    ],
  },
  {
    slug: "getty-stability-appel",
    secteur: "Droit et IA",
    date: "2026-12-10",
    repere: ["0 photo", "dans le modèle, comme Getty l’avait admis"],
    titre: "Getty Images perd en appel à Londres contre Stability AI",
    chapo:
      "La cour d’appel d’Angleterre a rejeté le 10 décembre le recours de Getty Images contre Stability AI. Elle n’a pas eu à dire si l’entraînement lui-même était licite.",
    corps: [
      { p: "Getty reprochait à Stability AI d’avoir mis à disposition au Royaume-Uni un modèle, Stable Diffusion, entraîné sur ses photographies. L’agence avait abandonné en première instance la partie de sa demande qui visait l’entraînement, car celui-ci avait eu lieu hors du pays. Il restait à savoir si le modèle pouvait être traité comme une copie contrefaisante importée." },
      { h: "Deux motifs" },
      { p: "Pour la cour, les textes invoqués visent des objets matériels. Le téléchargement des paramètres d’un modèle n’entre pas dans ce cadre. Elle ajoute qu’une copie contrefaisante doit contenir l’œuvre, ou une copie de celle-ci. Or Getty avait admis que le modèle ne contenait pas ses photographies." },
      { h: "Ce que l’arrêt laisse ouvert" },
      { p: "Un modèle qui aurait mémorisé des œuvres pourrait conduire à une autre réponse. À Munich, en novembre 2025, un tribunal a jugé que des modèles d’OpenAI avaient mémorisé des paroles de chansons et a donné raison à la société d’auteurs GEMA." },
      { p: "Pour un photographe ou un musée, l’issue dépend donc du pays où le procès se tient et de ce que l’on peut prouver sur le contenu du modèle. Pour un studio, elle rappelle l’intérêt de garder la trace des outils employés et de leurs conditions d’usage." },
    ],
    chez: "Les portraits de notre collection sont des œuvres et des photographies anciennes. Leur origine est indiquée sous chaque image.",
    sources: [
      { titre: "Getty loses Court of Appeal battle over AI and secondary copyright infringement", editeur: "Osborne Clarke", url: "https://www.osborneclarke.com/insights/getty-images-v-stability-ai-getty-loses-court-appeal-battle-over-ai-and-secondary" },
      { titre: "Getty Images v Stability AI", editeur: "Simmons & Simmons", url: "https://www.simmons-simmons.com/en/publications/cmxrog6ql002ouoa0vwe4alsi/getty-images-v-stability-ai-the-courts-decision" },
      { titre: "Germany delivers landmark copyright ruling against OpenAI", editeur: "Norton Rose Fulbright", url: "https://www.nortonrosefulbright.com/en/knowledge/publications/656613b2/germany-delivers-landmark-copyright-ruling-against-openai-what-it-means-for-ai-and-ip" },
    ],
  },
  {
    slug: "doublage-clause-ia-electronic-arts",
    secteur: "Rémunération et aides",
    date: "2026-12-06",
    repere: ["1 clause", "que les comédiens français sont appelés à refuser"],
    titre: "Doublage : les comédiens appelés à refuser la clause IA d’Electronic Arts",
    chapo:
      "Le SFA-CGT et l’association Les Voix ont appelé le 6 décembre les comédiens à refuser une clause d’Electronic Arts. Leur critique porte sur ce que la clause ne dit pas.",
    corps: [
      { p: "Selon la presse spécialisée, la nouvelle clause demande l’accord du comédien avant toute copie de sa voix. Les deux organisations la jugent insuffisante, car les enregistrements pourraient être réutilisés et rien n’est précisé sur l’entraînement d’une IA capable de créer d’autres voix. Elles demandent que le consentement soit recueilli dès l’entraînement." },
      { p: "Un conflit avait déjà opposé l’éditeur aux voix françaises du jeu Apex Legends. Pascale Chemin et 31 autres comédiens avaient refusé d’entrer en studio à cause d’une clause sur l’IA. Le texte de la nouvelle clause n’est pas public, à notre connaissance." },
      { h: "Trois usages à séparer dans un contrat" },
      { p: "Le premier est l’exploitation de l’enregistrement dans l’œuvre prévue. Le deuxième est la réplique, qui fait dire à la voix du comédien une phrase qu’il n’a pas jouée. Le dernier est l’entraînement, où la voix nourrit un modèle parmi d’autres et ne se reconnaît plus dans le résultat." },
      { p: "Un accord donné pour l’un ne devrait pas valoir pour les autres. Chacun appelle son prix, sa durée et une réponse claire sur la destruction des fichiers. En France, l’article L. 212-3 du code de la propriété intellectuelle soumet déjà à l’autorisation écrite de l’artiste la fixation de sa prestation et sa reproduction." },
    ],
    chez: "Le Studio Ferber enregistre des voix. Pour un avatar, nous écrivons l’usage prévu dans l’autorisation signée par la personne.",
    sources: [
      { titre: "IA et doublage : les comédiens dénoncent une nouvelle clause d’EA", editeur: "Xboxygen", url: "https://www.xboxygen.com/News/377635-ia-et-doublage-les-comediens-denoncent-une-nouvelle-clause-controversee-dea" },
      { titre: "French Voice Actors Told to Refuse EA’s AI Clause", editeur: "Voice Over Herald", url: "https://www.voiceoverherald.com/french-voice-actors-refuse-ea-ai-clause-star-wars-game/" },
      { titre: "Article L. 212-3 du code de la propriété intellectuelle", editeur: "Légifrance", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043499669" },
    ],
  },
  {
    slug: "societes-auteurs-negocier-ensemble-ia",
    secteur: "Rémunération et aides",
    date: "2026-12-02",
    repere: ["95 %", "des ayants droit de l’ADAGP vivant surtout du numérique ont touché moins de 100 € en 2025"],
    titre: "Licences d’IA : la Sacem et six sociétés invitées à faire front commun",
    chapo:
      "La commission qui contrôle les organismes de gestion des droits a publié début décembre son rapport annuel. Elle y recommande des principes communs pour les premiers contrats avec l’IA.",
    corps: [
      { p: "Le rapport examine douze organismes sur dix ans, de 2015 à 2025. La commission estime que chaque société pèse trop peu, seule, face aux multinationales du numérique. Elle invite sept d’entre elles, dont la Sacem, à fixer ensemble les principes de leurs licences. Quatre autres, l’ADAGP, l’Adami, la DVP et la Saif, reçoivent un conseil semblable." },
      { h: "Pouvoir négocier, puis répartir" },
      { p: "Un organisme ne gère que les droits que ses membres lui ont confiés. La SACD, la Scam, la Spedidam et la Sacem ont donc modifié leurs statuts pour y inscrire les usages de l’IA. À la Sacem, la disposition prend effet le 1er janvier 2027." },
      { p: "Vient ensuite la répartition. À l’ADAGP, près de 95 % des ayants droit dont le numérique est la première source de droits ont reçu moins de 100 € en 2025. Une licence globale peut donc rapporter une somme importante et n’en laisser que très peu à chacun." },
      { h: "À l’échelle d’une production" },
      { p: "Un film ou un avatar réunit moins de monde, et le compte est plus facile à tenir. On peut dresser la liste des contributeurs avant le tournage, convenir d’une part pour chacun et dire quand elle est versée. Les textes, les images et les voix d’archives doivent figurer dans cette liste, au même titre que l’équipe." },
    ],
    chez: "Pour nos coproductions, le partage des recettes est écrit avant le début du travail, en proportion de l’apport de chacun.",
    sources: [
      { titre: "Les organismes de gestion collective face aux enjeux de la révolution numérique", editeur: "Cour des comptes", url: "https://www.ccomptes.fr/fr/publications/les-organismes-de-gestion-collective-face-aux-enjeux-de-la-revolution-numerique" },
      { titre: "Intelligence artificielle : pourquoi le livre n’a-t-il pas encore sa Sacem ?", editeur: "ActuaLitté", url: "https://actualitte.com/article/135623/technologie/intelligence-artificielle-pourquoi-le-livre-n-a-t-il-pas-encore-sa-sacem" },
      { titre: "Les géants de l’IA paieront-ils les auteurs pour leurs œuvres ?", editeur: "Clubic", url: "https://www.clubic.com/actualite-642436-les-geants-de-l-ia-paieront-ils-les-auteurs-pour-leurs-uvres.html" },
    ],
  },
  {
    slug: "sam-kinison-avatar-succession",
    secteur: "Avatars",
    date: "2026-11-20",
    repere: ["1992", "l’année de la mort de Sam Kinison, dont l’avatar cherche des contrats"],
    titre: "Mort en 1992, l’humoriste Sam Kinison a un agent pour son avatar",
    chapo:
      "L’agence américaine Buchwald a signé le 20 novembre avec la succession de Sam Kinison. Elle cherche des débouchés pour son nom et pour un avatar créé par l’IA.",
    corps: [
      { p: "L’avatar a été construit par la société Uare.AI. Bill Kinison, frère et ancien manager de l’humoriste, gère la succession et participe au projet. L’agence n’a annoncé ni contrat, ni calendrier, ni partage des recettes." },
      { h: "L’accord de la famille" },
      { p: "En Californie, une loi en vigueur depuis le 1er janvier 2025, l’AB 1836, demande l’accord de la succession avant d’utiliser la réplique numérique d’un artiste mort dans un film, un jeu vidéo ou un enregistrement. L’accord existe ici. Il répond à la question du droit d’exploiter, et laisse entière celle du contenu." },
      { h: "Les phrases nouvelles" },
      { p: "Un concert en hologramme rejoue des chansons existantes. Un humoriste qui converse produit des phrases que l’artiste n’a jamais écrites, sur des sujets qu’il n’a pas connus. Le public doit pouvoir faire la différence." },
      { p: "Un contrat de ce type gagne à préciser qui valide les textes, quels thèmes sont écartés, si l’avatar peut faire de la publicité et comment la famille peut l’arrêter. Nous n’avons pas trouvé d’information vérifiée sur ces points pour Sam Kinison." },
    ],
    chez: "Nous commençons par des figures dont les œuvres sont dans le domaine public. Notre démonstrateur Victor Hugo cite ses textes et n’invente pas de réponse.",
    sources: [
      { titre: "Buchwald Signs Comedian Sam Kinison’s Estate and His AI Avatar", editeur: "Variety", url: "https://variety.com/2026/film/news/buchwald-signs-sam-kinison-estate-ai-avatar-1236954233/" },
      { titre: "Sam Kinison is back as an AI avatar", editeur: "Chortle", url: "https://www.chortle.co.uk/news/2026/11/27/62141/sam_kinison_is_back..._as_an_ai_avatar" },
    ],
  },
  {
    slug: "musee-munich-avatar-sam",
    secteur: "Avatars",
    date: "2026-11-15",
    repere: ["2 langues", "allemand et anglais, avec une version facile à lire en allemand"],
    titre: "À Munich, un musée confie les questions des visiteurs à un guide IA",
    chapo:
      "Depuis le 15 novembre, les visiteurs de la Neue Sammlung peuvent parler avec Sam, un guide animé par l’IA. Le musée a choisi lui-même les textes sur lesquels il s’appuie.",
    corps: [
      { p: "Le dispositif est simple : un écran plat et un microphone, au sous-sol de la Pinakothek der Moderne. Le visiteur pose une question sur le musée, l’histoire de la collection, une exposition ou un objet. Sam répond en allemand ou en anglais, et en allemand facile à lire si on le lui demande." },
      { h: "Une base fermée" },
      { p: "Selon le musée, l’IA puise dans une base constituée et relue par ses équipes, reliée à son site et à sa collection en ligne. Ce choix réduit le risque de réponse inventée sans le faire disparaître. Il permet surtout de corriger : quand une réponse est fausse, l’équipe sait quel texte reprendre." },
      { p: "L’allemand facile à lire mérite l’attention. Un cartel a une taille fixe, alors qu’un guide peut reformuler pour un enfant, pour une personne qui apprend la langue ou pour un visiteur en situation de handicap." },
      { h: "Les questions à poser avant de se lancer" },
      { p: "Un musée qui veut un guide de ce type doit savoir qui relit la base et à quelle fréquence. Il lui faut une réponse prévue pour les questions hors sujet, et une règle sur la conservation des enregistrements de voix. Nous n’avons pas encore trouvé de bilan publié de l’expérience munichoise." },
    ],
    chez: "Notre démonstrateur suit le même principe d’un corpus fermé, avec vingt-six textes de Victor Hugo. Il est en accès libre sur ce site.",
    sources: [
      { titre: "Avatar Sam", editeur: "Die Neue Sammlung, Munich", url: "https://www.die-neue-sammlung.de/en/upcoming-avatar-sam/" },
    ],
  },
  {
    slug: "cnc-auteur-humain-aides",
    secteur: "Rémunération et aides",
    date: "2026-10-31",
    repere: ["122-8-1", "l’article du règlement des aides qui demande un auteur"],
    titre: "Le CNC réserve ses aides aux projets écrits par au moins un auteur",
    chapo:
      "La délibération du 14 octobre a paru au Journal officiel le 31. Elle s’applique aux demandes d’aide déposées depuis le 1er novembre 2026.",
    corps: [
      { p: "Le nouvel article 122-8-1 du règlement des aides concerne le cinéma, l’audiovisuel et le jeu vidéo. Le bénéficiaire doit justifier qu’au moins un auteur est intervenu dans l’écriture ou la réécriture du scénario et de la bible. En animation, il faut aussi un auteur graphique." },
      { p: "Une aide à la musique originale n’est versée que si un auteur l’a composée. Pour le doublage et le sous-titrage, le calcul retient la rémunération des auteurs et des artistes-interprètes. Une voix de synthèse reste permise, mais sa dépense ne compte pas." },
      { h: "Ce que le texte n’interdit pas" },
      { p: "Le règlement fixe des conditions d’accès à une aide publique. Un film peut toujours être produit avec l’IA, et une équipe peut s’en servir pour ses décors ou ses effets tout en restant éligible. Les dossiers doivent en revanche montrer qui a écrit." },
      { p: "Les membres des commissions ont aussi une obligation nouvelle : ils ne peuvent pas verser dans un outil d’IA les éléments artistiques protégés des dossiers qu’ils examinent." },
      { h: "Les pièces à garder" },
      { p: "Conservez les versions datées du scénario, les contrats d’auteur et les échanges de travail. Pour une série animée, ajoutez les croquis et les planches de recherche. Ces documents servent aussi en cas de contrôle, longtemps après le versement." },
    ],
    chez: "L’écriture fait partie du programme de l’AI Creator Lab, du 29 juin au 1er juillet 2027 au Studio Ferber.",
    sources: [
      { titre: "Délibération n° 2026/CA/28 du 14 octobre 2026", editeur: "Légifrance", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000055037492" },
      { titre: "Article 122-8-1, texte intégral", editeur: "Lawplayer", url: "https://lawplayer.com/fr/article/LEGITEXT000020908868/LEGIARTI000055044542" },
      { titre: "Aides du CNC et intelligence artificielle", editeur: "Juriguide", url: "https://www.juriguide.com/2026/11/01/cnc-aides-intelligence-artificielle-auteurs-conditions-financement-novembre-2026/" },
      { titre: "Face à l’IA, les artistes de la voix défendent leur place", editeur: "La Lettre Pro", url: "https://www.lalettre.pro/Face-a-l-IA-les-artistes-de-la-voix-defendent-leur-place-dans-la-creation_a42617.html" },
    ],
  },
  {
    slug: "animation-doublage-replique-numerique",
    secteur: "Avatars",
    date: "2026-10-29",
    repere: ["94,95 %", "de votes favorables, selon Deadline"],
    titre: "Animation : les acteurs américains obtiennent un droit de regard sur le doublage par IA",
    chapo:
      "Les membres du syndicat SAG-AFTRA ont ratifié fin octobre leur contrat pour l’animation télévisée. Une clause de l’accord précédent sur le doublage par l’IA est inversée.",
    corps: [
      { p: "Jusqu’ici, un producteur pouvait utiliser la réplique numérique d’un comédien pour doubler sa prestation dans une autre langue sans lui demander son avis. Le nouveau contrat exige en principe son consentement. Le vote s’est terminé le 29 octobre." },
      { h: "Qui est protégé" },
      { p: "La clause protège la personne qui a joué la version originale. Un comédien français qui aurait doublé ce rôle n’est pas partie au contrat. Si la voix d’origine parle français grâce à une machine, il perd le travail sans avoir de droit à faire valoir sur ce fondement." },
      { h: "Pour une série ou un personnage animé" },
      { p: "Un personnage 2D n’a pas de visage humain à protéger, mais il a souvent une voix. Trois points sont à écrire dès le premier contrat : les langues prévues, le recours ou non à une réplique, et la rémunération de chaque version. Revenir demander un accord après le succès d’une série coûte plus cher." },
      { p: "Les coproductions avec les États-Unis devront tenir compte de ces règles quand elles emploient des interprètes couverts par le syndicat." },
    ],
    chez: "La production de nos premiers avatars 2D commence en janvier 2027. Le choix des voix en fait partie.",
    sources: [
      { titre: "SAG-AFTRA Animation Voice Actors Win New Protections from AI Dubbing", editeur: "Slator", url: "https://slator.com/sag-aftra-requires-ai-dubbing-consent/" },
      { titre: "SAG-AFTRA voice actors ratify TV animation deal", editeur: "Pirates and Princesses", url: "https://piratesandprincesses.net/sag-aftra-voice-actors-ratify-tv-animation-deal-with-12-6-raises/" },
      { titre: "SAG-AFTRA’s Tentative 2026 Television Animation Agreement", editeur: "Loeb & Loeb", url: "https://www.loeb.com/en/insights/passle/2026/11/sagaftra-s-tentative-2026-television-animation-agreement" },
    ],
  },
  {
    slug: "universal-tyger-musique-jeu-video",
    secteur: "Rémunération et aides",
    date: "2026-10-22",
    repere: ["22 oct.", "Universal signe avec TYGER, un service de musique pour le jeu vidéo"],
    titre: "Universal confie des chansons à l’IA de TYGER pour les jeux vidéo",
    chapo:
      "La maison de disques a annoncé le 22 octobre une licence avec TYGER, un service qui modifie la musique en fonction de la partie. Les redevances des artistes ne sont pas détaillées.",
    corps: [
      { p: "TYGER fonctionne à côté du jeu, sans que le studio ait à l’intégrer. Une sélection d’enregistrements et de chansons d’Universal rejoint son abonnement payant, et quelques titres une formule gratuite avec publicité. Universal est la première grande maison de disques à signer avec ce service." },
      { p: "L’annonce ne dit pas comment les morceaux sont transformés, ni comment les redevances seront calculées. En décembre, le syndicat américain des musiciens a voulu contester cet accord en justice. Le juge a refusé de l’ajouter au procès en cours, pour l’instant." },
      { h: "Une chanson qui change à chaque partie" },
      { p: "Avec un disque, on compte des écoutes. Ici, le morceau peut être ralenti, prolongé ou réarrangé selon ce que fait le joueur. En France, l’auteur garde un droit au respect de son œuvre, qu’il ne peut pas céder. Une adaptation automatique demande donc une autorisation précise sur ce qui peut être modifié." },
      { h: "Ce qu’un journal d’usage peut apporter" },
      { p: "Si le service enregistre le titre, la durée et le type de transformation, la répartition peut suivre l’usage réel. Sans ces données, il ne reste qu’un forfait. Le même besoin existe pour un avatar qui cite des textes : savoir quelle œuvre a servi, et combien de fois." },
    ],
    chez: "Le prototype Legal Creative X montre un journal des passages cités et un exemple de facture. Le barème est fictif et sert à illustrer la méthode.",
    sources: [
      { titre: "Universal Music Group becomes first major music company to license TYGER", editeur: "Music Business Worldwide", url: "https://www.musicbusinessworldwide.com/umg-becomes-first-major-music-company-to-license-tyger-which-uses-ai-to-adapt-songs-to-gameplay-in-real-time/" },
      { titre: "Universal Music Group & AI Gaming Company TYGER Announce Licensing Deal", editeur: "Billboard", url: "https://www.billboard.com/pro/universal-music-group-tyger-licensing-agreement/" },
      { titre: "Judge blocks musicians’ union from widening AI lawsuit for now", editeur: "Muzer", url: "https://muzer.ai/news/judge-denies-musicians-union-amend-ai-lawsuit-universal-warner" },
    ],
  },
  {
    slug: "monet-realite-virtuelle-orangerie",
    secteur: "Expériences immersives",
    date: "2026-10-01",
    quand: "Actualité d’octobre 2026",
    repere: ["20 min", "de réalité virtuelle au musée de l’Orangerie"],
    titre: "À l’Orangerie, Monet se visite en réalité virtuelle",
    chapo:
      "Le musée de l’Orangerie propose depuis le 30 septembre un parcours en casque pour le centenaire de la mort de Claude Monet. Il illustre bien les droits qui naissent autour d’une œuvre libre.",
    corps: [
      { p: "« Claude Monet, au fil de l’eau » dure vingt minutes et se visite dans une salle du parcours permanent, jusqu’au 15 février 2027 selon le musée. Nicolas Thépot l’a réalisée. Lucid Realities la produit avec les musées d’Orsay et de l’Orangerie." },
      { h: "Ce qui est libre, ce qui ne l’est pas" },
      { p: "Monet est mort en 1926 et ses tableaux appartiennent au domaine public. On peut les reproduire et les adapter sans payer de droits d’auteur, en respectant son nom et son œuvre. L’expérience elle-même est une création récente. Le scénario, la musique, la mise en scène et les décors modélisés peuvent être protégés, comme les photographies originales employées pour le travail." },
      { p: "Le code de la propriété intellectuelle n’a pas de catégorie propre à l’immersif. Les contrats doivent donc dire clairement qui est auteur, qui est prestataire technique et ce que chacun cède." },
      { h: "Penser à la suite" },
      { p: "La Région Île-de-France, qui a soutenu le projet, évoque une diffusion dans d’autres musées et dans des bibliothèques. Une tournée suppose des droits cédés pour plusieurs lieux, sur plusieurs années, et des fichiers que l’on pourra relire quand les casques auront changé. Ces clauses se négocient au début, avec le budget." },
    ],
    chez: "Claude Monet figure dans notre collection. La production commence avec Victor Hugo, et les inscrits à la liste nous aident à choisir la suite.",
    sources: [
      { titre: "Claude Monet, au fil de l’eau", editeur: "Musée de l’Orangerie", url: "https://www.musee-orangerie.fr/en/whats-on/tours-and-workshops/claude-monet-along-water" },
      { titre: "Réalisation de l’expérience immersive", editeur: "Région Île-de-France", url: "https://www.iledefrance.fr/tous-les-services/ma-region-pres-de-chez-moi/economie/tourisme/251560-realisation-de-lexperience-immersive-vr-claude-monet-au-fil-de-leau" },
      { titre: "Le musée de l’Orangerie célèbre le centenaire de la mort de Monet", editeur: "Club Innovation & Culture", url: "https://www.club-innovation-culture.fr/exposition-experience-realite-virtuelle-podcast-documentaire-musee-orangerie-celebre-centenaire-mort-monet/" },
    ],
  },
];

export const ARTICLES = [...SERIE].sort((a, b) => b.date.localeCompare(a.date));

export const jour = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const actualite = (a: Article) => a.quand ?? `Actualité du ${jour(a.date)}`;

export const redige = (a: Article) => a.redige ?? REDIGE;
/** Dernière relecture de l’ensemble : titres et rubriques. */
export const REVU = "2026-12-30";

export type Fiche = { slug: string; secteur: string; titre: string; chapo: string; quand: string; date: string };

/** Ce que les listes affichent, sans le corps des articles. */
export const FICHES: Fiche[] = ARTICLES.map((a) => ({ slug: a.slug, secteur: a.secteur, titre: a.titre, chapo: a.chapo, quand: jour(a.date), date: a.date }));

/** La une : le premier article en grand, les suivants à côté. À changer à la main. */
const EN_UNE = [
  "gods-dont-give-gifts-film-ia",
  "cnc-creation-immersive-decembre-2026",
  "raffaella-carra-concert-hologramme",
  "aides-creation-ia-2027",
  "eclipso-montparnasse-realite-virtuelle",
];
export const UNE = EN_UNE.map((s) => FICHES.find((f) => f.slug === s)!);

/** Les rubriques, avec une page chacune sous /actu-tech/rubrique. */
export const RUBRIQUES = [
  { slug: "experiences-immersives", nom: "Expériences immersives", texte: "Réalité virtuelle, hologrammes, expositions et lieux : l’actualité des expériences immersives culturelles." },
  { slug: "cinema-creation-numerique", nom: "Cinéma et création numérique", texte: "Films faits avec l’IA, production virtuelle, règles des festivals et des prix : ce qui change dans la fabrication des films." },
  { slug: "avatars", nom: "Avatars", texte: "Doubles numériques, guides de musée, personnages 2D et 3D : les usages et les règles des avatars créés avec l’IA." },
  { slug: "droit-et-ia", nom: "Droit et IA", texte: "Procès, lois et décisions sur l’IA et le droit d’auteur, expliqués aux créateurs." },
  { slug: "remuneration-et-aides", nom: "Rémunération et aides", texte: "Licences, conventions collectives et aides publiques : comment les artistes sont payés à l’heure de l’IA." },
];
export const rubrique = (nom: string) => RUBRIQUES.find((r) => r.nom === nom)!;
