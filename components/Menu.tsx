"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MENU } from "../lib/site";

export default function Menu() {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => setOuvert(false), [chemin]);
  return (
    <>
      <button
        type="button"
        className="burger"
        aria-expanded={ouvert}
        aria-controls="menu"
        onClick={() => setOuvert(!ouvert)}
      >
        {ouvert ? "Fermer" : "Menu"}
      </button>
      <nav id="menu" aria-label="Menu principal" className={ouvert ? "ouvert" : ""}>
        {MENU.map(([href, nom]) => (
          <Link key={href} href={href} aria-current={chemin === href ? "page" : undefined}>
            {nom}
          </Link>
        ))}
        <Link href="/contact" className="appel" aria-current={chemin === "/contact" ? "page" : undefined}>
          Nous écrire
        </Link>
      </nav>
    </>
  );
}
