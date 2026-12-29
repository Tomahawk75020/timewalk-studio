/* La veille. Ajouter un article : copier un bloc, changer le slug, citer ses sources.
   Chaque fait daté doit renvoyer à une source de la liste. */

export type Bloc = { h: string } | { p: string };
export type Article = {
  slug: string;
  secteur: string;
  date: string;
  titre: string;
  chapo: string;
  corps: Bloc[];
  chez: string;
  sources: { titre: string; editeur: string; url: string }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "raffaella-carra-concert-hologramme",
    secteur: "Expériences immersives",
    date: "2026-12-29",
    titre: "Raffaella Carrà en hologramme : ce que les ayants droit doivent signer",
    chapo:
      "Un concert de cent minutes était programmé à Rome le 28 décembre, avec une chanteuse disparue en 2021. L’organisateur annonce l’accord des ayants droit. Cet accord doit couvrir plusieurs droits à la fois.",
    corps: [
      { p: "Le spectacle s’intitule « Raffaella Carrà, The Show Must Go On ». L’office de tourisme de Rome l’annonçait à l’Atlantico pour le 28 décembre, avec une vingtaine de chansons, des danseurs sur scène et un hologramme de l’artiste. La production est signée Laserman Industries." },
      { h: "Une signature, plusieurs autorisations" },
      { p: "Un hologramme de scène assemble des éléments qui n’appartiennent pas aux mêmes personnes. Les chansons relèvent des auteurs, des compositeurs et de leurs éditeurs. Les enregistrements d’origine relèvent du producteur et des artistes-interprètes. L’apparence de la chanteuse et sa voix relèvent d’un autre régime encore, qui change d’un pays à l’autre." },
      { p: "En France, l’artiste-interprète a droit au respect de son nom, de sa qualité et de son interprétation. Ce droit passe à ses héritiers, qui protègent l’interprétation et la mémoire du défunt (article L. 212-2 du code de la propriété intellectuelle). Un héritier peut donc avoir autorisé le spectacle et contester plus tard une chanson ou une réplique que l’artiste n’a jamais interprétée." },
      { h: "La voix est mieux protégée depuis juin" },
      { p: "Le 24 juin 2026, la Cour de cassation a reconnu la voix comme un attribut de la personnalité, protégé par l’article 9 du code civil. Ce droit se met en balance avec la liberté d’expression. L’affaire concernait un journaliste dont la voix avait été reprise dans une chanson. La portée de l’arrêt pour les voix recréées d’artistes décédés reste à préciser." },
      { p: "Pour un producteur, le plus sûr est de lister dans le contrat ce qui est recréé : le visage, la gestuelle, la voix, les chansons et les paroles inédites. Il faut aussi fixer les territoires, la durée, et la personne qui valide le rendu avant la première." },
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
    secteur: "Avatars hyperréalistes",
    date: "2026-12-29",
    titre: "Un avatar réaliste animé par la voix seule : que devient la capture du visage ?",
    chapo:
      "Meta ouvre aux États-Unis des appels vidéo où le porteur de lunettes apparaît sous la forme d’un double généré. Le procédé tient en une capture du visage, ce qui en fait un bon cas d’école pour les contrats.",
    corps: [
      { p: "La fonction s’appelle Hologram. Elle est proposée en accès anticipé aux propriétaires américains des Ray-Ban Display, pour les appels WhatsApp. L’utilisateur filme son visage une fois dans l’application Meta AI. Pendant l’appel, le système produit une vidéo de son buste en temps réel." },
      { p: "Les lunettes ne filment pas le visage de celui qui les porte. Les expressions sont donc calculées à partir de la voix. Votre correspondant peut voir un sourire que vous n’avez pas fait." },
      { h: "Ce que dit Meta de la capture" },
      { p: "Selon l’entreprise, supprimer son hologramme efface aussi les images fournies à la création, et ces images ne servent pas à entraîner ses modèles. Ces engagements viennent de Meta et n’ont pas été vérifiés par un tiers à notre connaissance." },
      { p: "En Europe, une capture de visage est une donnée personnelle. Elle entre dans la catégorie des données biométriques sensibles lorsqu’elle sert à identifier une personne de façon unique. Le climat est tendu : le 24 décembre, un juge des référés d’Amsterdam a interdit la vente aux Pays-Bas de lunettes à caméra de Meta, en s’appuyant sur le RGPD. La décision est provisoire et porte sur les modèles examinés dans cette affaire." },
      { h: "Ce que le contrat d’un avatar professionnel doit prévoir" },
      { p: "Un dirigeant ou un médecin qui confie son visage à un studio a intérêt à savoir où sont conservés les fichiers de capture, qui peut les réutiliser et à quelle date ils seront détruits. Il faut aussi décider qui valide les expressions et les paroles ajoutées, puisque l’avatar peut montrer une émotion que la personne n’a pas eue." },
    ],
    chez: "Nos avatars d’experts, à partir de 5 000 € HT, sont créés avec l’accord écrit de la personne et sous son contrôle.",
    sources: [
      { titre: "How We Built Hologram", editeur: "Meta", url: "https://www.meta.com/blog/introducing-hologram-most-powerful-way-connect-using-meta-ray-ban-display/" },
      { titre: "How to create and use your hologram on Meta Ray-Ban Display", editeur: "Meta, centre d’aide", url: "https://www.meta.com/en-gb/help/ai-glasses/3031825250486031/" },
      { titre: "Meta’s Realistic Hologram Avatars Begin Rolling Out", editeur: "UploadVR", url: "https://www.uploadvr.com/metas-realistic-hologram-avatars-begin-rolling-out-on-meta-ray-ban-display-in-the-us/" },
      { titre: "Rechter verbiedt verkoop Meta-camerabrillen in Nederland", editeur: "NUVO", url: "https://www.nuvo.nl/rechter-verbiedt-verkoop-meta-camerabrillen-in-nederland/" },
    ],
  },
  {
    slug: "musiciens-ia-nouvel-usage",
    secteur: "Partage de la valeur",
    date: "2026-12-29",
    titre: "Entraîner une IA sur un enregistrement, est-ce un nouvel usage à payer ?",
    chapo:
      "Le syndicat américain des musiciens attaque Universal et Warner sur leurs accords avec des sociétés d’IA. Le juge vient de refuser d’élargir l’affaire, pour l’instant.",
    corps: [
      { p: "L’American Federation of Musicians a saisi un tribunal fédéral de New York en juin 2026. Elle reproche aux deux maisons de disques d’avoir cédé à Suno et Udio des enregistrements joués par ses membres, sans les payer ni les créditer." },
      { p: "Le débat porte sur une clause de leur convention collective, dite de « nouvel usage » : quand un enregistrement sert à autre chose que ce qui était prévu, les musiciens touchent un complément. Les maisons de disques répondent que les cachets déjà versés couvrent ces accords." },
      { h: "Où en est la procédure" },
      { p: "Le 14 décembre, le syndicat a voulu ajouter à sa plainte deux accords d’Universal, avec Spotify et avec TYGER. Le juge Edgardo Ramos a refusé le 18 décembre. Il examinera d’abord les demandes de rejet déposées par les deux maisons, et le syndicat pourra revenir ensuite. Aucune décision n’a été rendue sur le fond." },
      { h: "L’autre méthode, demander avant" },
      { p: "Secretly, un distributeur de labels indépendants, a proposé une licence ElevenLabs à plus de cent labels partenaires, chacun restant libre d’accepter. Trois labels et sept artistes ont dit oui." },
      { p: "En droit français, l’autorisation écrite de l’artiste-interprète est requise pour fixer sa prestation, la reproduire et la communiquer au public. Elle l’est aussi pour utiliser séparément le son et l’image (article L. 212-3 du code de la propriété intellectuelle). Un contrat signé avant l’arrivée de ces outils a peu de chances d’avoir prévu l’entraînement d’un modèle. Mieux vaut le relire avant d’ouvrir ses archives." },
    ],
    chez: "Dans nos coproductions, à partir de 10 000 € HT, le partage des recettes est proportionnel à l’apport de chacun et il est écrit avant le début de la production.",
    sources: [
      { titre: "US musicians’ union moves to expand AI lawsuit", editeur: "Music Business Worldwide", url: "https://www.musicbusinessworldwide.com/us-musicians-union-moves-to-expand-ai-lawsuit-against-universal-and-warner-citing-universals-spotify-and-tyger-deals/" },
      { titre: "Judge blocks musicians’ union from widening AI lawsuit for now", editeur: "Muzer", url: "https://muzer.ai/news/judge-denies-musicians-union-amend-ai-lawsuit-universal-warner" },
      { titre: "Indie labels on AI deals: consent first, and few takers so far", editeur: "Muzer", url: "https://muzer.ai/news/indie-labels-ai-licensing-consent-a2im-merlin-secretly" },
      { titre: "Article L. 212-3 du code de la propriété intellectuelle", editeur: "Légifrance", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043499669" },
    ],
  },
  {
    slug: "prouver-entrainement-ia",
    secteur: "Droit d’auteur et IA",
    date: "2026-12-29",
    titre: "Prouver qu’une œuvre a servi à entraîner une IA reste le point faible des auteurs",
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
    chez: "Notre démonstrateur cite treize textes de Victor Hugo mot pour mot. Chaque passage renvoie à sa source.",
    sources: [
      { titre: "Conclusions dans l’affaire C-250/25, Like Company", editeur: "Cour de justice de l’Union européenne", url: "https://curia.europa.eu/site/jcms/p1_1000088866/fr/conclusions-affaire-c-250/25-like-company" },
      { titre: "First Reflections on AG Szpunar’s Opinion in Like Company", editeur: "Kluwer Copyright Blog", url: "https://legalblogs.wolterskluwer.com/copyright-blog/first-reflections-on-ag-szpunars-opinion-in-like-company/" },
      { titre: "Dossier législatif de la proposition de loi", editeur: "Assemblée nationale", url: "https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N53359" },
      { titre: "Droits d’auteur et IA : l’Assemblée nationale bloque la loi", editeur: "Le Journal des Arts", url: "https://www.lejournaldesarts.fr/actualites/droits-dauteur-et-ia-lassemblee-nationale-bloque-la-loi-183923" },
    ],
  },
  {
    slug: "aides-creation-ia-2027",
    secteur: "Aides à la création",
    date: "2026-12-29",
    titre: "Aides à la création : il faudra dire si l’on utilise l’IA, et comment",
    chapo:
      "Le ministère de la Culture a publié le 16 décembre 2026 un cadre de référence pour ses aides. Il s’applique à partir de janvier 2027.",
    corps: [
      { p: "Les candidats devront joindre deux pièces à leur dossier : une déclaration sur l’honneur et une note d’intention. Ils y indiqueront s’ils recourent à l’IA, dans quel but, à quel degré et avec quels outils. L’absence d’IA se déclare aussi. Le ministère fournit des modèles, que chaque service peut adapter." },
      { h: "Ce qui est exclu, ce qui reste possible" },
      { p: "Les œuvres entièrement générées par l’IA n’auront plus accès à ces aides. Les projets qui mêlent travail humain et IA restent éligibles, à condition d’être transparents. Le Centre national du cinéma révise de son côté son règlement pour réserver ses aides aux œuvres qui ont au moins un auteur." },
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
    secteur: "Production d’avatars 2D et 3D",
    date: "2026-12-29",
    titre: "Comment signaler un avatar généré par l’IA au public",
    chapo:
      "Les obligations de transparence du règlement européen sur l’IA s’appliquent depuis le 2 août 2026. Voici ce qu’elles demandent à un musée, à une école ou à une marque qui met un personnage en ligne.",
    corps: [
      { p: "L’article 50 du règlement (UE) 2024/1689 distingue celui qui fournit le système et celui qui s’en sert. Le fournisseur conçoit l’outil pour que le public sache qu’il parle à une IA, sauf si c’est évident. Il marque aussi les contenus générés dans un format lisible par une machine. Pour les systèmes déjà sur le marché avant août, ce marquage avait un délai, qui a pris fin le 2 décembre 2026." },
      { p: "Celui qui diffuse un hypertrucage doit indiquer que le contenu a été généré ou manipulé. L’information est donnée clairement, au plus tard au premier contact." },
      { h: "Le cas des œuvres" },
      { p: "Le règlement prévoit un régime plus souple pour une œuvre manifestement artistique, satirique ou de fiction. L’existence du contenu généré doit être signalée, mais d’une manière qui ne gêne pas la présentation de l’œuvre. Un carton au générique ou une mention sur le cartel d’exposition peuvent convenir." },
      { h: "Personnage dessiné ou double réaliste" },
      { p: "Un Victor Hugo dessiné en 2D ne risque guère de passer pour une vidéo d’époque. Un double réaliste d’une personne vivante, si. En France, diffuser sans son accord l’image ou les paroles générées d’une personne est un délit quand le procédé n’est ni évident ni signalé. La peine peut atteindre deux ans de prison et 45 000 € d’amende en ligne (article 226-8 du code pénal)." },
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
];

export const jour = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
