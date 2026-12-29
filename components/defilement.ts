"use client";

import { useEffect, useState } from "react";

/** Avance d'un cran toutes les `delai` millisecondes. À l'arrêt si l'appareil demande moins d'animations. */
export function useDefilement(total: number, delai: number, depart = 0) {
  const [i, setI] = useState(depart);
  const [marche, setMarche] = useState(false);
  useEffect(() => setMarche(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!marche) return;
    const t = setTimeout(() => setI((n) => (n + 1) % total), delai);
    return () => clearTimeout(t);
  }, [marche, i, total, delai]);
  return { i, marche, aller: (n: number) => { setMarche(false); setI(n); }, basculer: () => setMarche((m) => !m) };
}
