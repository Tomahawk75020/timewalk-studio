import type { Metadata } from "next";
import Link from "next/link";
import Ecrire from "../../components/Ecrire";
import { FIGURES } from "../../lib/collection";
import { FERBER, SITE, TARIF } from "../../lib/site";
import { donnees, fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/collection", "Avatars de figures historiques, la collection",
  "Vingt-trois figures du domaine public, de Pierre-Victor Continsouza à Jules César. La production des avatars 2D commence en janvier 2027 avec Victor Hugo.");

const COEDITION = [
  ["Choisir les textes", "Le co-éditeur propose les œuvres, les lettres et les archives à retenir, et signale les attributions douteuses."],
  ["Relire les réponses", "Avant la mise en ligne, il teste le personnage et corrige les erreurs, les anachronismes et les silences."],
  ["Signer son travail", "Son nom figure sur la fiche de l’avatar. Son rôle, ses droits et sa rémunération éventuelle sont fixés par écrit avant de commencer."],
];

const FABRICATION = [
  ["Les textes", "Nous réunirons les œuvres, les lettres et les discours du personnage à partir de fonds numérisés comme Gallica, la bibliothèque en ligne de la BnF, et Wikisource. Le statut de chaque document et de chaque traduction sera vérifié."],
  ["Le visage et la voix", "Un portrait d’époque servira de point de départ. Il sera animé avec les outils de création vidéo de Google, puis retouché par l’équipe."],
  ["Le dialogue", "Claude, le modèle d’Anthropic, aidera à écrire et à conduire l’échange à partir du corpus. Chaque réponse devra pouvoir être reliée à sa source."],
  ["La transparence", "Chaque avatar sera présenté comme une création de l’IA. Le journal de production gardera la liste des sources et des outils."],
];

/* La collection lue par les moteurs : une liste de personnes, avec leur rôle et leur portrait. */
const LISTE = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Collection d’avatars de figures historiques, Timewalk",
  numberOfItems: FIGURES.length,
  itemListElement: FIGURES.map((f, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Person",
      name: f.nom,
      description: f.role,
      image: `${SITE}/portraits/${f.id}.jpg`,
      ...(f.an > 0 ? { birthDate: String(f.an) } : {}),
    },
  })),
};

export default function CollectionPage() {
  return (
    <>
      <Ariane pas={[["La collection", "/collection"]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={donnees(LISTE)} />
      <section className="bloc">
        <div className="cadre grid gap-6">
          <h1 className="t1">La collection</h1>
          <p className="chapo">
            Vingt-trois figures dont les œuvres appartiennent au domaine public,
            de la plus récente à la plus ancienne. La production des avatars 2D
            commence en janvier 2027 avec Victor Hugo.
          </p>
          <p className="petit">
            Les images sont des œuvres et des photographies anciennes. Aucun
            avatar n’est encore en ligne.
          </p>
          <p className="corps">
            Pour chaque personnage, nous cherchons des sources et des{" "}
            <a href="#coediteurs" className="lien">co-éditeurs</a>, historiens ou
            passionnés.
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
              <p className="gestes">
                <Link href={`/contact?sujet=source&figure=${f.id}`} aria-label={`Transmettre une source sur ${f.nom}`}>Transmettre une source</Link>
                <Link href={`/contact?sujet=coediteur&figure=${f.id}`} aria-label={`Devenir co-éditeur de l’avatar de ${f.nom}`}>Devenir co-éditeur</Link>
                {f.film && <a href={`${FERBER}/films/${f.film}`} aria-label={`Le projet de film sur ${f.nom}`}>Le projet de film</a>}
              </p>
            </li>
          ))}
          <li className="appel">
            <h2 className="t2">Il manque quelqu’un ?</h2>
            <p className="mt-4 mb-6">Proposez une autre figure, avec les textes ou les archives qui permettraient de la faire parler.</p>
            <Link href="/contact?sujet=source&figure=autre" className="bouton">
              Proposer une figure
            </Link>
          </li>
        </ul>
      </section>
      <section id="coediteurs" className="bloc scroll-mt-16 border-t border-studio-paper/20" aria-labelledby="t-co">
        <div className="cadre">
          <h2 id="t-co" className="t1">Devenir co-éditeur d’un avatar</h2>
          <p className="chapo mt-6">
            Une IA se trompe souvent sur l’histoire. Nous invitons des historiens,
            des enseignants, des archivistes et des passionnés à travailler avec
            nous sur la figure qu’ils connaissent le mieux.
          </p>
          <dl className="filets mt-12">
            {COEDITION.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="actions mt-12">
            <Link href="/contact?sujet=coediteur" className="bouton">Présenter ma candidature</Link>
            <Link href="/contact?sujet=source" className="bouton vide">Transmettre une source</Link>
          </div>
        </div>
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
      <section id="liste" className="clair bloc" aria-labelledby="t-abo">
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
