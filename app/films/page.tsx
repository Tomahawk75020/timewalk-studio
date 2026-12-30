import type { Metadata } from "next";
import Link from "next/link";
import Film from "../../components/Film";
import { FILMS } from "../../lib/site";
import { fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/films", "Films réalisés avec l’IA",
  "Les films réalisés par Timewalk avec l’IA pour le consortium AI is Law, l’ACE, l’AFDIT et la Phenix League. Quatre productions à regarder en ligne.");

export default function FilmsPage() {
  return (
    <>
      <Ariane pas={[["Films", "/films"]]} />
      <section className="bloc">
        <div className="cadre">
          <h1 className="t1">Films</h1>
          <p className="chapo mt-6">
            Quatre productions réalisées avec l’IA, du scénario au montage. Elles
            contiennent des images générées.
          </p>
          <div className="mt-16 grid gap-24">
            {FILMS.map((f) => (
              <article key={f.id} className="grid items-end gap-8 lg:grid-cols-[2fr_1fr]">
                <Film film={f} />
                <div>
                  <h2 className="t2">{f.titre}</h2>
                  <p className="date mt-3">{f.pour}</p>
                  {f.date && <p className="date">{f.date}</p>}
                  <p className="mt-4">{f.texte}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="petit mt-14">
            La lecture charge la vidéo depuis YouTube, qui peut alors déposer ses
            propres cookies.
          </p>
        </div>
      </section>
      <section className="clair bloc">
        <div className="cadre grid justify-items-start gap-6">
          <h2 className="t2">Un film à produire ?</h2>
          <p className="corps">
            Film institutionnel, série de formats courts, personnage récurrent :
            nos packs commencent à 1 000 € HT.
          </p>
          <Link href="/offres" className="bouton">Voir les offres</Link>
        </div>
      </section>
    </>
  );
}
