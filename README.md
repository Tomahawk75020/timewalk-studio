# Timewalk Studio V2

Site et démonstrateur de Timewalk Studio (Next.js 15, React 19, Tailwind CSS 4).

## Organisation

- `app/layout.tsx` : en-tête, menu et pied de page communs
- `app/page.tsx` : accueil
- `app/collection`, `app/films`, `app/academy`, `app/offres`, `app/studio` : les pages du menu
- `app/droit-et-data/page.tsx` : page Droits et sources
- `app/contact/page.tsx` : page Contact
- `app/demonstrateur/page.tsx` : démonstrateur Legal Creative X
- `app/lyceens/page.tsx` : Espace Lycéens
- `app/mentions-legales/page.tsx` : mentions légales, numéro RCS à ajouter
- `app/globals.css` : couleurs et typographies

Le dossier `app/` et ses sous-dossiers sont indispensables. Si les fichiers sont
déposés à la racine du dépôt, le site ne peut pas être construit.

- `lib/site.ts` : films, dates de l'Academy (`SESSIONS`), tarif, menu
- `lib/collection.ts` : les figures de la collection ; portraits dans `public/portraits`
- `lib/hugo.ts` : la conversation avec Victor Hugo (mots de l’avatar, repères, règles) ; les citations sont dans
  `lib/corpus-hugo.json` et `lib/textes-hugo.json`, copiées de Wikisource, réactions de la salle non reprises.
  Pour ajouter une vidéo : déposer `public/films/<nom>.mp4`, puis la relier à un passage dans `PRISES`
- `components/Points.tsx` : les portraits en points de l’accueil ; `public/portraits/points.webp` suit
  l’ordre de `lib/collection.ts` (5 colonnes sur 5 rangs), à refaire si une figure change de place
- `components/Eventail.tsx` : les métiers en panneaux inclinés
- `lib/annonces.ts` : les annonces, une page par entrée ; images dans `public/annonces`
- `lib/actu.ts` : les articles de Raccord, le journal (adresse `/actu-tech`), les rubriques et la une (`EN_UNE`) ;
  images de partage dans `public/actu-tech`, une par article, avec son titre
- `lib/motifs.ts` : le dessin de chaque article et de chaque projet, classé par
  adresse. Un article sans dessin reçoit celui de sa rubrique
- `app/page.tsx` : la liste `METIERS` règle la partie Notre expertise ; vidéos
  `metier-*.mp4` dans `public/films`, avec une image du même nom
- `app/studio/page.tsx` : ajouter les photos des lieux dans `PHOTOS`
- `lib/projets.ts` : les projets ; une page par projet dans `app/innovation` (rubrique Innovation)
- `components/Reseaux.tsx` : liens LinkedIn, Facebook et Instagram, adresses dans `lib/site.ts`
- `public/marque` : logo officiel, charte de décembre 2026
- `lib/formulaires.ts` : les champs des formulaires. `si` affiche un champ selon
  la réponse à un autre. Un lien peut remplir le début du formulaire :
  `/contact?sujet=source&figure=curie`

## Référencement

- `lib/seo.ts` : titre, résumé, adresse de référence et image de partage. Toute nouvelle page l'utilise
- `app/sitemap.ts` : ajouter chaque nouvelle page à la liste `PAGES`
- `app/feed.xml` : flux RSS des articles et des annonces
- `app/api/indexnow` : signale les pages à Bing chaque lundi

## Les formulaires

Ils partent par Resend. Variables à créer dans Vercel (Settings, Environment
Variables), puis redéployer :

- `ANTHROPIC_API_KEY` et `ANTHROPIC_MODEL` : la conversation libre avec Victor Hugo (`app/api/hugo`). Sans ces deux variables, la page répond avec ses textes, sans modèle. Redéployer après un changement.
- `RESEND_API_KEY` : la clé du compte Resend
- `CONTACT_DESTINATAIRE` : l'adresse qui reçoit les messages
- `CONTACT_EXPEDITEUR` (facultatif) : l'expéditeur, une fois le domaine validé

Sans ces variables, le formulaire prépare un message que le visiteur copie, et
rien n'est transmis.

## Le démonstrateur

- `lib/corpus-hugo.json` : 13 textes de Victor Hugo (1856 à 1870), extraits
  copiés mot pour mot depuis Wikisource, avec la date et le lien
- `lib/droits.ts` : conditions, barème, accord et empreinte
- `lib/agent.ts` : choix du passage, verrou temporel, refus
- `components/Demonstrateur.tsx` : l'interface
- `tests/moteur.test.ts` : tests, à lancer avec `npm test`

Ce qui est simulé : le barème (constante `BAREME`), la facture et la valeur
juridique de l'accord. L'accord et le journal restent dans le navigateur du
visiteur. L'agent n'utilise pas de modèle génératif.

Ce qui reste à brancher : le corpus et la couche de droits d'Alien, les fiches
validées par la BnF, le journal du Legal Data Space, puis Gemini pour la
reformulation.

## Travailler en local

    npm install
    npm run dev

Le site s'ouvre sur http://localhost:3000.

## Mise en ligne

Vercel publie la branche `main` à chaque commit. Les autres branches reçoivent
une adresse de prévisualisation.

## La voix de l'avatar de Victor Hugo

`public/media/repliques-hugo.json` décrit chaque réponse : époque, phrase de liaison, segments, texte affiché
(`display_text`), texte à prononcer (`spoken_text`, SSML), sous-titres et droits. Il est produit à partir du corpus
par `npm run repliques` : ne pas le modifier à la main.

Pour ajouter un enregistrement, déposer le fichier puis relancer la commande :

- `public/media/clips/<id>_c1.mp4` : clip filmé, joué plein cadre avec ses sous-titres ;
- `public/media/audio/<id>_c1.mp3` : voix seule, jouée sur la boucle d'écoute, lèvres closes ;
- `<id>` est celui de l'entrée, sans son numéro et suivi de `_intro` pour la phrase de liaison.

Sans enregistrement, la voix française de l'appareil du visiteur lit `spoken_text`. Si l'appareil n'en a pas,
la réponse reste écrite.
