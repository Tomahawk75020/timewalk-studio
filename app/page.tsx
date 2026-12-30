import Link from "next/link";
import Boucle from "../components/Boucle";
import CartesAnnonces from "../components/CartesAnnonces";
import Ecrire from "../components/Ecrire";
import Eventail, { type Volet } from "../components/Eventail";
import Film from "../components/Film";
import Remontee from "../components/Remontee";
import Reseaux from "../components/Reseaux";
import Une from "../components/Une";
import Visuel from "../components/Visuel";
import { FICHES, UNE } from "../lib/actu";
import { ANNONCES } from "../lib/annonces";
import { FIGURES } from "../lib/collection";
import { LISTE_PROJETS } from "../lib/projets";
import { fiche } from "../lib/seo";
import { FILMS, SESSIONS, TARIF } from "../lib/site";

export const metadata = fiche("/", "Timewalk, studio de création IA à Paris 20e",
  "Films, avatars et formation à la création IA, au Studio Ferber, Paris 20e. Parlez avec l’avatar de Victor Hugo, qui cite ses textes et ses sources.", { long: true });

const METIERS: Volet[] = [
  { titre: "Films et effets", texte: "Écriture, direction artistique, génération des images, voix, montage : nous tenons toute la chaîne.", href: "/films", lien: "Voir les films", image: "/films/metier-effets.jpg", video: "metier-effets" },
  { titre: "Avatars 2D et 3D", texte: "Des personnages réalistes qui parlent, écoutent et répondent. Figures historiques, experts ou personnages inventés.", href: "/innovation/avatars-realistes", lien: "Comprendre la démarche", image: "/films/metier-avatars.jpg", video: "metier-avatars" },
  { titre: "Expériences immersives", texte: "Réalité virtuelle et hologrammes, en partenariat avec l’Institut Arts et Métiers de Laval (ENSAM).", href: "/contact?sujet=production", lien: "Imaginer une expérience", image: "/films/metier-immersif.jpg", video: "metier-immersif" },
  { titre: "Formation", texte: "La Timewalk Academy accueille lycéens, étudiants et professionnels pour réaliser un premier film.", href: "/academy", lien: "Voir l’Academy", image: "/films/academy-facade.jpg" },
  { titre: "Droits et partage de la valeur", texte: "Nous vérifions les droits de chaque œuvre et fixons par écrit la part de chaque contributeur.", href: "/innovation/legal-creative-x", lien: "Voir Legal Creative X", image: "/portraits/balzac.jpg" },
];

const ETAPES = [
  ["Déjà livrés", "Quatre films", "AI is Law, Adopte un assistant, Le Dossier Bleu et le film de lancement de la Phenix League."],
  ["Octobre 2026", "Première session de l’Academy", "Deux jours au Studio Ferber, puis une soirée de projection en décembre."],
  ["Janvier 2027", "Début de production des avatars 2D", "Le travail commence au Studio Ferber avec Victor Hugo."],
  ...SESSIONS.map((s, i) => [s.court, "AI Creator Lab", i ? "Même programme, au Studio Ferber." : "Trois jours au Studio Ferber pour réaliser un premier film."]),
];

export default function HomePage() {
  return (
    <div className="accueil">
      <Remontee escales={FIGURES.map(({ id, nom, an, dates, role }) => ({ id, nom, an, dates, role }))}>
          <h1 className="t0">Remonter le temps, et parler avec celles et ceux qui l’ont vécu</h1>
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
              Parler avec Victor Hugo
            </Link>
          </div>
          <p className="petit">
            Le premier avatar se présente en vidéo et répond par écrit, avec
            vingt-six textes de Hugo cités mot pour mot.
          </p>
      </Remontee>

      <section id="expertise" className="clair bloc scroll-mt-16" aria-labelledby="t-expertise">
        <div className="cadre">
          <h2 id="t-expertise" className="t1">Notre expertise</h2>
          <p className="chapo mt-6">
            Timewalk réunit des experts en IA, des spécialistes de la 3D, des
            producteurs, des juristes et des créatifs. Un même projet passe entre
            leurs mains, de l’idée au contrat de diffusion.
          </p>
        </div>
        <Eventail volets={METIERS} />
        <div className="cadre">
          <div className="invite">
            <p className="t2">Un projet en tête ?</p>
            <p className="corps">Décrivez-le en quelques lignes. Nous répondons avec une première approche et un devis.</p>
            <Link href="/contact?sujet=production" className="bouton">Décrire mon projet</Link>
          </div>
        </div>
      </section>

      <section className="bloc" aria-labelledby="t-films">
        <div className="cadre">
          <div className="tete">
            <h2 id="t-films" className="t1">Nos productions</h2>
            <Link href="/films" className="lien">Voir la page Films</Link>
          </div>
          <ul className="metiers">
            {FILMS.map((f) => (
              <li key={f.id}>
                <Film film={f} />
                <h3 className="t2 mt-6">{f.titre}</h3>
                <p className="date mt-2">{f.pour}</p>
                <p className="corps mt-3">{f.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="clair bloc" aria-labelledby="t-innovation">
        <div className="cadre">
          <div className="tete">
            <h2 id="t-innovation" className="t1">Innovation</h2>
            <Link href="/innovation" className="lien">Voir la rubrique</Link>
          </div>
          <p className="chapo">
            Créer des avatars crédibles, suivre les droits de chaque œuvre et
            transmettre le travail des interprètes : trois projets qui se
            nourrissent les uns les autres.
          </p>
          <ul className="vignettes mt-14">
            {LISTE_PROJETS.map((p) => (
              <li key={p.slug}>
                <Link href={`/innovation/${p.slug}`}>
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

      <section className="bloc" aria-labelledby="t-actu">
        <div className="cadre">
          <div className="tete">
            <div>
              <h2 id="t-actu" className="t1">Raccord</h2>
              <p className="mt-3">L’actualité de l’image, de l’IA et des expériences immersives</p>
            </div>
            <Link href="/actu-tech" className="lien">Lire les {FICHES.length} articles</Link>
          </div>
          <Une fiches={UNE} />
        </div>
      </section>

      <section className="tourner" aria-labelledby="t-tourner">
        <Boucle nom="tournage" texte="Une caméra et des projecteurs installés devant le Studio Ferber" />
        <div className="cadre">
          <h2 id="t-tourner" className="t1">Tourner au Studio Ferber</h2>
          <p className="chapo">
            Interviews, émissions, podcasts, films : nous vous accueillons dans
            nos locaux du 20e arrondissement de Paris.
          </p>
          <div className="actions">
            <Link href="/contact?sujet=tournage" className="bouton">Décrire mon tournage</Link>
            <Link href="/studio" className="bouton vide">Découvrir le studio</Link>
          </div>
          <p className="petit">Film réalisé avec l’IA.</p>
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

      <section className="bloc" aria-labelledby="t-annonces">
        <div className="cadre">
          <div className="tete">
            <h2 id="t-annonces" className="t1">Travailler avec nous</h2>
            <Link href="/annonces" className="lien">Voir les {ANNONCES.length} annonces</Link>
          </div>
          <CartesAnnonces liste={ANNONCES.slice(0, 3)} />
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
    </div>
  );
}
