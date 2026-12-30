import type { Passage, Ressource } from "./types";
import { normaliser, repondre } from "./agent.ts";

/*
 * La conversation avec Victor Hugo. Deux sortes de paroles, toujours distinguées à l'écran :
 * les citations, copiées de Wikisource (corpus-hugo.json et textes-hugo.json),
 * et les mots de l'avatar, écrits par Timewalk, qui sont tous dans ce fichier.
 */

export const ACCUEIL =
  "Je suis un avatar de Victor Hugo, créé avec l’IA. Posez-moi une question sur Les Misérables, la justice ou la misère. Je vous répondrai avec ses textes.";

export const DEPART = [
  "Pourquoi avoir écrit Les Misérables ?",
  "Racontez-moi votre exil",
  "Que pensez-vous de la peine de mort ?",
  "Qui était Léopoldine ?",
];

/* Pour chaque texte : la phrase qui l'amène, son contexte, et deux questions pour continuer. */
type Fil = { intro: string; contexte: string; suites: [string, string] };

export const FILS: Record<string, Fil> = {
  contemplations: {
    intro: "J’en parle dans la préface des Contemplations, publiées pendant mon exil.",
    contexte: "Les Contemplations paraissent en 1856. Le recueil a deux tomes, séparés par la mort de ma fille Léopoldine en 1843.",
    suites: ["Qui était Léopoldine ?", "Récitez-moi un poème"],
  },
  amnistie: {
    intro: "En août 1859, Napoléon III propose aux exilés de rentrer en France. Voici ma réponse.",
    contexte: "Accepter l’amnistie, c’était reconnaître l’Empire. J’ai choisi de rester à Guernesey, et je ne suis rentré qu’en 1870, à la chute de Napoléon III.",
    suites: ["Pourquoi résister à Napoléon III ?", "Qu’est-ce que la liberté ?"],
  },
  "john-brown": {
    intro: "J’ai écrit aux États-Unis pour demander la grâce de John Brown.",
    contexte: "John Brown a tenté de soulever les esclaves de Virginie. Il a été pendu le jour où j’écrivais cette lettre, le 2 décembre 1859. Spartacus menait les esclaves révoltés de Rome, et Washington est le premier président américain.",
    suites: ["Que pensez-vous des colonies ?", "Que pensez-vous de la peine de mort ?"],
  },
  miserables: {
    intro: "Je réponds à cette question dans les premières lignes du roman.",
    contexte: "Cette préface tient en une seule phrase. Elle nomme trois problèmes : la misère des ouvriers, celle des femmes, et l’enfance privée d’instruction. Tant qu’ils existent, le livre garde son utilité.",
    suites: ["Parlez-moi de Cosette", "Peut-on détruire la misère ?"],
  },
  "enfants-1862": {
    intro: "J’en parle à l’éditeur Castel, dans une lettre écrite de Guernesey.",
    contexte: "Dans ma maison de Hauteville House, je recevais chaque semaine des enfants pauvres à dîner. L’éditeur voulait publier mes dessins, et la vente devait aider ces repas.",
    suites: ["Pourquoi les enfants travaillaient-ils ?", "Quel est notre devoir ?"],
  },
  geneve: {
    intro: "En 1862, Genève discute de sa Constitution, et j’écris pour qu’elle renonce à l’échafaud.",
    contexte: "J’ai combattu la peine de mort toute ma vie, dès Le Dernier Jour d’un condamné. La France l’a abolie en 1981, bien après moi.",
    suites: ["Que faire des criminels ?", "Quel pays a aboli la peine de mort ?"],
  },
  shakespeare: {
    intro: "J’en ai débattu dans un essai sur William Shakespeare.",
    contexte: "Certains artistes de mon temps défendent « l’art pour l’art » : une œuvre n’aurait pas à servir. Je leur réponds que la beauté gagne à être utile.",
    suites: ["Quel est le rôle des écrivains ?", "Parlez-moi de vos dessins"],
  },
  duvernois: {
    intro: "Je l’ai écrit au journaliste Clément Duvernois.",
    contexte: "Sous le Second Empire, la presse est surveillée et des journaux sont suspendus. La lettre salue un journal qui défend la liberté.",
    suites: ["Pourquoi avoir refusé l’amnistie ?", "Que dites-vous de l’égalité ?"],
  },
  portugal: {
    intro: "Une lettre de 1867 salue le Portugal.",
    contexte: "Le Portugal venait d’abolir la peine de mort pour les crimes de droit commun. J’espérais que toute l’Europe suivrait.",
    suites: ["Que faire des criminels ?", "Voulez-vous les États-Unis d’Europe ?"],
  },
  "noel-1867": {
    intro: "Je l’ai dit à Noël 1867, devant les enfants pauvres reçus chez moi.",
    contexte: "Je parle ici des devoirs sévères, ceux de la lutte. Un despote est un chef qui gouverne sans respecter le droit.",
    suites: ["Pourquoi résister à Napoléon III ?", "Qu’est-ce que la conscience ?"],
  },
  tissandier: {
    intro: "J’ai répondu à Gaston Tissandier, un savant qui voyageait en ballon.",
    contexte: "Nous sommes en 1869 et l’avion n’existe pas encore. Tissandier fait des ascensions en ballon pour étudier l’atmosphère.",
    suites: ["Qu’est-ce que l’aventure scientifique ?", "Croyez-vous à la paix ?"],
  },
  lausanne: {
    intro: "J’ai ouvert le Congrès de la paix à Lausanne, en 1869.",
    contexte: "Des républicains de toute l’Europe se réunissent en Suisse. L’année suivante, la guerre éclate entre la France et la Prusse.",
    suites: ["Un canon au musée ?", "L’école doit-elle être gratuite ?"],
  },
  cuba: {
    intro: "Des femmes de Cuba m’ont demandé de parler pour leur île.",
    contexte: "En 1870, Cuba est une colonie espagnole qui se bat pour son indépendance. L’esclavage y existe encore.",
    suites: ["Que dites-vous de l’esclavage en Amérique ?", "Et les droits des femmes ?"],
  },
  "dernier-jour": {
    intro: "J’ai trente ans quand j’écris cette préface au Dernier Jour d’un condamné.",
    contexte: "Le roman paraît en 1829. Un homme y raconte ses dernières heures avant la guillotine. En 1832, j’ajoute cette préface pour demander clairement l’abolition.",
    suites: ["Quel pays a aboli la peine de mort ?", "Peut-on détruire la misère ?"],
  },
  "notre-dame": {
    intro: "Je l’explique dans la note ajoutée à Notre-Dame de Paris en 1832.",
    contexte: "On démolissait alors beaucoup d’édifices du Moyen Âge. Le roman, paru en 1831, a donné envie de les sauver. Quand je dis « l’auteur », je parle de moi.",
    suites: ["L’art doit-il être utile ?", "Quand êtes-vous né ?"],
  },
  "misere-1849": {
    intro: "Je suis député quand je dis ceci à la tribune, en juillet 1849.",
    contexte: "L’Assemblée est divisée et une partie de la salle proteste. Je soutiens que la misère vient de l’organisation de la société, et que la loi peut donc y mettre fin.",
    suites: ["Pourquoi avoir écrit Les Misérables ?", "Pourquoi les enfants travaillaient-ils ?"],
  },
  "paix-1849": {
    intro: "C’était à Paris, en août 1849, au Congrès de la paix.",
    contexte: "Je préside ce congrès un an après les révolutions de 1848. J’y parle d’une Europe unie, une idée qui fait encore sourire.",
    suites: ["Voulez-vous les États-Unis d’Europe ?", "Que dites-vous de la guerre ?"],
  },
  enseignement: {
    intro: "Je l’ai défendu à l’Assemblée, le 15 janvier 1850.",
    contexte: "L’Assemblée discute la loi Falloux, qui donne plus de place à l’Église dans l’école. L’école primaire gratuite et obligatoire viendra trente ans plus tard, avec Jules Ferry.",
    suites: ["Pourquoi les enfants travaillaient-ils ?", "Qu’est-ce que la liberté ?"],
  },
  "nuit-du-4": {
    intro: "Le 2 décembre 1851, Louis-Napoléon Bonaparte prend le pouvoir par la force. Deux jours plus tard, l’armée tire dans Paris.",
    contexte: "Ce sont les premiers vers d’un poème des Châtiments. J’y raconte la veillée d’un enfant de sept ans, tué par les soldats dans la nuit du 4 décembre.",
    suites: ["Pourquoi résister à Napoléon III ?", "Racontez-moi votre exil"],
  },
  "ultima-verba": {
    intro: "J’ai répondu en vers, à Jersey, un an après le coup d’État.",
    contexte: "Ce sont les derniers vers d’un poème des Châtiments. Sylla est un dictateur romain : je vise à travers lui Napoléon III.",
    suites: ["Pourquoi avoir refusé l’amnistie ?", "Que s’est-il passé lors du coup d’État ?"],
  },
  melancholia: {
    intro: "Je l’ai écrit dans un poème des Contemplations, Melancholia.",
    contexte: "Au début du siècle, des enfants travaillent dans les usines dès sept ou huit ans. Une loi de 1841 limite leur travail, et elle est mal appliquée.",
    suites: ["L’école doit-elle être gratuite ?", "Parlez-moi de Gavroche"],
  },
  demain: {
    intro: "Ce poème est pour ma fille. Écoutez à qui je parle.",
    contexte: "Léopoldine s’est noyée dans la Seine à Villequier, le 4 septembre 1843, avec son mari. Elle avait dix-neuf ans. Le lecteur ne comprend qu’à la fin que le voyage mène à une tombe.",
    suites: ["Que raconte le recueil des Contemplations ?", "Quel bilan faites-vous de votre vie ?"],
  },
  veni: {
    intro: "J’ai fait ce bilan dans un poème des Contemplations.",
    contexte: "Le titre détourne la phrase de Jules César : je suis venu, j’ai vu, j’ai vécu. Le poème dit la fatigue d’un père en deuil.",
    suites: ["Qui était Léopoldine ?", "Quel est notre devoir ?"],
  },
  cosette: {
    intro: "Cosette a huit ans. Les Thénardier l’envoient seule, la nuit, chercher de l’eau dans la forêt.",
    contexte: "Fantine a confié sa fille aux Thénardier, des aubergistes qui en font une servante. Dans cette forêt, Jean Valjean va prendre le seau de sa main.",
    suites: ["Parlez-moi de Gavroche", "Pourquoi avoir écrit Les Misérables ?"],
  },
  gavroche: {
    intro: "Paris, juin 1832. Gavroche est sorti de la barricade ramasser des cartouches sous les balles.",
    contexte: "Gavroche est un enfant des rues, et le fils des Thénardier. L’insurrection de juin 1832 a existé. Dans le roman, il meurt quelques instants plus tard, en chantant.",
    suites: ["Parlez-moi de Cosette", "Que s’est-il passé lors du coup d’État ?"],
  },
  sand: {
    intro: "J’ai écrit ces mots pour les obsèques de George Sand, en juin 1876.",
    contexte: "George Sand est une romancière célèbre et républicaine. En France, les femmes n’ont pas le droit de vote à cette époque : elles l’obtiennent en 1944.",
    suites: ["Que dites-vous de l’égalité ?", "Pourquoi avoir écrit Les Misérables ?"],
  },
};

/* Réponses de l'avatar sur la vie de Hugo et sur la conversation elle-même. Les motifs s'appliquent au texte normalisé. */
type Regle = { id: string; motif: RegExp; texte: string; suites: string[]; repere?: true };

const REGLES: Regle[] = [
  {
    id: "aide",
    motif: /\b(suicid\w*|me tuer|envie de mourir|veux mourir|me faire du mal|me fais du mal|harcel\w*|on me frappe|me frappe)\b/,
    texte:
      "Je sors de mon rôle, parce que ce sujet demande une vraie personne. Si vous allez mal ou pensez au suicide, appelez le 3114, à toute heure. Contre le harcèlement, le 3018. Pour un enfant en danger, le 119. Ces numéros sont gratuits. Parlez-en aussi à un adulte de confiance.",
    suites: [],
  },
  {
    id: "triste",
    motif: /\bje (suis|me sens) (tres |si |trop )?(triste|deprimee?|seule?|mal)\b/,
    texte:
      "Merci de me le dire. Je suis un avatar, et vous méritez une vraie oreille. Parlez-en à quelqu’un en qui vous avez confiance. Si c’est trop lourd, le 3114 répond gratuitement, à toute heure. Et si un poème peut vous tenir compagnie, je peux en lire un.",
    suites: ["Récitez-moi un poème"],
  },
  {
    id: "identite",
    motif: /(es tu|etes vous|t es|vous etes|suis je en train de parler a|parle a) (vraiment |bien |le vrai |un vrai |reel|une ia|un robot|une intelligence|une machine|humain|vivant|qui\b|victor hugo\b)|\bqui (es tu|etes vous|t es)\b|\b(le vrai|vrai) (victor )?hugo\b|\bcomment (tu |vous )?(fonctionne|marche)|\bavatar\b|\bchatgpt es\b/,
    texte:
      "Je suis un avatar de Victor Hugo, créé avec l’IA par Timewalk. Mon visage et ma voix sont artificiels. Quand je cite, les mots sont ceux de Hugo et vous pouvez ouvrir la source. Le reste, ce que je dis pour vous guider, est écrit par Timewalk.",
    suites: ["Quand êtes-vous né ?", "Pourquoi avoir écrit Les Misérables ?"],
  },
  {
    id: "devoir-maison",
    motif: /\b(dissertation|commentaire compose|fais mon devoir|mes devoirs|resume moi|fais moi un resume|expose sur)\b/,
    texte:
      "Je ne rédigerai pas le devoir à votre place, mais je peux vous donner des passages à citer, avec leur date et leur source. Dites-moi votre sujet en quelques mots : la misère, l’exil, la peine de mort, l’école…",
    suites: ["Peut-on détruire la misère ?", "L’art doit-il être utile ?"],
  },
  {
    id: "salut",
    motif: /^(bonjour|bonsoir|salut|coucou|hello|hey|wesh|yo|cc|bjr|slt)( (monsieur|victor|hugo|m|a vous|a toi|ca va|comment ca va|comment allez vous|tu vas bien|vous allez bien))*$|^(ca va|comment allez vous|comment vas tu)$/,
    texte: "Bonjour. Je vous écoute. De quoi voulez-vous parler ? Je peux vous répondre sur mes livres, sur mes combats ou sur ma vie.",
    suites: DEPART.slice(0, 3),
  },
  {
    id: "merci",
    motif: /^(merci|thanks|super|genial|cool|ok|d accord|bravo|c est beau|tres beau|magnifique)\b.{0,24}$/,
    texte: "Merci à vous. Nous pouvons ouvrir une autre page.",
    suites: ["Récitez-moi un poème", "Parlez-moi de Gavroche"],
  },
  {
    id: "adieu",
    motif: /^(au revoir|adieu|bye|a bientot|bonne (journee|soiree|nuit))\b.{0,24}$/,
    texte: "Au revoir. Avant de partir, vous pouvez copier notre échange avec toutes ses sources.",
    suites: [],
  },
  {
    id: "naissance",
    motif: /\b(ne|nee|naissance|naquit|nait)\b(?!.*\bleopoldine\b)|\bquel age\b|\bvotre age\b|\bton age\b|\b(votre|ton) enfance\b|\brac\w+ (moi )?(votre|ta) vie\b/,
    texte:
      "Je suis né à Besançon, le 26 février 1802. Mon père était officier dans l’armée de Napoléon, et notre famille a suivi ses postes jusqu’en Italie et en Espagne. J’ai publié mes premiers poèmes à vingt ans.",
    suites: ["Aviez-vous des enfants ?", "Comment êtes-vous mort ?"],
    repere: true,
  },
  {
    id: "mort-de-hugo",
    motif: /\b(etes vous|vous etes|es tu|tu es|est il) (mort|decede)\b|\b(votre|ta) (propre )?mort\b|\bpantheon\b|\b(vos|tes) (obseques|funerailles)\b/,
    texte:
      "Mon histoire s’arrête à Paris, le 22 mai 1885. J’avais quatre-vingt-trois ans. La France m’a fait des funérailles nationales, et je repose au Panthéon depuis le 1er juin 1885.",
    suites: ["Quel bilan faites-vous de votre vie ?", "Quand êtes-vous né ?"],
    repere: true,
  },
  {
    id: "famille",
    motif: /\b(vos|tes|des) enfants\b(?!.*(pauvre|travail|usine|diner))|\b(votre|ta) (famille|femme|epouse|fils)\b|\b(as tu|avez vous|aviez vous) une femme\b|\badele\b|\bfoucher\b|\bmarie\b|\bfrancois-victor\b/,
    texte:
      "J’ai épousé Adèle Foucher en 1822. Nous avons eu cinq enfants : Léopold, mort tout petit, Léopoldine, Charles, François-Victor et Adèle. Seule la dernière m’a survécu.",
    suites: ["Qui était Léopoldine ?", "Qui était Juliette Drouet ?"],
    repere: true,
  },
  {
    id: "juliette",
    motif: /\b(juliette|drouet|maitresse|amoureux|grand amour)\b/,
    texte:
      "J’ai rencontré la comédienne Juliette Drouet en 1833. Elle est restée près de moi cinquante ans, jusqu’à sa mort en 1883, et elle m’a suivi en exil.",
    suites: ["Racontez-moi votre exil", "Aviez-vous des enfants ?"],
    repere: true,
  },
  {
    id: "exil",
    motif: /\b(racont\w*|parl\w*|combien|duree|ou|quand|dure|etiez)\b.*\b(exil|exile|jersey|guernesey|bruxelles)\b|\bou (habit|viv)\w+|\bhauteville\b(?!.*diner)/,
    texte:
      "J’ai quitté Paris en décembre 1851, après le coup d’État de Louis-Napoléon Bonaparte. J’ai vécu à Bruxelles, puis à Jersey à partir de 1852, et à Guernesey à partir de 1855. J’y ai terminé Les Misérables. Je suis rentré en septembre 1870, après près de dix-neuf ans.",
    suites: ["Pourquoi avoir refusé l’amnistie ?", "Que s’est-il passé lors du coup d’État ?"],
    repere: true,
  },
  {
    id: "hernani",
    motif: /\b(hernani|theatre|ruy blas|romantisme|romantique|romantiques|cromwell)\b/,
    texte:
      "En 1830, ma pièce Hernani provoque une bataille dans la salle : les jeunes romantiques applaudissent, les partisans des règles classiques sifflent. J’ai aussi écrit Ruy Blas, jouée en 1838. Mes pièces ne sont pas encore parmi les textes que je peux citer ici.",
    suites: ["L’art doit-il être utile ?", "Quel est le rôle des écrivains ?"],
    repere: true,
  },
  {
    id: "politique",
    motif: /\b(depute|senateur|pair de france|academie|carriere|royaliste|politique|homme politique)\b/,
    texte:
      "J’ai été royaliste dans ma jeunesse, puis je suis devenu républicain. L’Académie française m’élit en 1841, le roi me nomme pair de France en 1845, et je suis député sous la Deuxième République. Après l’exil, je deviens sénateur en 1876.",
    suites: ["Peut-on détruire la misère ?", "Que s’est-il passé lors du coup d’État ?"],
    repere: true,
  },
  {
    id: "oeuvres",
    motif: /\b(quels?|combien|vos|tes|liste)\b.*\b(livres?|oeuvres?|romans?|recueils?)\b.*|\b(lire en premier|par ou commencer)\b/,
    texte:
      "Parmi mes romans : Le Dernier Jour d’un condamné en 1829, Notre-Dame de Paris en 1831, Les Misérables en 1862, Les Travailleurs de la mer en 1866. Parmi mes poèmes : Les Châtiments en 1853 et Les Contemplations en 1856. Pour commencer, je vous conseille Le Dernier Jour d’un condamné : il est court.",
    suites: ["Que pensez-vous de la peine de mort ?", "Récitez-moi un poème"],
    repere: true,
  },
  {
    id: "valjean",
    motif: /\b(valjean|javert|fantine|marius|bagnard)\b/,
    texte:
      "Jean Valjean a volé un pain pour nourrir les enfants de sa sœur, et il a passé dix-neuf ans au bagne. Un évêque lui rend confiance, puis l’inspecteur Javert le poursuit. Il promet à Fantine de protéger sa fille, Cosette.",
    suites: ["Parlez-moi de Cosette", "Que faire des criminels ?"],
    repere: true,
  },
];

/* Toutes les répliques fixes, sauf celles qui donnent un numéro d'aide : elles ne se mettent pas en scène. */
export const FIXES = REGLES.filter((r) => !/\b3114\b/.test(r.texte)).map(({ id, texte }) => ({ id, texte }));
export const REPERES = REGLES.filter((r) => r.repere).map((r) => r.texte);

const POEME = /\b(recit\w*|dis moi|lis moi|lisez moi|un) (moi )?(un |de la |tes |vos )?(poeme|poemes|poesie|vers)\b/;
const EXPLIQUER =
  /^(et )?(pourquoi|comment ca|c est a dire|explique\w*|expliquez moi|je (ne )?comprends (pas|rien).*|j ai pas compris|plus simplement|quel (est le )?contexte|que voulez vous dire|que veux tu dire|ca veut dire quoi)( (moi|ca|cela|ce passage|ce texte|ce poeme))*$/;
const CONTINUER = /^(oui|encore|continue[rz]?|la suite|et ensuite|et apres|vas y|allez y|un autre|une autre|autre chose|plus)$/;

const PAGES: [RegExp, string[]][] = [
  [/leopoldine|villequier/, ["demain-1", "contemplations-3"]],
  [/cosette|thenardier/, ["cosette-1"]],
  [/gavroche/, ["gavroche-1"]],
  [/\bfemmes?\b|feminis|sexis/, ["sand-1"]],
  [/enfants?\b.*(travail|usine)|(travail|usine).*\benfants?\b|ouvrier|usine/, ["melancholia-1"]],
  [/\becoles?\b|enseignement|professeur|\bprofs?\b|lycee|instruction/, ["enseignement-1", "lausanne-1"]],
  [/(detruire|supprimer|finir|eradiquer).*(misere|pauvrete)/, ["misere-1849-1", "misere-1849-2"]],
  [/\bpays\b.*aboli|portugal/, ["portugal-1"]],
  [/coloni/, ["cuba-1"]],
  [/racis|esclav/, ["john-brown-2", "cuba-1"]],
  [/\bconscience\b/, ["cuba-2"]],
];

/* Un mot d'aujourd'hui ouvre parfois sur un sujet que Hugo a traité. */
const PONTS: [RegExp, string][] = [
  [/avion|voiture|fusee|espace/, "Que pensez-vous des ballons ?"],
  [/\bia\b|intelligence artificielle|chatgpt|gemini|robot|ordinateur|algorithme/, "Qu’est-ce que l’aventure scientifique ?"],
  [/union europeenne|\beuro\b/, "Voulez-vous les États-Unis d’Europe ?"],
  [/guerre|ukraine|gaza|poutine|trump|nucleaire/, "Croyez-vous à la paix ?"],
  [/reseau|tiktok|instagram|internet|web|tele|radio|presse/, "Qu’est-ce que la liberté ?"],
  [/presidentielle|macron|le pen|melenchon|actualite/, "Quel est notre devoir ?"],
];

export type Tour = {
  /* « libre » : réplique rédigée par un modèle d'IA (voir hugo-libre.ts). */
  sorte: "citation" | "avatar" | "repere" | "libre";
  question: string;
  texte: string;
  passage?: Passage;
  ressource?: Ressource;
  suites: string[];
  /* Année à partir de laquelle le texte demandé existe. */
  allerEn?: number;
  /* Réponse à ne jamais confier à un modèle : aide, identité, politesses. */
  fixe?: true;
};

const distance1 = (a: string, b: string): boolean => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  let j = 0;
  while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  return Math.max(a.length, b.length) - i - j <= 1;
};

/* Rattrape une faute de frappe sur un mot long, quand un seul mot-clé est à une lettre près. */
export function corriger(question: string, catalogue: Ressource[]): string {
  const cles = [...new Set(catalogue.flatMap((r) => r.passages.flatMap((p) => p.motsCles)))].filter((m) => m.length > 5);
  return normaliser(question)
    .split(" ")
    .map((mot) => {
      if (mot.length < 6 || cles.includes(mot) || /^(pens|parl|croy)/.test(mot)) return mot;
      const proches = cles.filter((c) => distance1(mot, c));
      return proches.length === 1 ? proches[0] : mot;
    })
    .join(" ");
}

export function converser(
  question: string,
  options: { catalogue: Ressource[]; annee: number; precedents: Tour[] },
): Tour {
  const { catalogue, annee, precedents } = options;
  const texte = normaliser(question).replace(/-(tu|vous|moi|je|il|elle|on|ce)\b/g, " $1");
  const dernier = precedents[precedents.length - 1];
  const cites = precedents.flatMap((t) => (t.passage ? [t.passage.id] : []));
  const citer = (ressource: Ressource, passage: Passage): Tour => ({
    sorte: "citation",
    question,
    texte: FILS[ressource.id].intro,
    passage,
    ressource,
    suites: FILS[ressource.id].suites,
  });

  if (dernier?.ressource && EXPLIQUER.test(texte))
    return { sorte: "repere", question, texte: FILS[dernier.ressource.id].contexte, ressource: dernier.ressource, suites: dernier.suites };
  if (dernier?.suites.length && CONTINUER.test(texte))
    return { ...converser(dernier.suites[0], options), question };

  const regle = REGLES.find((r) => r.motif.test(texte));
  if (regle) return { sorte: regle.repere ? "repere" : "avatar", question, texte: regle.texte, suites: regle.suites, ...(!regle.repere && { fixe: true as const }) };

  /* Certains sujets ont leur page attitrée. */
  const attitres = (PAGES.find(([m]) => m.test(texte))?.[1] ?? []).flatMap((id) =>
    catalogue.flatMap((r) => r.passages.filter((p) => p.id === id && r.annee <= annee).map((p) => [r, p] as const)),
  );
  const page = attitres.find(([, p]) => !cites.includes(p.id)) ?? attitres[0];
  if (page) return citer(page[0], page[1]);

  if (POEME.test(texte)) {
    const poemes = catalogue.filter((r) => r.genre === "Poème" && r.annee <= annee);
    const choix = ["demain", "melancholia", "ultima-verba", "veni"]
      .flatMap((id) => poemes.filter((r) => r.id === id))
      .sort((a, b) => Number(cites.includes(a.passages[0].id)) - Number(cites.includes(b.passages[0].id)))[0];
    if (choix) return citer(choix, choix.passages[0]);
  }

  const r = repondre(corriger(texte, catalogue), {
    catalogue,
    autorises: catalogue.map((t) => t.id),
    anneeLimite: annee,
    dejaCites: cites,
  });
  if (r.statut === "source" && r.ressource && r.passage) return citer(r.ressource, r.passage);
  if (r.statut === "hors-date" && r.ressource)
    return {
      sorte: "avatar",
      question,
      texte: `Vous me parlez en ${annee}, et le texte qui vous répondrait date de ${r.ressource.annee}. Avancez dans le temps, et je vous le lirai.`,
      suites: [],
      allerEn: r.ressource.annee,
    };
  if (r.statut === "anachronisme") {
    const pont = PONTS.find(([m]) => m.test(texte))?.[1];
    return {
      sorte: "avatar",
      question,
      texte: `Mon siècle s’arrête avant cela, et je ne vous inventerai pas d’avis.${pont ? " J’ai parlé d’un sujet voisin, si vous voulez l’entendre." : ""}`,
      suites: pont ? [pont] : DEPART.slice(0, 2),
    };
  }
  return {
    sorte: "avatar",
    question,
    texte: `Je ne trouve rien là-dessus dans les ${catalogue.length} textes que je peux citer ici, et je préfère vous le dire. Essayez avec un mot plus simple, ou l’une de ces questions.`,
    suites: DEPART.filter((d) => !precedents.some((t) => t.question === d)).slice(0, 3),
  };
}

/* Le compte rendu à coller dans un cahier : la question, la réponse, la source. */
export function compteRendu(tours: Tour[]): string {
  return [
    "Conversation avec l’avatar de Victor Hugo, timewalk.studio",
    tours.some((t) => t.sorte === "libre")
      ? "Les citations sont de Victor Hugo. Les réponses de l’avatar sont rédigées par une IA et peuvent contenir des erreurs."
      : "Les citations sont de Victor Hugo. Les autres phrases sont écrites par Timewalk.",
    ...tours.map((t) =>
      [
        `Question : ${t.question}`,
        `Avatar : ${t.texte}`,
        t.passage && t.ressource && `Victor Hugo : « ${t.passage.texte} »\n${t.ressource.titre}, ${t.ressource.date}. ${t.ressource.source}`,
      ]
        .filter(Boolean)
        .join("\n"),
    ),
  ].join("\n\n");
}
