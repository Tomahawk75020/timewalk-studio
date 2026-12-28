import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Droit & Data" };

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
    titre: "Fiche de droits, conditions & prix",
    texte:
      "Formalisation lisible par machine (ai.txt, C2PA, ISCC) et contrat de données.",
  },
  {
    numero: "04",
    titre: "Accord préalable & traçabilité",
    texte:
      "Archivage des autorisations, journal des interactions et information du public qu’il dialogue avec un système d’IA (AI Act, art. 50).",
  },
];

export default function DroitEtDataPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-16 max-w-3xl border-b border-studio-slate/40 pb-12">
        <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.28em] text-studio-slate">
          Droit, Souveraineté &amp; Traçabilité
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
          Notre méthode de sécurisation en 4 étapes : socle Legal Creative X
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
          href="/demonstrateur"
          className="mt-12 inline-block bg-studio-brass px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-studio-black transition hover:bg-studio-paper"
        >
          Essayer ces quatre étapes
        </Link>
      </div>
    </section>
  );
}
