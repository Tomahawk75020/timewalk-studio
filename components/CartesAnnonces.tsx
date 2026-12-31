import Link from "next/link";
import type { Annonce } from "../lib/annonces";

export default function CartesAnnonces({ liste }: { liste: Annonce[] }) {
  return (
    <ul className="vignettes">
      {liste.map((a) => (
        <li key={a.slug}>
          <Link href={`/annonces/${a.slug}`}>
            <span className="photo"><img src={`/annonces/${a.slug}.jpg`} alt="" width={1600} height={1280} loading="lazy" /></span>
            <span className="grid content-start gap-3">
              <span className="date">{a.etat}</span>
              <span className="t2">{a.titre}</span>
              <span>{a.chapo}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
