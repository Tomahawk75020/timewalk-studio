import Link from "next/link";
import Ecrire from "../components/Ecrire";
import Film from "../components/Film";
import Remontee from "../components/Remontee";
import Reseaux from "../components/Reseaux";
import Une from "../components/Une";
import Visuel from "../components/Visuel";
import { FICHES } from "../lib/actu";
import { FIGURES } from "../lib/collection";
import { LISTE_PROJETS } from "../lib/projets";
import { FILMS, SESSIONS, TARIF } from "../lib/site";

const ETAPES = [
  ["Déjà livrés", "Trois films", "Adopte un assistant, AI is Law et le film de lancement de la Phenix League."],
  ["Octobre 2026", "Première session de l’Academy", "Deux jours au Studio Ferber, puis une soirée de projection en décembre."],
  ["Janvier 2027", "Début de production des avatars 2D", "Le travail commence au Studio Ferber avec Victor Hugo."],
  [SESSIONS[0].court, "AI Creator Lab", "Trois jours au Studio Ferber pour réaliser un premier film."],
  [SESSIONS[1].court, "AI Creator Lab", "La seconde session de l’année."],
];

export default function HomePage() {
  return (
    <>
      <section className="ouverture cadre">
        <div className="mots">
          <h1 className="t1">Remonter le temps, et parler avec celles et ceux qui l’ont vécu</h1>
          <p className="chapo">
            Timewalk est un studio de création IA installé au Studio Ferber, à
            Paris. Nous réalisons des films et nous préparons vingt-trois avatars
            de figures historiques, nourris par les textes du domaine public. La
            production commence en janvier 2027 avec Victor Hugo.
          </p>
          <div className="actions">
            <Link href="/collection" className="bouton">
              Voir la collection
            </Link>
            <Link href="/demonstrateur" className="bouton vide">
              Interroger Victor Hugo
            </Link>
          </div>
          <p className="petit">
            Le démonstrateur répond par écrit et cite treize textes de Hugo mot
            pour mot. Les avatars ne sont pas encore en ligne.
          </p>
        </div>
        <Remontee escales={FIGURES.map(({ id, nom, an, dates, role }) => ({ id, nom, an, dates, role }))} />
      </section>

      <section className="bloc border-t border-studio-paper/20" aria-labelledby="t-actu">
        <div className="cadre">
          <div className="tete">
            <h2 id="t-actu" className="t1">Actu Tech</h2>
            <Link href="/actu-tech" className="lien">Lire les {FICHES.length} articles</Link>
          </div>
          <Une fiches={FICHES.slice(0, 5)} />
        </div>
      </section>

      <section className="bloc border-t border-studio-paper/20" aria-labelledby="t-films">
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

      <section className="clair" aria-labelledby="t-academy">
        <div className="moitie">
          <img src="/films/academy-facade.jpg" alt="L’entrée du Studio Ferber, une personne avec un sac à dos devant la porte" width={1230} height={1106} loading="lazy" />
          <div className="grid content-center justify-items-start gap-6">
            <h2 id="t-academy" className="t1">AI Creator Lab</h2>
            <p className="ital">trois jours pour réaliser son premier film avec l’IA</p>
            <ul className="grid gap-2">
              {SESSIONS.map((s) => <li key={s.id} className="t3">{s.dates}</li>)}
            </ul>
            <p className="corps">
              La Timewalk Academy accueille lycéens, étudiants et professionnels
              au Studio Ferber. Chacun repart avec son court-métrage.
            </p>
            <Link href="/academy" className="bouton">
              Voir le programme
            </Link>
          </div>
        </div>
      </section>

      <section className="bloc" aria-labelledby="t-projets">
        <div className="cadre">
          <div className="tete">
            <h2 id="t-projets" className="t1">Projets</h2>
            <Link href="/projets" className="lien">Voir les projets</Link>
          </div>
          <ul className="vignettes paire">
            {LISTE_PROJETS.map((p) => (
              <li key={p.slug}>
                <Link href={`/projets/${p.slug}`}>
                  <Visuel slug={p.slug} />
                  <span className="grid content-start gap-3">
                    <span className="date">{p.etat}</span>
                    <span className="t2">{p.titre}</span>
                    <span>{p.chapo}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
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
          </div>
          <Ecrire nom="ouverture" />
        </div>
      </section>

      <section className="bloc" aria-labelledby="t-etapes">
        <div className="cadre">
          <h2 id="t-etapes" className="t2">Où en est Timewalk</h2>
          <ol className="filets mt-12">
            {ETAPES.map(([quand, titre, texte]) => (
              <li key={quand} className="rang">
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
            <Link href="/contact?sujet=investir" className="bouton">
              Demander le dossier
            </Link>
            <Reseaux className="mt-4" />
          </div>
        </div>
      </section>
    </>
  );
}
