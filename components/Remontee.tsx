"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Points from "./Points";
import { useDefilement } from "./defilement";

export type Escale = { id: string; nom: string; an: number; dates: string; role: string };

const annee = (n: number) => (n < 0 ? `${-n} av. J.-C.` : String(n));

/** L'ouverture du site : un visage de points traverse les siècles, de la figure la plus récente à la plus ancienne. */
export default function Remontee({ escales, children }: { escales: Escale[]; children: ReactNode }) {
  const { i, marche, aller, basculer } = useDefilement(escales.length, 5600, 1);
  const f = escales[i];
  const [an, setAn] = useState(f.an);
  const [points, setPoints] = useState(false);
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
      const k = Math.min(1, Math.max(0, (t - debut) / 1500));
      affiche.current = Math.round(depart + (f.an - depart) * (1 - (1 - k) ** 3));
      setAn(affiche.current);
      if (k < 1) image = requestAnimationFrame(pas);
    });
    return () => cancelAnimationFrame(image);
  }, [f.an]);

  return (
    <section className="remontee">
      <div className="scene">
        <span className="millesime" aria-hidden="true">
          {String(an).replace("-", "\u2212")}
        </span>
        {!points && <img src={`/portraits/${f.id}.jpg`} alt="" width={640} height={800} />}
        <Points i={i} pret={() => setPoints(true)} />
      </div>
      <div className="cadre">
        <div className="mots">{children}</div>
        <div className="frise" role="group" aria-label="Remonter le temps dans la collection">
          <p className="legende">
            <Link href={`/collection#${f.id}`} className="t2">{f.nom}</Link>
            <span className="petit">{f.role}. {f.dates.replace(/\.$/, "")}.</span>
          </p>
          <div className="reglette">
            <button type="button" onClick={basculer} aria-label={marche ? "Arrêter le défilement" : "Lancer le défilement"}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={marche ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M6 4l14 8-14 8z"} /></svg>
            </button>
            <span className="piste">
              <span className="crans" aria-hidden="true">
                {escales.map((e, n) => <i key={e.id} className={n === i ? "ici" : n < i ? "vu" : ""} />)}
              </span>
              <input type="range" min={0} max={escales.length - 1} value={i} onChange={(e) => aller(+e.target.value)} aria-label="Choisir une figure" aria-valuetext={`${f.nom}, ${annee(f.an)}`} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
