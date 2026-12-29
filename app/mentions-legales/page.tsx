import type { Metadata } from "next";
import Link from "next/link";
import { FIGURES } from "../../lib/collection";
import CREDITS from "../../lib/credits.json";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur, données personnelles et images du site timewalk.studio.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false },
};

const EN_COURS = "En cours d’immatriculation au RCS de Paris";

const LIGNES = [
  ["Éditeur", "Timewalk Studio, société par actions simplifiée"],
  ["Siège social", "6 rue Pierre Mouillard, 75020 Paris"],
  ["Capital social de Timewalk Studio", "100 €"],
  ["Immatriculation de Timewalk Studio (RCS)", EN_COURS],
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
            <dd className={valeur === EN_COURS ? "text-studio-brass" : ""}>{valeur}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-12 space-y-10 text-[16px] leading-[27px] text-studio-paper/80">
        <div>
          <h2 className="font-serif text-[28px] text-studio-paper">Données personnelles</h2>
          <p className="mt-3">
            Le site ne dépose pas de cookie de mesure d’audience. Les
            questions posées à l’avatar de Victor Hugo restent sur votre appareil et
            disparaissent quand vous quittez la page.{" "}
            {process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_MODEL &&
              "Si vous activez la conversation libre, réservée aux 15 ans et plus, vos questions et les réponses précédentes sont envoyées à Anthropic (États-Unis), qui les conserve environ trente jours. Timewalk ne les enregistre pas. "}
            Le prototype Legal Creative X
            enregistre l’accord et les questions dans le stockage local de votre
            navigateur. Le bouton « Effacer et recommencer » les supprime.
          </p>
          <p className="mt-3">
            Les informations saisies dans un formulaire nous sont transmises par
            e-mail, par l’intermédiaire du prestataire Resend (États-Unis). Elles
            servent uniquement à traiter votre demande ou, pour la liste
            d’ouverture, à vous prévenir. Vous pouvez demander à les consulter, à
            les corriger ou à les supprimer depuis la{" "}
            <Link href="/contact" className="lien">page de contact</Link>, et
            adresser une réclamation à la CNIL.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-[28px] text-studio-paper">Images</h2>
          <p className="mt-3">
            Les portraits de la collection reproduisent des œuvres et des
            photographies anciennes. Fichiers : Wikimedia Commons.
          </p>
          <ul className="mt-3">
            {CREDITS.map((c) => (
              <li key={c.id}>
                <a href={c.page} className="underline decoration-studio-brass/60 underline-offset-4 hover:text-studio-brass">
                  {FIGURES.find((f) => f.id === c.id)?.nom}
                </a>
                , {c.auteur ? `${c.auteur}, ` : ""}
                {c.licence.includes("BY-SA 4.0") ? (
                  <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" rel="license">{c.licence}</a>
                ) : (
                  c.licence
                )}
              </li>
            ))}
            <li>Pierre-Victor Continsouza, réclame pour le Pathé-Baby, 1924, domaine public</li>
          </ul>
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
