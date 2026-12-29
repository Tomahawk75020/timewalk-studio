import type { Metadata } from "next";
import Link from "next/link";
import { ADRESSE } from "../../lib/site";

export const metadata: Metadata = {
  title: "Le Studio Ferber",
  description: "Timewalk est installé au Studio Ferber, lieu de création musicale et audiovisuelle du 20e arrondissement de Paris.",
};

const USAGES = [
  ["Films", "Écriture, génération d’images, tournage et montage."],
  ["Son", "Voix, podcasts et musiques, enregistrés dans les cabines du Studio Ferber."],
  ["Avatars", "La production de la collection commence ici en janvier 2027."],
  ["Academy", "Les stages se déroulent sur place, avec les outils de l’équipe."],
];

export default function StudioPage() {
  return (
    <>
      <section className="bloc">
        <div className="cadre">
          <h1 className="t1">Un studio IA dans un studio de musique</h1>
          <p className="chapo mt-6">
            Le Studio Ferber est un lieu de création musicale et audiovisuelle du
            20e arrondissement de Paris. Timewalk s’y est installé pour produire
            ses films et ses personnages.
          </p>
          <div className="ecran mt-14">
            <video src="/films/studio-ferber.mp4" poster="/films/facade.jpg" controls muted playsInline preload="none" aria-label="Le Studio Ferber imaginé avec l’IA" />
          </div>
          <p className="petit mt-4">Film réalisé avec l’IA. Les enseignes sont imaginées.</p>
        </div>
      </section>
      <section className="clair bloc">
        <div className="cadre">
          <h2 className="t2">Ce que nous y faisons</h2>
          <dl className="filets mt-12">
            {USAGES.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16 grid justify-items-start gap-6">
            <p className="corps">
              {ADRESSE}. Les visites se font sur rendez-vous.
            </p>
            <Link href="/contact" className="bouton">Prendre rendez-vous</Link>
            <p className="corps">
              La société produit aussi du cinéma sous le nom des{" "}
              <a className="lien" href="https://www.capitaine-ferber.com/">Productions du Capitaine Ferber</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
