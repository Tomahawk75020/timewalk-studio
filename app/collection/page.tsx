import type { Metadata } from "next";
import Link from "next/link";
import Ecrire from "../../components/Ecrire";
import { FIGURES } from "../../lib/collection";
import { TARIF } from "../../lib/site";

export const metadata: Metadata = {
  title: "La collection",
  description: "Dix-sept figures du domaine public. La production des avatars 2D commence en janvier 2027 avec Victor Hugo.",
};

const FABRICATION = [
  ["Les textes", "Nous réunirons les œuvres, les lettres et les discours du personnage à partir de fonds numérisés comme Gallica, la bibliothèque en ligne de la BnF, et Wikisource. Le statut de chaque document et de chaque traduction sera vérifié."],
  ["Le visage et la voix", "Un portrait d’époque servira de point de départ. Il sera animé avec les outils de création vidéo de Google, puis retouché par l’équipe."],
  ["Le dialogue", "Claude, le modèle d’Anthropic, aidera à écrire et à conduire l’échange à partir du corpus. Chaque réponse devra pouvoir être reliée à sa source."],
  ["La transparence", "Chaque avatar sera présenté comme une création de l’IA. Le journal de production gardera la liste des sources et des outils."],
];

export default function CollectionPage() {
  return (
    <>
      <section className="bloc">
        <div className="cadre grid gap-6">
          <h1 className="t1">La collection</h1>
          <p className="chapo">
            Dix-sept figures dont les œuvres appartiennent au domaine public. La
            production des avatars 2D commence en janvier 2027 avec Victor Hugo.
            Les autres suivront, et les inscrits sur la liste nous aident à
            choisir l’ordre.
          </p>
          <p className="petit">
            Les images sont des œuvres et des photographies anciennes. Aucun
            avatar n’est encore en ligne.
          </p>
        </div>
        <ul className="cadre galerie mt-16">
          {FIGURES.map((f) => (
            <li key={f.id} id={f.id}>
              <img className="portrait" src={`/portraits/${f.id}.jpg`} alt={`${f.nom}. ${f.image}`} width={640} height={800} loading="lazy" />
              <h2 className="t3">{f.nom}</h2>
              <p className="date">{f.id === "hugo" ? "En production à partir de janvier 2027" : f.dates}</p>
              <p className="mt-2">{f.role}. {f.source}</p>
              <p className="petit mt-2">
                {f.image}. {f.note}
              </p>
            </li>
          ))}
          <li className="appel">
            <h2 className="t2">Avec qui voulez-vous parler en premier ?</h2>
            <p className="mt-4 mb-6">Votre réponse compte pour choisir la figure qui suivra Victor Hugo.</p>
            <a href="#liste" className="bouton">
              Donner un nom
            </a>
          </li>
        </ul>
      </section>
      <section className="clair bloc" aria-labelledby="t-fab">
        <div className="cadre">
          <h2 id="t-fab" className="t2">Comment un personnage sera fabriqué</h2>
          <dl className="filets mt-12">
            {FABRICATION.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
          <Link href="/droit-et-data" className="lien mt-10 inline-block">
            Notre méthode pour les droits et les sources
          </Link>
        </div>
      </section>
      <section id="liste" className="clair bloc border-t border-studio-black/20" aria-labelledby="t-abo">
        <div className="cadre duo">
          <div className="grid content-start gap-6">
            <h2 id="t-abo" className="t2">Rejoindre la liste d’ouverture</h2>
            <p className="corps">
              À l’ouverture, le dialogue se fera depuis un compte personnel, avec
              un abonnement à {TARIF} par mois comprenant un volume de
              conversation fixé à l’avance.
            </p>
          </div>
          <Ecrire nom="ouverture" />
        </div>
      </section>
    </>
  );
}
