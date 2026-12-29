"use client";

import { useState } from "react";

/** Diffuser une page : LinkedIn, Facebook, e-mail et copie de l'adresse. */
export default function Partage({ adresse, titre }: { adresse: string; titre: string }) {
  const [copie, setCopie] = useState(false);
  const u = encodeURIComponent(adresse);
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
      <a className="lien" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">Partager sur LinkedIn</a>
      <a className="lien" href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">Partager sur Facebook</a>
      <a className="lien" href={`mailto:?subject=${encodeURIComponent(titre)}&body=${u}`}>Envoyer par e-mail</a>
      <button type="button" className="lien cursor-pointer" onClick={() => navigator.clipboard.writeText(adresse).then(() => setCopie(true), () => setCopie(false))}>
        <span aria-live="polite">{copie ? "Lien copié" : "Copier le lien"}</span>
      </button>
    </div>
  );
}
