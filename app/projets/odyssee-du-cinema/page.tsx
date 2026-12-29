import type { Metadata } from "next";
import Link from "next/link";
import Visuel from "../../../components/Visuel";
import { LISTE_PROJETS } from "../../../lib/projets";
import { FERBER } from "../../../lib/site";

const P = LISTE_PROJETS[0];
export const metadata: Metadata = { title: P.titre, description: P.chapo };

const LIEUX = [
  ["Le musée", "Des collections sur l’histoire du cinéma, et des salles immersives où le visiteur entre dans les décors."],
  ["Les studios", "Des plateaux pour la production virtuelle, avec des murs d’images et de la captation en volume."],
  ["Le campus", "Des formations aux métiers de l’image, et des logements pour les étudiants."],
  ["La pépinière", "Des bureaux et un accompagnement pour les jeunes entreprises de l’image et de l’IA."],
  ["La salle", "Des projections, des concerts et des avant-premières."],
];

export default function OdysseePage() {
  return (
    <>
      <section className="bloc">
        <div className="cadre">
          <p className="date"><Link href="/projets" className="lien">Projets</Link>, {P.etat.toLowerCase()}</p>
          <h1 className="t1 mt-5">{P.titre}</h1>
          <p className="chapo mt-6">{P.chapo}</p>
          <div className="mt-14"><Visuel slug={P.slug} className="large" /></div>
          <p className="petit mt-4">Schéma d’intention. Il ne représente pas l’architecture du lieu.</p>
        </div>
      </section>
      <section className="clair bloc" aria-labelledby="t-lieux">
        <div className="cadre">
          <h2 id="t-lieux" className="t2">Cinq espaces à l’étude</h2>
          <dl className="filets mt-12">
            {LIEUX.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
          <p className="corps mt-10">
            Le projet est préparé par un consortium dont Timewalk est partenaire.
            Le programme, le site et le calendrier peuvent encore évoluer.
          </p>
        </div>
      </section>
      <section className="bloc" aria-labelledby="t-interpretes">
        <div className="cadre duo">
          <div className="grid content-start gap-6">
            <h2 id="t-interpretes" className="t2">Notre proposition : un Conservatoire des interprètes</h2>
            <p className="corps">
              Que devient le jeu d’une actrice ou d’un danseur quand une IA peut
              l’imiter ? Le Conservatoire serait l’endroit où un interprète, ou
              sa famille, dépose son travail et fixe ses conditions : ce qui peut
              être réutilisé, pour quel usage et à quel prix.
            </p>
            <p className="corps">
              Rien ne serait recréé sans cet accord. Le visiteur saurait toujours
              s’il regarde une archive ou une création de l’IA.
            </p>
          </div>
          <div className="grid content-start justify-items-start gap-6">
            <h3 className="t3">Un court-métrage sur le même sujet</h3>
            <p className="corps">
              Dans Ce qui demeure, une actrice de quarante-huit ans doit dire à
              son agence ce qu’elle souhaite transmettre de son jeu. C’est un
              projet des Productions du Capitaine Ferber.
            </p>
            <a className="lien" href={`${FERBER}/films/ce-qui-demeure`}>Lire la présentation du film</a>
            <Link href={`/contact?sujet=projet&projet=${P.contact}`} className="bouton mt-4">Nous écrire sur ce projet</Link>
          </div>
        </div>
      </section>
    </>
  );
}
