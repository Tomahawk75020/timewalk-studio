import type { Metadata } from "next";
import Ecrire from "../../components/Ecrire";
import Visuel from "../../components/Visuel";
import { SESSIONS, SITE } from "../../lib/site";
import { donnees, fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/academy", "Stage création de films avec l’IA à Paris, Timewalk Academy",
  `Trois jours au Studio Ferber pour réaliser son premier film avec l’IA. Sessions 2027 : ${SESSIONS.map((s) => s.court).join(", ")}.`, { image: "/films/partage-academy.jpg", long: true });

const DATES = SESSIONS.map((s) => ({
  "@context": "https://schema.org",
  "@type": "EducationEvent",
  name: "AI Creator Lab, trois jours pour réaliser son premier film avec l’IA",
  description: "Écrire, générer et monter un court-métrage de deux à trois minutes. Dix places par session, sur sélection.",
  startDate: s.debut,
  endDate: s.fin,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "Place", name: "Studio Ferber", address: { "@type": "PostalAddress", streetAddress: "6 rue Pierre Mouillard", postalCode: "75020", addressLocality: "Paris", addressCountry: "FR" } },
  image: `${SITE}/films/partage-academy.jpg`,
  organizer: { "@type": "Organization", name: "Timewalk Studio", url: SITE },
  url: `${SITE}/academy`,
}));

const ETAPES = [
  ["cnc-auteur-humain-aides", "Scénario", "L’idée, le pitch, le personnage et la structure du récit."],
  ["onde", "Style et son", "L’univers visuel, la palette, les voix, la musique et les silences."],
  ["animation-doublage-replique-numerique", "Storyboard", "Le film découpé en plans, avec leur durée et leur mouvement."],
  ["raffaella-carra-concert-hologramme", "Production vidéo", "Les plans clés générés, comparés et corrigés."],
  ["montage", "Montage et export", "Le rythme, le son nettoyé, les crédits et la mention IA."],
];

const JOURS = [
  {
    titre: "Écrire",
    matin: "Découvrir les outils, les règles d’usage et les droits d’auteur. Écrire le pitch et définir le personnage principal.",
    apresmidi: "Tester des pistes visuelles, choisir ses références, décider des voix et de la musique.",
    bilan: "Un pitch, une structure et une planche d’ambiance",
  },
  {
    titre: "Générer",
    matin: "Découper le film en plans lisibles, avec une solution de repli pour chacun.",
    apresmidi: "Générer les plans clés, puis assembler un premier montage pour tester le rythme.",
    bilan: "Un storyboard et un premier montage",
  },
  {
    titre: "Monter",
    matin: "Nettoyer le son et refaire les seuls plans qui gênent la compréhension.",
    apresmidi: "Ajouter les titres, les crédits et la mention IA, puis exporter le film.",
    bilan: "Un court-métrage de deux à trois minutes",
  },
];

const PRATIQUE = [
  ["Public", "Lycéens de 15 à 18 ans, étudiants, professionnels en reconversion."],
  ["Niveau", "Aucune compétence technique n’est demandée. Une pratique du dessin, de l’écriture ou du montage aide."],
  ["Groupe", "Dix places par session, sur sélection. Chacun réalise son propre film."],
  ["À apporter", "Un ordinateur portable si possible, un chargeur et un casque audio. Il n’y a pas de licence à acheter."],
  ["Après le stage", "Une soirée de projection avec les proches, où chacun reçoit son certificat. La date est donnée aux inscrits."],
];

export default function AcademyPage() {
  return (
    <>
      <Ariane pas={[["Academy", "/academy"]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={donnees(DATES)} />
      <section className="affiche">
        <figure>
          <img src="/films/academy-facade.jpg" alt="L’entrée du Studio Ferber, rue Pierre Mouillard. Une personne au casque audio et au sac à dos attend devant la porte." width={1230} height={1106} />
          <figcaption>Le Studio Ferber, Paris 20e. Image retouchée avec l’IA, les panneaux Timewalk sont imaginés.</figcaption>
        </figure>
        <div className="mots">
          <p className="label">Timewalk Academy</p>
          <h1 className="geant">AI Creator Lab</h1>
          <p className="ital">trois jours pour réaliser son premier film avec l’IA</p>
          <ul className="billets">
            {SESSIONS.map((s) => (
              <li key={s.id}>
                <a href="#inscription">
                  <span className="jours">{s.jours}</span>
                  <span className="date">{s.mois}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#inscription" className="bouton">Demander une place</a>
        </div>
      </section>

      <section className="clair bloc" aria-labelledby="t-methode">
        <div className="cadre">
          <h2 id="t-methode" className="t1">De l’idée à l’écran</h2>
          <p className="chapo mt-6">
            Les logiciels changent vite. Le stage apprend la méthode : savoir ce
            qu’on veut raconter, diriger les outils, et jeter les plans qui ne
            servent pas le film.
          </p>
          <ol className="etapes mt-14">
            {ETAPES.map(([dessin, t, d]) => (
              <li key={t}>
                <Visuel slug={dessin} />
                <h3 className="t3 mt-5">{t}</h3>
                <p className="mt-2">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bloc" aria-labelledby="t-jours">
        <div className="cadre">
          <h2 id="t-jours" className="t1">Trois jours</h2>
          <ol className="jours3 mt-14">
            {JOURS.map((j, i) => (
              <li key={j.titre}>
                <p className="chiffre" aria-hidden="true">{i + 1}</p>
                <h3 className="t2"><span className="sr-only">Jour {i + 1} : </span>{j.titre}</h3>
                <p className="date mt-6">Matin</p>
                <p>{j.matin}</p>
                <p className="date mt-4">Après-midi</p>
                <p>{j.apresmidi}</p>
                <p className="bilan"><span className="date block">Le soir, vous avez</span>{j.bilan}</p>
              </li>
            ))}
          </ol>
          <p className="corps mt-12">
            Le droit d’auteur, le droit à l’image et la transparence sur l’IA sont
            travaillés sur les films des stagiaires. Pour les mineurs, aucun film
            n’est diffusé sans l’accord des parents.
          </p>
        </div>
      </section>

      <section className="clair" aria-labelledby="t-lieu">
        <div className="moitie inverse">
          <div className="ecran">
            <video src="/films/studio-ferber.mp4" poster="/films/academy-entree.jpg" controls muted playsInline preload="none" aria-label="Les abords du Studio Ferber, film réalisé avec l’IA" />
          </div>
          <div className="grid content-center justify-items-start gap-5">
            <h2 id="t-lieu" className="t1">Au Studio Ferber</h2>
            <p className="corps">
              Le stage se tient dans un lieu de création musicale et audiovisuelle
              du 20e arrondissement, avec ses cabines son et sa salle de
              projection. Les postes de travail, les micros et les écrans sont
              réservés au groupe.
            </p>
            <p className="t3">6 rue Pierre Mouillard, Paris 20e</p>
            <p className="petit">Film réalisé avec l’IA. Les enseignes sont imaginées.</p>
          </div>
        </div>
      </section>

      <section className="clair bloc" aria-labelledby="t-pratique">
        <div className="cadre">
          <h2 id="t-pratique" className="t2">À savoir avant de s’inscrire</h2>
          <dl className="filets mt-12">
            {SESSIONS.map((s) => (
              <div key={s.id} className="rang">
                <dt className="t3">{s.mois[0].toUpperCase() + s.mois.slice(1)}</dt>
                <dd className="corps">{s.dates}. {s.note}</dd>
              </div>
            ))}
            {PRATIQUE.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="inscription" className="clair bloc scroll-mt-16" aria-labelledby="t-inscription">
        <div className="cadre duo">
          <div className="grid content-start gap-6">
            <h2 id="t-inscription" className="t1">Demander une place</h2>
            <p className="corps">
              Nous répondons avec le tarif, les horaires et les modalités
              d’inscription.
            </p>
          </div>
          <Ecrire nom="academy" />
        </div>
      </section>
    </>
  );
}
