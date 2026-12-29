import type { Metadata } from "next";
import Link from "next/link";
import Visuel from "../../components/Visuel";
import { LISTE_PROJETS } from "../../lib/projets";
import { FERBER } from "../../lib/site";

export const metadata: Metadata = {
  title: "Projets",
  description: "L’Odyssée du cinéma à Cannes et Legal Creative X : les projets collectifs auxquels Timewalk participe.",
};

export default function ProjetsPage() {
  return (
    <>
      <section className="bloc">
        <div className="cadre">
          <h1 className="t1">Projets</h1>
          <p className="chapo mt-6">
            Timewalk travaille aussi avec d’autres, sur des projets plus longs :
            un lieu pour le cinéma à Cannes, et un programme de recherche sur les
            droits des œuvres à l’heure de l’IA.
          </p>
          <ul className="vignettes paire mt-16">
            {LISTE_PROJETS.map((p) => (
              <li key={p.slug}>
                <Link href={`/projets/${p.slug}`}>
                  <Visuel slug={p.slug} />
                  <span className="grid content-start gap-3">
                    <span className="date">{p.etat}</span>
                    <span className="t2">{p.titre}</span>
                    <span>{p.chapo}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="clair bloc">
        <div className="cadre grid justify-items-start gap-6">
          <h2 className="t2">Et des films à écrire</h2>
          <p className="corps">
            Sept figures de la collection ont aussi un projet de film. Il est
            porté par notre label de cinéma, les Productions du Capitaine Ferber.
          </p>
          <a href={`${FERBER}/films`} className="bouton">Voir les projets de films</a>
        </div>
      </section>
    </>
  );
}
