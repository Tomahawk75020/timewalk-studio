import type { Metadata } from "next";
import Link from "next/link";
import Reseaux from "../../components/Reseaux";
import { ARTICLES, actualite, mois } from "../../lib/veille";

export const metadata: Metadata = {
  title: "Veille",
  description: "Droit d’auteur, avatars, hologrammes et aides à la création : l’actualité de l’IA pour les créateurs, avec ses sources.",
};

export default function VeillePage() {
  const [une, ...autres] = ARTICLES;
  const groupes = [...new Set(autres.map((a) => mois(a.date)))].map((m) => ({ m, liste: autres.filter((a) => mois(a.date) === m) }));
  return (
    <section className="bloc">
      <div className="cadre">
        <h1 className="t1">Veille</h1>
        <p className="chapo mt-6">
          Nous suivons le droit et les techniques qui touchent nos métiers : les
          avatars, les hologrammes, le droit d’auteur et la rémunération des
          artistes. Chaque article cite ses sources.
        </p>
        <Link href={`/veille/${une.slug}`} className="une mt-16">
          <span className="grid content-start gap-4">
            <span className="date">{une.secteur}</span>
            <span className="t1">{une.titre}</span>
          </span>
          <span className="grid content-start gap-4">
            <span className="chapo">{une.chapo}</span>
            <span className="petit">{actualite(une)}</span>
          </span>
        </Link>
        {groupes.map(({ m, liste }) => (
          <section key={m} className="mt-20" aria-label={m}>
            <h2 className="t2">{m}</h2>
            <ul className="cartes deux mt-8">
              {liste.map((a) => (
                <li key={a.slug}>
                  <Link href={`/veille/${a.slug}`}>
                    <span className="date">{a.secteur}</span>
                    <span className="t3">{a.titre}</span>
                    <span className="petit">{a.chapo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="mt-20">
          <h2 className="t2">Recevoir les prochains articles</h2>
          <p className="mt-4">Nous les annonçons sur nos pages.</p>
          <Reseaux className="mt-6" />
        </div>
      </div>
    </section>
  );
}
