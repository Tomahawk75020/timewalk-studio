"use client";

import Link from "next/link";
import { useState } from "react";
import type { Fiche } from "./Une";
import Visuel from "./Visuel";

/** La liste d'Actu Tech, avec un tri par rubrique. */
export default function Fil({ fiches }: { fiches: Fiche[] }) {
  const [rubrique, setRubrique] = useState("");
  const liste = fiches.filter((f) => !rubrique || f.secteur === rubrique);
  return (
    <>
      <div className="pastilles mt-14" role="group" aria-label="Choisir une rubrique">
        {["", ...new Set(fiches.map((f) => f.secteur))].map((s) => (
          <button key={s} type="button" aria-pressed={s === rubrique} onClick={() => setRubrique(s)}>
            {s || "Tout"}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{liste.length} {liste.length > 1 ? "articles" : "article"}</p>
      <ul className="vignettes mt-12">
        {liste.map((a, n) => (
          <li key={a.slug} className={n === 0 && !rubrique ? "premiere" : ""}>
            <Link href={`/actu-tech/${a.slug}`}>
              <Visuel slug={a.slug} secteur={a.secteur} />
              <span className="grid content-start gap-3">
                <span className="date">{a.secteur}, {a.quand}</span>
                <span className={n === 0 && !rubrique ? "t1" : "t3"}>{a.titre}</span>
                <span className="petit">{a.chapo}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
