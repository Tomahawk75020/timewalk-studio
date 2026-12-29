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

- `lib/site.ts` : films, dates de l'Academy, tarif, menu
- `lib/collection.ts` : les figures de la collection ; portraits dans `public/portraits`
- `lib/veille.ts` : les articles de la rubrique Veille ; visuels dans `public/veille`
- `components/Reseaux.tsx` : liens LinkedIn et Facebook, adresses dans `lib/site.ts`
- `public/marque` : logo officiel, charte de décembre 2026
- `lib/formulaires.ts` : les champs des formulaires

## Les formulaires

Ils partent par Resend. Variables à créer dans Vercel (Settings, Environment
Variables), puis redéployer :

- `RESEND_API_KEY` : la clé du compte Resend
- `CONTACT_DESTINATAIRE` : l'adresse qui reçoit les messages
- `CONTACT_EXPEDITEUR` (facultatif) : l'expéditeur, une fois le domaine validé

Sans ces variables, le site affiche LinkedIn et l'adresse postale à la place.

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
