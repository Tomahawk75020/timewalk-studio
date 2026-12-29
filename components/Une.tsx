"use client";

import Link from "next/link";
import { useDefilement } from "./defilement";
import Visuel from "./Visuel";

export type Fiche = { slug: string; secteur: string; titre: string; chapo: string; quand: string };

/** Les derniers articles d'Actu Tech, qui se relaient à l'accueil. */
export default function Une({ fiches }: { fiches: Fiche[] }) {
  const { i, marche, aller, basculer } = useDefilement(fiches.length, 6500);
  const a = fiches[i];
  return (
    <div className="releve">
      <Link href={`/actu-tech/${a.slug}`} className="grande">
        <span key={a.slug} className="fondu">
          <Visuel slug={a.slug} secteur={a.secteur} />
          <span className="date mt-6 block">{a.secteur}, {a.quand}</span>
          <span className="t2 mt-2 block">{a.titre}</span>
          <span className="corps mt-3 block">{a.chapo}</span>
        </span>
      </Link>
      <div>
        <ul>
          {fiches.map((x, n) => (
            <li key={x.slug}>
              <button type="button" aria-pressed={n === i} onClick={() => aller(n)}>
                <span className="t3">{x.titre}</span>
                <span className="date">{x.secteur}</span>
                {n === i && marche && <span className="jauge" />}
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="lien mt-6" onClick={basculer}>
          {marche ? "Arrêter le défilement" : "Lancer le défilement"}
        </button>
      </div>
    </div>
  );
}
