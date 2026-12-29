"use client";

import { useEffect, useRef, useState } from "react";

/* Vidéo muette en boucle. Elle ne se charge et ne tourne qu'à l'écran, et le visiteur peut l'arrêter. */
export default function Boucle({ nom, texte }: { nom: string; texte: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const arret = useRef(false);
  const [joue, setJoue] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    arret.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vue = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!arret.current) v.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    vue.observe(v);
    return () => vue.disconnect();
  }, []);

  function basculer() {
    const v = video.current;
    if (!v) return;
    arret.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div className="ecran boucle">
      <video
        ref={video}
        src={`/films/${nom}.mp4`}
        poster={`/films/${nom}.jpg`}
        aria-label={texte}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setJoue(true)}
        onPause={() => setJoue(false)}
      />
      <button type="button" onClick={basculer} aria-label={`${joue ? "Arrêter" : "Lire"} la vidéo : ${texte}`}>
        <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          {joue ? <path d="M4 3h3v12H4zM11 3h3v12h-3z" /> : <path d="M5 2l10 7-10 7z" />}
        </svg>
      </button>
    </div>
  );
}
