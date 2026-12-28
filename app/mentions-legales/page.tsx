import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false },
};

const A_COMPLETER = "À compléter avant l’ouverture au public";

const LIGNES = [
  ["Éditeur", "Timewalk Studio, société par actions simplifiée"],
  ["Siège social", "6 rue Pierre Mouillard, 75020 Paris"],
  ["Capital social de Timewalk Studio", A_COMPLETER],
  ["Immatriculation de Timewalk Studio (RCS)", A_COMPLETER],
  [
    "Présidente",
    "TSA Conseils (Tomahawk.legal), société par actions simplifiée unipersonnelle au capital social de 471 420,70 €, dont le siège social est situé 34 rue de la Justice, 75020 Paris, immatriculée au Registre du commerce et des sociétés de Paris sous le numéro 951 788 306, représentée par M. Thomas Saint-Aubin, en qualité de président",
  ],
  ["Directeur de la publication", "M. Thomas Saint-Aubin"],
  ["Contact", "contact@timewalk.studio"],
  ["Hébergeur", "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis"],
];

export default function MentionsPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
      <h1 className="font-serif text-[40px] leading-[1.1] md:text-[56px]">
        Mentions légales
      </h1>
      <dl className="mt-10 divide-y divide-studio-paper/15 border-y border-studio-paper/15 text-[16px] leading-[26px]">
        {LIGNES.map(([nom, valeur]) => (
          <div key={nom} className="grid gap-1 py-4 sm:grid-cols-[240px_1fr]">
            <dt className="text-studio-slate">{nom}</dt>
            <dd className={valeur === A_COMPLETER ? "text-studio-brass" : ""}>{valeur}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-12 space-y-10 text-[16px] leading-[27px] text-studio-paper/80">
        <div>
          <h2 className="font-serif text-[28px] text-studio-paper">Données personnelles</h2>
          <p className="mt-3">
            Le site ne dépose pas de cookie de mesure d’audience. Le démonstrateur
            enregistre l’accord et les questions dans le stockage local de votre
            navigateur. Le bouton « Effacer et recommencer » les supprime.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-[28px] text-studio-paper">Textes cités</h2>
          <p className="mt-3">
            Les textes de Victor Hugo appartiennent au domaine public. Les
            transcriptions proviennent de{" "}
            <a
              href="https://fr.wikisource.org/wiki/Auteur:Victor_Hugo"
              className="underline decoration-studio-brass/60 underline-offset-4 hover:text-studio-brass"
            >
              Wikisource
            </a>
            , sous licence CC BY-SA 4.0. Chaque citation renvoie à sa page
            d’origine.
          </p>
        </div>
      </div>
    </section>
  );
}
