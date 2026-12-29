import Link from "next/link";
import { LISTE_PROJETS } from "../lib/projets";

/** Le lien entre les trois projets, en bas de chacune de leurs pages. */
export default function Ensemble({ slug }: { slug: string }) {
  return (
    <section className="bloc" aria-labelledby="t-ensemble">
      <div className="cadre">
        <h2 id="t-ensemble" className="t2">Trois projets qui se complètent</h2>
        <ol className="filets mt-12">
          {LISTE_PROJETS.map((p) => (
            <li key={p.slug} className="rang">
              <span className="date">{p.role}</span>
              <span>
                <span className="t3 block">
                  {p.slug === slug ? p.titre : <Link href={`/innovation/${p.slug}`} className="lien">{p.titre}</Link>}
                </span>
                {p.apport}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
