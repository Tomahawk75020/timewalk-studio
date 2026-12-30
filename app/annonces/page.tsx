import type { Metadata } from "next";
import CartesAnnonces from "../../components/CartesAnnonces";
import Reseaux from "../../components/Reseaux";
import Tokens from "../../components/Tokens";
import { ANNONCES } from "../../lib/annonces";
import { fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

const DESCRIPTION = "Un stage au Studio Ferber et huit appels à collaboration : historiens, enseignants, juristes, artistes, formateurs, laboratoires et développeurs.";
export const metadata: Metadata = fiche("/annonces", "Annonces : stage, co-éditeurs, classes pilotes", DESCRIPTION, { image: `/annonces/${ANNONCES[0].slug}-partage.jpg` });

export default function AnnoncesPage() {
  return (
    <>
      <Ariane pas={[["Annonces", "/annonces"]]} />
      <section className="bloc">
        <div className="cadre">
          <h1 className="t1">Annonces</h1>
          <p className="chapo mt-6 mb-16">
            Un stage est ouvert au Studio Ferber. Nous cherchons aussi des
            historiens, des enseignants, des juristes, des artistes et des
            développeurs pour préparer la collection.
          </p>
          <CartesAnnonces liste={ANNONCES} une />
        </div>
      </section>
      <Tokens />
      <section className="bloc">
        <div className="cadre">
          <h2 className="t2">Recevoir les prochaines annonces</h2>
          <p className="mt-4">Nous les publions sur nos pages.</p>
          <Reseaux className="mt-6" />
        </div>
      </section>
    </>
  );
}
