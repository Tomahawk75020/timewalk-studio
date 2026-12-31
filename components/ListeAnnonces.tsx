"use client";

import Link from "next/link";
import { useState } from "react";
import { ANNONCES, PUBLICS, type Public } from "../lib/annonces";

/* La rubrique Annonces, avec un tri par public. Sans tri, la première annonce s'affiche en grand. */
export default function ListeAnnonces() {
  const [choix, setChoix] = useState<Public | null>(null);
  const liste = ANNONCES.filter((a) => !choix || a.pour.includes(choix));
  return (
    <>
      <div className="pastilles" role="group" aria-label="Trier les annonces par public">
        {[null, ...PUBLICS].map((p) => (
          <button key={p ?? "toutes"} type="button" aria-pressed={choix === p} onClick={() => setChoix(p)}>{p ?? "Toutes"}</button>
        ))}
      </div>
      <p className="petit mt-4 mb-10" aria-live="polite">{liste.length} annonce{liste.length > 1 ? "s" : ""}</p>
      <ul className="registre" key={choix ?? "toutes"}>
        {liste.map((a, i) => (
          <li key={a.slug} className={!choix && !i ? "tete-liste" : undefined}>
            <Link href={`/annonces/${a.slug}`}>
              <span className="photo"><img src={`/annonces/${a.slug}.jpg`} alt="" width={1600} height={1280} loading={i ? "lazy" : undefined} /></span>
              <span className="texte">
                <span className="date">{a.etat}</span>
                <span className={!choix && !i ? "t1" : "t2"}>{a.titre}</span>
                <span>{a.chapo}</span>
                <span className="petit">{a.faits[0][0]} : {a.faits[0][1]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
