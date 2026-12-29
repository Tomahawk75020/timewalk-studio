"use client";

import { useState } from "react";
import type { FILMS } from "../lib/site";

/* La vidéo YouTube n'est chargée qu'après le clic : aucun cookie tiers avant. */
export default function Film({ film }: { film: (typeof FILMS)[number] }) {
  const [lu, setLu] = useState(false);
  return (
    <div className="ecran">
      {lu ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${film.video}?autoplay=1&rel=0&start=${film.debut}`}
          title={film.titre}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setLu(true)} aria-label={`Lire le film ${film.titre} (YouTube)`}>
          <img src={film.image} alt={film.alt} width={1280} height={720} loading="lazy" />
          <span className="lecture" aria-hidden="true">
            Lire le film
          </span>
        </button>
      )}
    </div>
  );
}
