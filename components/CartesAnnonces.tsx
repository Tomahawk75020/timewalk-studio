import Link from "next/link";
import type { Annonce } from "../lib/annonces";

export default function CartesAnnonces({ liste, une = false }: { liste: Annonce[]; une?: boolean }) {
  return (
    <ul className="vignettes">
      {liste.map((a, i) => (
        <li key={a.slug} className={une && !i ? "premiere" : undefined}>
          <Link href={`/annonces/${a.slug}`}>
            <span className="photo"><img src={`/annonces/${a.slug}.jpg`} alt="" width={1600} height={1280} loading={une && !i ? undefined : "lazy"} /></span>
            <span className="grid content-start gap-3">
              <span className="date">{a.etat}</span>
              <span className={une && !i ? "t1" : "t2"}>{a.titre}</span>
              <span>{a.chapo}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
