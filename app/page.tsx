import Link from "next/link";
import Ecrire from "../components/Ecrire";
import Film from "../components/Film";
import { FIGURES } from "../lib/collection";
import Reseaux from "../components/Reseaux";
import { ARTICLES } from "../lib/veille";
import { FILMS, SESSION, TARIF } from "../lib/site";

const ETAPES = [
  ["Déjà livrés", "Trois films", "Adopte un assistant, AI is Law et le film de lancement de la Phenix League."],
  ["Octobre 2026", "Première session de l’Academy", "Deux jours au Studio Ferber, puis une soirée de projection en décembre."],
  ["Janvier 2027", "Début de production des avatars 2D", "Le travail commence au Studio Ferber avec Victor Hugo."],
  [SESSION.court, "AI Creator Lab", "La prochaine session de l’Academy, au Studio Ferber."],
];

export default function HomePage() {
  return (
    <>
      <section className="ouverture">
        <div className="mots">
          <h1 className="t1">Bientôt, vous pourrez parler avec Victor Hugo.</h1>
          <p className="chapo">
            Timewalk est un studio de création IA installé au Studio Ferber, à
            Paris. Nous réalisons des films, et nous lançons en janvier 2027 la
            production d’une collection d’avatars nourris par les textes du
            domaine public.
          </p>
          <div className="actions">
            <a href="#ouverture" className="bouton">
              Être prévenu de l’ouverture
            </a>
            <Link href="/films" className="bouton vide">
              Voir nos films
            </Link>
          </div>
        </div>
        <figure>
          <img src="/portraits/hugo-grand.jpg" alt="Victor Hugo âgé, barbe blanche, la tête appuyée sur la main" width={960} height={1200} />
          <figcaption>
            <span className="t3 block">Victor Hugo</span>
            <span className="date">En production à partir de janvier 2027</span>
          </figcaption>
        </figure>
      </section>

      <section className="bloc border-t border-studio-paper/20" aria-labelledby="t-collection">
        <div className="cadre mb-12 grid gap-5">
          <h2 id="t-collection" className="t2">Dix-sept figures, de Jules César à Vincent van Gogh</h2>
          <p className="chapo">
            Chaque personnage s’appuiera sur ce qu’il a écrit, ou sur ce que les
            archives disent de lui. Victor Hugo ouvre la collection.
          </p>
        </div>
        <ul className="marche" tabIndex={0} aria-label="La collection, dans l’ordre chronologique">
          {FIGURES.map((f) => (
            <li key={f.id}>
              <Link href={`/collection#${f.id}`}>
                <img className="portrait" src={`/portraits/${f.id}.jpg`} alt="" width={480} height={600} loading="lazy" />
                <span className="axe">
                  <span className="date block">{f.dates}</span>
                  <span className="t3 mt-1 block">{f.nom}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="ouverture" className="clair bloc scroll-mt-16" aria-labelledby="t-abo">
        <div className="cadre duo">
          <div className="grid content-start gap-6">
            <h2 id="t-abo" className="t2">Un abonnement à {TARIF} par mois, à l’ouverture</h2>
            <p className="corps">
              Le dialogue avec les avatars se fera depuis un compte personnel.
              L’abonnement comprendra un volume de conversation mensuel fixé à
              l’avance, compté en tokens, parce que chaque réponse demande du
              calcul.
            </p>
            <p className="corps">
              Les abonnements ne sont pas encore ouverts. Les inscrits sur la
              liste seront prévenus les premiers.
            </p>
            <p className="corps">
              En attendant, un{" "}
              <Link href="/demonstrateur" className="lien">
                démonstrateur en version texte
              </Link>{" "}
              permet d’interroger Victor Hugo. Il cite treize textes mot pour
              mot, avec leur source.
            </p>
          </div>
          <Ecrire nom="ouverture" />
        </div>
      </section>

      <section className="bloc" aria-labelledby="t-films">
        <div className="cadre">
          <h2 id="t-films" className="t2">Nos premières productions</h2>
          <div className="mt-12 grid gap-x-10 gap-y-14 lg:grid-cols-[2fr_1fr]">
            <article className="lg:row-span-2">
              <Film film={FILMS[0]} />
              <h3 className="t2 mt-6">{FILMS[0].titre}</h3>
              <p className="date mt-2">{FILMS[0].pour}</p>
              <p className="corps mt-3">{FILMS[0].texte}</p>
            </article>
            {FILMS.slice(1).map((f) => (
              <article key={f.id}>
                <Film film={f} />
                <h3 className="t3 mt-4">{f.titre}</h3>
                <p className="date mt-1">{f.pour}</p>
              </article>
            ))}
          </div>
          <Link href="/offres" className="bouton mt-14">
            Commander un film
          </Link>
        </div>
      </section>

      <section className="clair bloc" aria-labelledby="t-academy">
        <div className="cadre duo">
          <div>
            <h2 id="t-academy" className="t1">AI Creator Lab</h2>
            <p className="ital mt-3">réaliser son premier film avec l’IA</p>
          </div>
          <div className="grid content-start justify-items-start gap-6">
            <p className="t3">{SESSION.dates}</p>
            <p className="corps">
              La Timewalk Academy accueille lycéens, étudiants et professionnels
              au Studio Ferber. Chaque stagiaire écrit, génère, monte et exporte
              son propre court-métrage de deux à trois minutes.
            </p>
            <Link href="/academy" className="bouton">
              Voir le programme
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="t-lieu" className="bloc">
        <div className="cadre duo items-center">
          <div className="ecran">
            <video src="/films/studio-ferber.mp4" poster="/films/facade.jpg" controls muted playsInline preload="none" aria-label="Le Studio Ferber imaginé avec l’IA" />
          </div>
          <div className="grid justify-items-start gap-5">
            <h2 id="t-lieu" className="t2">Le studio est au Studio Ferber</h2>
            <p className="corps">
              Un lieu de création musicale et audiovisuelle du 20e arrondissement
              de Paris, avec ses cabines son et sa salle de projection. L’équipe
              y tourne, y monte et y forme.
            </p>
            <p className="petit">Film réalisé avec l’IA. Les enseignes sont imaginées.</p>
            <Link href="/studio" className="lien">Découvrir le lieu</Link>
          </div>
        </div>
      </section>

      <section className="bloc border-t border-studio-paper/20" aria-labelledby="t-veille">
        <div className="cadre">
          <h2 id="t-veille" className="t2">La veille de Timewalk</h2>
          <p className="chapo mt-5">
            Droit d’auteur, avatars, spectacles immersifs : ce qui change pour
            celles et ceux qui créent avec l’IA.
          </p>
          <ul className="cartes trois mt-12">
            {ARTICLES.slice(0, 3).map((a) => (
              <li key={a.slug}>
                <Link href={`/veille/${a.slug}`}>
                  <span className="date">{a.secteur}</span>
                  <span className="t3">{a.titre}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-8">
            <Link href="/veille" className="bouton vide">Lire tous les articles</Link>
            <Reseaux />
          </div>
        </div>
      </section>

      <section className="bloc border-t border-studio-paper/20" aria-labelledby="t-etapes">
        <div className="cadre">
          <h2 id="t-etapes" className="t2">Où en est Timewalk</h2>
          <ol className="filets mt-12">
            {ETAPES.map(([quand, titre, texte]) => (
              <li key={titre} className="rang">
                <span className="date">{quand}</span>
                <span>
                  <span className="t3 block">{titre}</span>
                  {texte}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid justify-items-start gap-6">
            <p className="chapo">
              Nous cherchons des investisseurs et des coproducteurs pour élargir
              la collection.
            </p>
            <Link href="/contact" className="bouton">
              Demander le dossier
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
