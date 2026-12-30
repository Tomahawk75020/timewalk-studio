import type { Metadata } from "next";
import Link from "next/link";
import Ensemble from "../../../components/Ensemble";
import Visuel from "../../../components/Visuel";
import { LISTE_PROJETS } from "../../../lib/projets";
import { FERBER } from "../../../lib/site";
import { fiche } from "../../../lib/seo";
import Ariane from "../../../components/Ariane";

const P = LISTE_PROJETS[2];
export const metadata: Metadata = fiche("/innovation/conservatoire-des-interpretes", P.titre, P.chapo);

const GESTES = [
  ["Déposer", "Un interprète choisit ce qu’il confie : des rôles, une voix, des gestes, des carnets de travail."],
  ["Fixer ses conditions", "Il écrit ce qui peut être montré, étudié ou recréé, pour quels usages, pendant combien de temps et à quel prix."],
  ["Transmettre", "Des élèves, des metteurs en scène et des chercheurs travaillent à partir de ce dépôt, dans le cadre qu’il a fixé."],
  ["Être rémunéré", "Chaque usage autorisé est enregistré. Le compte revient à l’interprète, puis à ses ayants droit."],
];

export default function ConservatoirePage() {
  return (
    <>
      <Ariane pas={[["Innovation", "/innovation"], ["Conservatoire des interprètes", "/innovation/conservatoire-des-interpretes"]]} />
      <section className="bloc">
        <div className="cadre">
          <p className="date"><Link href="/innovation" className="lien">Innovation</Link>, {P.etat.toLowerCase()}</p>
          <h1 className="t1 mt-5">{P.titre}</h1>
          <p className="chapo mt-6">
            Que devient le jeu d’une actrice ou d’un danseur quand une IA peut
            l’imiter ? Nous imaginons un lieu où les interprètes déposent leur
            travail et décident eux-mêmes de ce qu’il deviendra.
          </p>
          <div className="mt-14"><Visuel slug={P.slug} className="large" /></div>
        </div>
      </section>
      <section className="clair bloc" aria-labelledby="t-gestes">
        <div className="cadre">
          <h2 id="t-gestes" className="t2">Comment il fonctionnerait</h2>
          <dl className="filets mt-12">
            {GESTES.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
          <p className="corps mt-10">
            Rien ne serait recréé sans accord écrit. Le visiteur saurait toujours
            s’il regarde une archive ou une création de l’IA.
          </p>
        </div>
      </section>
      <section className="bloc" aria-labelledby="t-film">
        <div className="cadre duo">
          <div className="grid content-start gap-6">
            <h2 id="t-film" className="t1">Ce qui demeure</h2>
            <p className="date">Court-métrage en développement, Les Productions du Capitaine Ferber</p>
          </div>
          <div className="grid content-start justify-items-start gap-6">
            <p className="chapo">
              Louise a quarante-huit ans. Elle est actrice. Un jour, son agence
              lui demande ce qu’elle souhaite transmettre de son jeu.
            </p>
            <p className="corps">
              Le film pose, par la fiction, la question que le Conservatoire
              cherche à résoudre : qui décide de ce qui reste d’une interprète ?
            </p>
            <a className="bouton vide" href={`${FERBER}/films/ce-qui-demeure`}>Découvrir le film</a>
          </div>
        </div>
      </section>
      <section className="clair bloc" aria-labelledby="t-suite">
        <div className="cadre grid justify-items-start gap-6">
          <h2 id="t-suite" className="t2">Participer à la préfiguration</h2>
          <p className="corps">
            Nous cherchons des comédiens, des danseurs, des musiciens, des écoles
            et des juristes pour définir les règles du dépôt. Les outils de suivi
            des droits sont étudiés dans{" "}
            <Link className="lien" href="/innovation/legal-creative-x">Legal Creative X</Link>.
          </p>
          <Link href={`/contact?sujet=projet&projet=${P.contact}`} className="bouton">Nous écrire sur ce projet</Link>
        </div>
      </section>

      <Ensemble slug={P.slug} />
    </>
  );
}
