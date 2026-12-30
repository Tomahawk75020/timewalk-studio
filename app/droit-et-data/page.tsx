import type { Metadata } from "next";
import Link from "next/link";
import { fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/droit-et-data", "Droits et sources",
  "Comment Timewalk choisit ses textes, cite ses sources et demande les accords avant de créer un avatar.");

const ETAPES = [
  {
    numero: "01",
    titre: "Recherche de ressource vérifiée",
    texte: "Identification et sélection de corpus qualifiés (ex. BnF / Gallica).",
  },
  {
    numero: "02",
    titre: "Déclaration d’usage",
    texte:
      "Qualification précise du contexte pédagogique, culturel ou commercial.",
  },
  {
    numero: "03",
    titre: "Fiche de droits, conditions et prix",
    texte:
      "Formalisation lisible par machine (ai.txt, C2PA, ISCC) et contrat de données.",
  },
  {
    numero: "04",
    titre: "Accord préalable et traçabilité",
    texte:
      "Archivage des autorisations, journal des interactions et information du public qu’il dialogue avec un système d’IA (AI Act, art. 50).",
  },
];

export default function DroitEtDataPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Ariane pas={[["Droits et sources", "/droit-et-data"]]} />
      <div className="mb-16 max-w-3xl border-b border-studio-slate/40 pb-12">
        <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.28em] text-studio-slate">
          Droits et sources
        </p>
        <h1 className="font-serif text-[44px] leading-[1.08] md:text-[56px] md:leading-[60px] text-studio-paper">
          Savoir d’où vient chaque réponse.
        </h1>
        <p className="mt-6 text-[16px] leading-[26px] text-studio-paper/80">
          Nous construisons avec le{" "}
          <strong className="font-semibold text-studio-paper">
            Legal Data Space
          </strong>{" "}
          un cadre juridique et technique permettant de tracer les sources,
          protéger les créateurs et assurer une rémunération équitable des
          contenus.
        </p>
      </div>

      <div className="mb-20">
        <p className="mb-8 text-[12px] font-medium uppercase tracking-[0.28em] text-studio-brass">
          Les quatre étapes de Legal Creative X
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ETAPES.map((etape) => (
            <div
              key={etape.numero}
              className="border-t-2 border-studio-slate bg-studio-anthracite p-6"
            >
              <span className="text-[12px] font-medium uppercase tracking-[0.28em] text-studio-slate">
                Étape {etape.numero}
              </span>
              <h2 className="mt-3 font-serif text-[26px] leading-[32px] text-studio-paper">
                {etape.titre}
              </h2>
              <p className="mt-3 text-[15px] leading-[24px] text-studio-paper/75">
                {etape.texte}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/innovation/legal-creative-x/prototype"
          className="mt-12 inline-block border border-studio-paper bg-studio-paper px-7 py-4 text-[15px] font-semibold text-studio-black transition hover:border-studio-brass hover:bg-transparent hover:text-studio-paper"
        >
          Essayer ces quatre étapes
        </Link>
      </div>
    </section>
  );
}
