"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Volet = { titre: string; texte: string; href: string; lien: string; image: string; video?: string };

/** Les métiers, en panneaux inclinés comme les jambages du monogramme. Le panneau survolé s'ouvre et sa vidéo se lance. */
export default function Eventail({ volets }: { volets: Volet[] }) {
  const liste = useRef<HTMLUListElement>(null);
  const [actif, setActif] = useState(0);
  const [joue, setJoue] = useState(true);
  const [vu, setVu] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setJoue(false);
    const vue = new IntersectionObserver(([e]) => setVu(e.isIntersecting), { threshold: 0.15 });
    if (liste.current) vue.observe(liste.current);
    return () => vue.disconnect();
  }, []);

  useEffect(() => {
    liste.current?.querySelectorAll("li").forEach((li, n) => {
      const v = li.querySelector("video");
      if (n === actif && joue && vu) v?.play().catch(() => {});
      else v?.pause();
    });
  }, [actif, joue, vu]);

  return (
    <div className="eventail">
      <ul ref={liste}>
        {volets.map((v, n) => (
          <li key={v.titre} className={n === actif ? "ouvert" : ""} onPointerEnter={() => setActif(n)} onFocus={() => setActif(n)} onClick={() => setActif(n)}>
            {v.video ? (
              <video src={`/films/${v.video}.mp4`} poster={v.image} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
            ) : (
              <img src={v.image} alt="" loading="lazy" />
            )}
            <div>
              <h3 className="t2">{v.titre}</h3>
              <div className="detail">
                <p>{v.texte}</p>
                <Link href={v.href} className="lien">{v.lien}</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="cadre petit">
        <span>Images et vidéos réalisées ou retouchées avec l’IA par Timewalk, sauf le portrait de Balzac.</span>
        <button type="button" className="lien" onClick={() => setJoue(!joue)}>{joue ? "Arrêter les vidéos" : "Lire les vidéos"}</button>
      </p>
    </div>
  );
}
