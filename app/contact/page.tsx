import type { Metadata } from "next";
import Ecrire from "../../components/Ecrire";
import Reseaux from "../../components/Reseaux";
import { ANNONCES } from "../../lib/annonces";
import { FIGURES } from "../../lib/collection";
import { AUTRE_FIGURE, PROJETS, SUJETS, type Valeurs } from "../../lib/formulaires";
import { ADRESSE } from "../../lib/site";
import { fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/contact", "Contact : écrire au studio, Paris 20e",
  "Un film, un avatar, un tournage, une inscription à l’Academy ou une source à proposer : écrivez à l’équipe de Timewalk, à Paris 20e.");

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/* Un lien peut préparer le formulaire : /contact?sujet=source&figure=curie */
export default async function ContactPage({ searchParams }: Props) {
  const { sujet, figure, projet, annonce } = await searchParams;
  const nom = figure === "autre" ? AUTRE_FIGURE : FIGURES.find((f) => f.id === figure)?.nom;
  const offre = ANNONCES.find((a) => a.slug === annonce);
  const defaut: Valeurs = {
    ...(typeof sujet === "string" && Object.hasOwn(SUJETS, sujet) && { sujet: SUJETS[sujet as keyof typeof SUJETS] }),
    ...(nom && { figure: nom }),
    ...(typeof projet === "string" && Object.hasOwn(PROJETS, projet) && { projet: PROJETS[projet as keyof typeof PROJETS] }),
    ...(offre && { annonce: offre.court }),
  };
  return (
    <section className="clair bloc">
      <Ariane pas={[["Contact", "/contact"]]} />
      <div className="cadre duo">
        <div>
          <h1 className="t1">Nous écrire</h1>
          <p className="corps mt-6">
            Choisissez ce qui vous amène, le formulaire s’adapte. Nous répondons
            par e-mail.
          </p>
          <p className="corps mt-6">
            Timewalk Studio, au Studio Ferber
            <br />
            {ADRESSE}
          </p>
          <Reseaux className="mt-8" />
        </div>
        <Ecrire key={JSON.stringify(defaut)} nom="contact" defaut={defaut} />
      </div>
    </section>
  );
}
