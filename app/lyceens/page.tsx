import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Espace Lycéens",
  description:
    "Trois activités de classe pour interroger Victor Hugo et vérifier ses sources avec le démonstrateur Timewalk.",
};

const ACTIVITES = [
  {
    titre: "Retrouver le texte derrière la citation",
    duree: "20 minutes",
    texte:
      "Posez une question à l’agent, puis ouvrez la source. Que dit le paragraphe d’avant ? À qui Hugo s’adresse-t-il ? La citation garde-t-elle le même sens une fois replacée dans son contexte ?",
  },
  {
    titre: "Remonter le temps",
    duree: "30 minutes",
    texte:
      "Posez la même question en plaçant Hugo en 1856, puis en 1869. Notez ce que l’agent peut citer à chaque date et cherchez ce qui s’est passé entre les deux.",
  },
  {
    titre: "Faire taire l’agent",
    duree: "20 minutes",
    texte:
      "Cherchez une question à laquelle il refuse de répondre. Expliquez pourquoi, puis comparez avec la réponse d’un assistant IA généraliste. Laquelle pourriez-vous vérifier ?",
  },
];

export default function LyceensPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="max-w-3xl">
        <h1 className="font-serif text-[40px] leading-[1.1] md:text-[56px]">
          Espace Lycéens
        </h1>
        <p className="mt-6 text-[17px] leading-[28px] text-studio-paper/80">
          Un élève pose une question à Victor Hugo, reçoit un passage daté et
          peut ouvrir le texte complet. Ces trois activités se font avec le
          démonstrateur, sans créer de compte.
        </p>
      </div>
      <ol className="mt-14 divide-y divide-studio-paper/15 border-y border-studio-paper/15">
        {ACTIVITES.map((a) => (
          <li key={a.titre} className="grid gap-4 py-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
            <div>
              <h2 className="font-serif text-[28px] leading-[34px]">{a.titre}</h2>
              <p className="mt-2 text-[15px] text-studio-brass">{a.duree}</p>
            </div>
            <p className="text-[17px] leading-[28px] text-studio-paper/80">{a.texte}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12 flex flex-wrap gap-4">
        <Link
          href="/demonstrateur"
          className="bg-studio-brass px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-studio-black transition hover:bg-studio-paper"
        >
          Ouvrir le démonstrateur
        </Link>
        <a
          href="mailto:contact@timewalk.studio?subject=Espace%20Lyc%C3%A9ens"
          className="border border-studio-paper/30 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] transition hover:border-studio-brass hover:text-studio-brass"
        >
          Proposer votre classe
        </a>
      </div>
      <p className="mt-8 max-w-3xl text-[15px] leading-[24px] text-studio-paper/75">
        Les questions restent dans le navigateur de l’élève. Demandez aux élèves
        de ne pas écrire de nom dans les champs du formulaire.
      </p>
    </section>
  );
}
