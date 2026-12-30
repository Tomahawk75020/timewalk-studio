import Link from "next/link";
import type { Fiche } from "../lib/actu";
import Visuel from "./Visuel";

/** Une liste d'articles, une ligne chacun. « court » : sans le chapô. */
export default function Fil({ fiches, court = false }: { fiches: Fiche[]; court?: boolean }) {
  return (
    <ul className={`journal ${court ? "court" : ""}`}>
      {fiches.map((a) => (
        <li key={a.slug}>
          <Link href={`/actu-tech/${a.slug}`}>
            <Visuel slug={a.slug} secteur={a.secteur} />
            <span className="grid content-start gap-2">
              <span className="date">{a.secteur}, {a.quand}</span>
              <span className="t3">{a.titre}</span>
              {!court && <span className="petit">{a.chapo}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
