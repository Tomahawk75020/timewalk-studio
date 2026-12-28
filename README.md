# Timewalk Studio V2

Site vitrine de Timewalk Studio (Next.js 15, React 19, Tailwind CSS 4).

## Organisation

- `app/layout.tsx` : en-tête, menu et pied de page communs
- `app/page.tsx` : accueil
- `app/studio/page.tsx` : page Le Studio
- `app/droit-et-data/page.tsx` : page Droit & Data
- `app/contact/page.tsx` : page Contact
- `app/globals.css` : couleurs et typographies

Le dossier `app/` et ses sous-dossiers sont indispensables. Si les fichiers sont
déposés à la racine du dépôt, le site ne peut pas être construit.

## Travailler en local

    npm install
    npm run dev

Le site s'ouvre sur http://localhost:3000.

## Mise en ligne

Vercel publie la branche `main` à chaque commit. Les autres branches reçoivent
une adresse de prévisualisation.
