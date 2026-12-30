import type { Metadata } from "next";
import Link from "next/link";
import Visuel from "../../components/Visuel";
import { LISTE_PROJETS } from "../../lib/projets";
import { FERBER } from "../../lib/site";
import { fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/innovation", "Innovation : avatars, droits et interprètes",
  "Le Conservatoire des interprètes, Legal Creative X et la recherche sur les avatars réalistes : les projets de Timewalk.");

export default function InnovationPage() {
  return (
    <>
      <Ariane pas={[["Innovation", "/innovation"]]} />
      <section className="bloc">
        <div className="cadre">
          <h1 className="t1">Innovation</h1>
          <p className="chapo mt-6">
            Nos trois projets se complètent. La recherche sur les avatars et le
            suivi des droits préparent un lieu, le Conservatoire, où les
            interprètes pourront transmettre leur travail.
          </p>
          <ul className="vignettes mt-16">
            {LISTE_PROJETS.map((p) => (
              <li key={p.slug}>
                <Link href={`/innovation/${p.slug}`}>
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
