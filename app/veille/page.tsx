import type { Metadata } from "next";
import Link from "next/link";
import Reseaux from "../../components/Reseaux";
import { ARTICLES, jour } from "../../lib/veille";

export const metadata: Metadata = {
  title: "Veille",
  description: "Droit d’auteur, avatars, hologrammes et aides à la création : l’actualité de l’IA pour les créateurs, avec ses sources.",
};

export default function VeillePage() {
  const [une, ...autres] = ARTICLES;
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
            <span className="petit">{jour(une.date)}</span>
          </span>
        </Link>
        <ul className="cartes deux mt-14">
          {autres.map((a) => (
            <li key={a.slug}>
              <Link href={`/veille/${a.slug}`}>
                <span className="date">{a.secteur}</span>
                <span className="t3">{a.titre}</span>
                <span className="petit">{a.chapo}</span>
              </Link>
            </li>
          ))}
          <li className="suivre">
            <h2 className="t3">Recevoir les prochains articles</h2>
            <p className="petit mt-3">Nous les annonçons sur nos pages.</p>
            <Reseaux className="mt-5" />
          </li>
        </ul>
      </div>
    </section>
  );
}
