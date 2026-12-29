"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useDefilement } from "./defilement";

export type Escale = { id: string; nom: string; an: number; dates: string; role: string };

const annee = (n: number) => (n < 0 ? `${-n} av. J.-C.` : String(n));

/** L'accueil : un curseur qui remonte le temps, de la figure la plus récente à la plus ancienne. */
export default function Remontee({ escales }: { escales: Escale[] }) {
  const { i, marche, aller, basculer } = useDefilement(escales.length, 3800, 1);
  const f = escales[i];
  const [an, setAn] = useState(f.an);
  const affiche = useRef(f.an);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      affiche.current = f.an;
      setAn(f.an);
      return;
    }
    const depart = affiche.current;
    const debut = performance.now();
    let image = requestAnimationFrame(function pas(t) {
      const k = Math.min(1, Math.max(0, (t - debut) / 900));
      affiche.current = Math.round(depart + (f.an - depart) * (1 - (1 - k) ** 3));
      setAn(affiche.current);
      if (k < 1) image = requestAnimationFrame(pas);
    });
    return () => cancelAnimationFrame(image);
  }, [f.an]);

  return (
    <div className="remontee" role="group" aria-label="Remonter le temps dans la collection">
      <Link href={`/collection#${f.id}`} className="cadran" aria-label={`${f.nom}, voir dans la collection`}>
        <img src={`/portraits/${escales[(i + escales.length - 1) % escales.length].id}.jpg`} alt="" width={640} height={800} />
        <img key={f.id} className="arrive" src={`/portraits/${f.id}.jpg`} alt="" width={640} height={800} />
        <span key={`b${f.id}`} className="balai" />
        <span className="compteur" aria-hidden="true">{annee(an)}</span>
      </Link>
      <div className="legende">
        <p className="t3">{f.nom}</p>
        <p className="petit">{f.role}. {f.dates.replace(/\.$/, "")}.</p>
      </div>
      <div className="reglette">
        <button type="button" onClick={basculer} aria-label={marche ? "Arrêter le défilement" : "Lancer le défilement"}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={marche ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M6 4l14 8-14 8z"} /></svg>
        </button>
        <span className="piste">
          <span className="crans" aria-hidden="true">
            {escales.map((e, n) => <i key={e.id} className={n <= i ? "vu" : ""} />)}
          </span>
          <input type="range" min={0} max={escales.length - 1} value={i} onChange={(e) => aller(+e.target.value)} aria-label="Choisir une figure" aria-valuetext={`${f.nom}, ${annee(f.an)}`} />
        </span>
      </div>
      {escales[i + 1] && <img src={`/portraits/${escales[i + 1].id}.jpg`} alt="" hidden />}
    </div>
  );
}
