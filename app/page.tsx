import Link from "next/link";
import corpus from "../lib/corpus-hugo.json";

const EXEMPLE = corpus.find((t) => t.id === "duvernois")!;

const PARCOURS = [
  ["Rechercher", "Sélectionner des textes identifiés, datés et reliés à leur source."],
  ["Déclarer", "Préciser l’organisme, le canal, la durée et la nature de l’usage."],
  ["Convenir", "Lire la fiche de droits, connaître le prix, enregistrer l’accord."],
  ["Dialoguer", "Interroger l’auteur à partir des seuls textes autorisés."],
];

const bouton =
  "px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] transition";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-serif text-[44px] leading-[1.06] md:text-[62px]">
            Faites dialoguer vos publics avec les grandes œuvres du patrimoine.
          </h1>
          <p className="mt-6 text-[17px] leading-[28px] text-studio-paper/80">
            Timewalk Studio développe une plateforme d’avatars et d’agents
            conversationnels fondés sur des textes du domaine public. Musées,
            enseignants et éditeurs savent quels textes ils utilisent, à quelles
            conditions et à quel prix.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/demonstrateur"
              className={`${bouton} bg-studio-brass text-studio-black hover:bg-studio-paper`}
            >
              Interroger Victor Hugo
            </Link>
            <Link
              href="/lyceens"
              className={`${bouton} border border-studio-paper/30 hover:border-studio-brass hover:text-studio-brass`}
            >
              Espace Lycéens
            </Link>
          </div>
        </div>
        <figure className="border-y-2 border-studio-brass bg-studio-anthracite p-7 md:p-9">
          <p className="text-[16px] text-studio-paper/80">Qu’est-ce que la liberté ?</p>
          <blockquote className="mt-5 font-serif text-[25px] leading-[34px] md:text-[29px] md:leading-[39px]">
            «&nbsp;{EXEMPLE.passages[0].texte}&nbsp;»
          </blockquote>
          <figcaption className="mt-6 text-[14px] leading-[22px] text-studio-paper/75">
            Victor Hugo,{" "}
            <a
              href={EXEMPLE.source}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-studio-brass/60 underline-offset-4 hover:text-studio-brass"
            >
              {EXEMPLE.titre}
            </a>
            , {EXEMPLE.date}. Réponse extraite du démonstrateur.
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-studio-brass/40 bg-studio-anthracite">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="font-serif text-[28px] italic leading-[36px]">
            « On ne fait pas parler un mort. On fait dialoguer avec une œuvre. »
          </p>
          <p className="mt-4 max-w-3xl text-[16px] leading-[26px] text-studio-paper/80">
            Chaque avatar s’appuie sur un corpus identifié, traçable et sourcé.
            Il ne prétend pas être l’auteur, et il se tait quand aucun texte ne
            permet de répondre.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="max-w-3xl font-serif text-[36px] leading-[1.15] md:text-[44px]">
          Un accord avant chaque dialogue
        </h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PARCOURS.map(([titre, texte], i) => (
            <li key={titre} className="border-t border-studio-slate pt-5">
              <h3 className="font-serif text-[25px]">
                <span className="mr-3 text-studio-slate">{i + 1}</span>
                {titre}
              </h3>
              <p className="mt-3 text-[16px] leading-[25px] text-studio-paper/80">{texte}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-3xl text-[16px] leading-[26px] text-studio-paper/80">
          La facture sépare la rémunération des contenus, les coûts techniques et
          le prix du service. Ce parcours s’appelle Legal Creative X. Nous le
          développons avec le Legal Data Space.{" "}
          <Link
            href="/droit-et-data"
            className="underline decoration-studio-brass/60 underline-offset-4 hover:text-studio-brass"
          >
            Voir la méthode
          </Link>
        </p>
      </section>
    </>
  );
}
