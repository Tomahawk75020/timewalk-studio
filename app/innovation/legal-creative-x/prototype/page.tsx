import type { Metadata } from "next";
import Demonstrateur from "../../../../components/Demonstrateur";
import { fiche } from "../../../../lib/seo";
import Ariane from "../../../../components/Ariane";

export const metadata: Metadata = fiche("/innovation/legal-creative-x/prototype", "Prototype Legal Creative X",
  "Choisir des textes de Victor Hugo, déclarer un usage, enregistrer un accord, puis dialoguer avec un agent qui cite ses sources.");

export default function DemonstrateurPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <Ariane pas={[["Innovation", "/innovation"], ["Legal Creative X", "/innovation/legal-creative-x"], ["Prototype", "/innovation/legal-creative-x/prototype"]]} />
      <div className="mb-12 max-w-3xl">
        <p className="mb-4 text-[14px] text-studio-brass">
          Legal Creative X, prototype
        </p>
        <h1 className="font-serif text-[40px] leading-[1.1] md:text-[56px]">
          Des droits à la réponse, en cinq étapes
        </h1>
        <p className="mt-6 text-[17px] leading-[28px] text-studio-paper/80">
          Vous choisissez des textes de Victor Hugo, vous déclarez ce que vous
          voulez en faire, vous enregistrez un accord. L’agent répond ensuite à
          partir de ces seuls textes, et chaque question alimente le relevé
          d’usage.
        </p>
        <p className="mt-5 border-l-2 border-studio-slate pl-4 text-[15px] leading-[24px] text-studio-paper/80">
          Prototype : les prix sont fictifs, l’accord n’engage personne et rien
          n’est envoyé à un serveur. L’agent cite les textes mot pour mot, sans
          modèle génératif.
        </p>
      </div>
      <Demonstrateur />
    </div>
  );
}
