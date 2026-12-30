import type { Metadata } from "next";
import Link from "next/link";
import Boucle from "../../components/Boucle";
import { ADRESSE } from "../../lib/site";
import { fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/studio", "Tournage et podcast au Studio Ferber, Paris 20e",
  "Interviews, émissions, podcasts et tournages au Studio Ferber, 6 rue Pierre Mouillard, Paris 20e, avec l’équipe de Timewalk. À partir de 2 000 € HT.", { image: "/films/partage-studio.jpg", long: true });

const TOURNAGES = [
  ["Interviews", "Un entretien filmé, seul ou à plusieurs, avec prise de son sur place."],
  ["Émissions et podcasts", "Un numéro pilote ou une série, enregistrés puis montés."],
  ["Films et clips", "Des scènes réelles, que nous pouvons prolonger avec des décors ou des effets créés par l’IA."],
  ["Voix et musique", "Doublage, narration et enregistrement dans les cabines du Studio Ferber."],
];

/* Photos des lieux : déposer les fichiers dans public/films et ajouter ici [fichier, description]. */
const PHOTOS: [string, string][] = [];

export default function StudioPage() {
  return (
    <>
      <Ariane pas={[["Le studio", "/studio"]]} />
      <section className="bloc">
        <div className="cadre">
          <h1 className="t1">Tourner au Studio Ferber</h1>
          <p className="chapo mt-6">
            Le Studio Ferber est un lieu de création musicale et audiovisuelle du
            20e arrondissement de Paris. Timewalk y est installé, et vous y
            accueille pour vos interviews, vos émissions et vos tournages.
          </p>
          <div className="actions mt-10">
            <Link href="/contact?sujet=tournage" className="bouton">Décrire mon tournage</Link>
            <Link href="/offres" className="bouton vide">Voir les tarifs</Link>
          </div>
          <div className="mt-14">
            <Boucle nom="tournage" texte="Une caméra et des projecteurs installés devant le Studio Ferber" />
          </div>
          <p className="petit mt-4">Film réalisé avec l’IA.</p>
        </div>
      </section>
      <section className="clair bloc" aria-labelledby="t-tournages">
        <div className="cadre">
          <h2 id="t-tournages" className="t2">Ce que vous pouvez y tourner</h2>
          <dl className="filets mt-12">
            {TOURNAGES.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
          <p className="corps mt-10">
            À partir de 2 000 € HT. Nous confirmons la salle, le matériel et
            l’équipe selon votre projet.
          </p>
        </div>
      </section>
      {PHOTOS.length > 0 && (
        <section className="bloc" aria-label="Les lieux en photos">
          <ul className="cadre vignettes">
            {PHOTOS.map(([fichier, texte]) => (
              <li key={fichier} className="ecran"><img src={`/films/${fichier}`} alt={texte} loading="lazy" /></li>
            ))}
          </ul>
        </section>
      )}
      <section className="bloc" aria-labelledby="t-venir">
        <div className="cadre duo">
          <div className="grid content-start justify-items-start gap-6">
            <h2 id="t-venir" className="t2">Venir au studio</h2>
            <p className="chapo">{ADRESSE}</p>
            <p className="corps">Les visites se font sur rendez-vous.</p>
            <Link href="/contact?sujet=tournage" className="bouton">Prendre rendez-vous</Link>
          </div>
          <div className="grid content-start gap-6">
            <h2 className="t2">La vie du lieu</h2>
            <p className="corps">
              La production des avatars de la{" "}
              <Link className="lien" href="/collection">collection</Link> commence
              ici en janvier 2027. Les stages de l’<Link className="lien" href="/academy">Academy</Link> s’y déroulent
              aussi.
            </p>
            <p className="corps">
              La société produit du cinéma sous le nom des{" "}
              <a className="lien" href="https://www.capitaine-ferber.com/">Productions du Capitaine Ferber</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
