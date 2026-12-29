import type { Metadata } from "next";
import Fil from "../../components/Fil";
import Reseaux from "../../components/Reseaux";
import { FICHES } from "../../lib/actu";
import { fiche } from "../../lib/seo";

export const metadata: Metadata = fiche("/actu-tech", "Actu Tech : IA, droit d’auteur et avatars",
  "Droit d’auteur, avatars, hologrammes et aides à la création : l’actualité de l’IA pour les créateurs, avec ses sources.");

export default function ActuTechPage() {
  return (
    <section className="bloc">
      <div className="cadre">
        <h1 className="t1">Actu Tech</h1>
        <p className="chapo mt-6">
          Les techniques et les règles qui changent nos métiers : avatars,
          hologrammes, droit d’auteur, rémunération des artistes. Chaque article
          cite ses sources.
        </p>
        <Fil fiches={FICHES} />
        <div className="mt-20">
          <h2 className="t2">Recevoir les prochains articles</h2>
          <p className="mt-4">Nous les annonçons sur nos pages.</p>
          <Reseaux className="mt-6" />
        </div>
      </div>
    </section>
  );
}
