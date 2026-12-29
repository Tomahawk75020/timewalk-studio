import type { Metadata } from "next";
import Ecrire from "../../components/Ecrire";
import { SESSION } from "../../lib/site";

export const metadata: Metadata = {
  title: "Timewalk Academy, AI Creator Lab",
  description: `Réaliser son premier film avec l’IA au Studio Ferber. Prochaine session : ${SESSION.court}.`,
};

const PROGRAMME = [
  ["Scénario", "Trouver l’idée, écrire le pitch, définir le personnage et la structure du récit."],
  ["Style et son", "Construire l’univers visuel, choisir la palette et les références, décider des voix, de la musique et des silences."],
  ["Storyboard", "Découper le film en plans, avec leur durée, leur mouvement et leur son."],
  ["Production vidéo", "Générer les plans clés, comparer, corriger les prompts et assembler un premier montage."],
  ["Montage et export", "Régler le rythme, nettoyer le son, ajouter les crédits et la mention IA, exporter le film."],
];

const PRATIQUE = [
  ["Dates", SESSION.dates],
  ["Lieu", "Studio Ferber, 6 rue Pierre Mouillard, Paris 20e"],
  ["Public", "Lycéens de 15 à 18 ans, étudiants, professionnels en reconversion"],
  ["Niveau", "Aucune compétence technique n’est demandée. Une pratique du dessin, de l’écriture ou du montage aide."],
  ["À la fin", "Un court-métrage de deux à trois minutes et un certificat de fin de stage"],
  ["À apporter", "Un ordinateur portable si possible, un chargeur et un casque audio. Il n’y a pas de licence à acheter."],
];

export default function AcademyPage() {
  return (
    <div className="clair">
      <section className="bloc">
        <div className="cadre">
          <p className="t3">Timewalk Academy</p>
          <h1 className="t1 mt-4" style={{ fontSize: "clamp(40px, 8.6vw, 116px)" }}>AI Creator Lab</h1>
          <p className="ital mt-4">réaliser son premier film avec l’IA</p>
          <p className="chapo mt-10">
            Les logiciels changent vite. Le stage apprend la
            méthode : savoir ce qu’on veut raconter, diriger les outils, et jeter
            les plans qui ne servent pas le film.
          </p>
          <dl className="filets mt-14">
            {PRATIQUE.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bloc bg-studio-black text-studio-paper" style={{ ["--ocre-fonce" as string]: "#d9a066" }}>
        <div className="cadre">
          <h2 className="t2">Le programme</h2>
          <ol className="filets mt-12">
            {PROGRAMME.map(([t, d], i) => (
              <li key={t} className="rang">
                <span className="t3">{i + 1}. {t}</span>
                <span className="corps">{d}</span>
              </li>
            ))}
          </ol>
          <p className="corps mt-12">
            Les droits d’auteur, le droit à l’image et la transparence sur l’IA
            sont travaillés tout au long du stage, sur les films des stagiaires.
            Pour les mineurs, aucun film n’est diffusé sans l’accord des parents.
          </p>
        </div>
      </section>
      <section className="bloc" aria-labelledby="t-inscription">
        <div className="cadre duo">
          <div className="grid content-start gap-6">
            <h2 id="t-inscription" className="t2">Demander une place</h2>
            <p className="corps">
              Le groupe est volontairement petit. Nous répondons avec le tarif,
              les horaires et les modalités d’inscription. Pour un stagiaire
              mineur, la demande est faite par un parent.
            </p>
          </div>
          <Ecrire nom="academy" />
        </div>
      </section>
    </div>
  );
}
