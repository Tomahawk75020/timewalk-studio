import Link from "next/link";
import { RUBRIQUES } from "../lib/actu";

/** Les rubriques d'Actu Tech. « active » : le slug de la page en cours, vide pour la une. */
export default function Rubriques({ active = "" }: { active?: string }) {
  return (
    <nav className="rubriques mt-10" aria-label="Rubriques d’Actu Tech">
      {[{ slug: "", nom: "À la une" }, ...RUBRIQUES].map((r) => (
        <Link key={r.slug} href={r.slug ? `/actu-tech/rubrique/${r.slug}` : "/actu-tech"} aria-current={r.slug === active ? "page" : undefined}>
          {r.nom}
        </Link>
      ))}
    </nav>
  );
}
