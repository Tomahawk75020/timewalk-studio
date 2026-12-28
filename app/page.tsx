import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="max-w-3xl">
        <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.28em] text-studio-brass">
          Studio de création IA &amp; Plateforme patrimoniale
        </p>
        <h1 className="font-serif text-[46px] leading-[1.08] md:text-[64px] md:leading-[68px] text-studio-paper">
          Faites dialoguer vos publics avec les grandes œuvres du patrimoine.
        </h1>
        <p className="mt-6 text-[17px] leading-[28px] text-studio-paper/80">
          Timewalk Studio conçoit des avatars 2D/3D et des expériences immersives
          propulsées par l’écosystème Google, ancrées dans les textes du domaine
          public et sécurisées par le Legal Data Space.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/droit-et-data"
            className="bg-studio-brass px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.28em] text-studio-black transition hover:bg-studio-paper"
          >
            Droit &amp; Transparence
          </Link>
          <Link
            href="/studio"
            className="border border-studio-paper/30 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.28em] text-studio-paper transition hover:border-studio-brass hover:text-studio-brass"
          >
            Découvrir le Studio
          </Link>
        </div>
      </div>

      <div className="mt-20 border-t border-b border-studio-brass/40 py-10">
        <p className="font-serif italic text-[28px] leading-[36px] text-studio-paper">
          « On ne fait pas parler un mort. On fait dialoguer avec une œuvre. »
        </p>
        <p className="mt-3 text-[15px] leading-[24px] text-studio-paper/75 max-w-3xl">
          Chaque avatar 2D s’appuie sur un corpus identifié, traçable et sourcé.
          Il ne prétend pas être l’auteur.
        </p>
      </div>
    </section>
  );
}
