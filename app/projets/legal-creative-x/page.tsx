import type { Metadata } from "next";
import Link from "next/link";
import Visuel from "../../../components/Visuel";
import { LISTE_PROJETS } from "../../../lib/projets";

const P = LISTE_PROJETS[1];
export const metadata: Metadata = { title: P.titre, description: P.chapo };

const CHAINE = ["Une œuvre", "Ses droits", "Une licence", "Un usage par l’IA", "Une mesure", "Un paiement"];

const BRIQUES = [
  ["RightsHub", "Le guichet où un créateur dépose une œuvre et où un producteur vient chercher une autorisation."],
  ["RightsGraph", "La carte des liens entre une œuvre, ses auteurs, ses interprètes, ses producteurs et ses contrats."],
  ["RightsPass", "Le passeport de chaque fichier : sa provenance et les usages permis, dans un format qu’une machine sait lire."],
  ["RightsFlow", "Le parcours qui mène de la recherche des droits à la signature d’une licence."],
  ["RightsMeter", "Le compteur des usages, qui sert de base au calcul des rémunérations."],
];

export default function LegalCreativeXPage() {
  return (
    <>
      <section className="bloc">
        <div className="cadre duo items-center">
          <div>
            <p className="date"><Link href="/projets" className="lien">Projets</Link>, {P.etat.toLowerCase()}</p>
            <h1 className="t1 mt-5">{P.titre}</h1>
            <p className="chapo mt-6">{P.chapo}</p>
            <div className="actions mt-10">
              <Link href="/demonstrateur" className="bouton">Essayer le prototype</Link>
              <Link href={`/contact?sujet=projet&projet=${P.contact}`} className="bouton vide">Nous écrire</Link>
            </div>
          </div>
          <Visuel slug={P.slug} />
        </div>
      </section>
      <section className="bloc border-t border-studio-paper/20" aria-labelledby="t-chaine">
        <div className="cadre">
          <h2 id="t-chaine" className="t2">De l’œuvre au paiement</h2>
          <p className="corps mt-5">
            Aujourd’hui, le lien entre une œuvre et ses droits se perd souvent dès
            qu’une IA la transforme. Le programme cherche à le garder d’un bout à
            l’autre.
          </p>
          <ol className="chaine mt-14">
            {CHAINE.map((c, i) => <li key={c} style={{ animationDelay: `${i * 0.9}s` }}><span className="t3">{c}</span></li>)}
          </ol>
        </div>
      </section>
      <section className="clair bloc" aria-labelledby="t-briques">
        <div className="cadre">
          <h2 id="t-briques" className="t2">Cinq outils à relier</h2>
          <dl className="filets mt-12">
            {BRIQUES.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bloc" aria-labelledby="t-role">
        <div className="cadre duo">
          <div className="grid content-start gap-6">
            <h2 id="t-role" className="t2">Qui fait quoi</h2>
            <p className="corps">
              Le Legal Data Space coordonne le programme et apporte la partie
              juridique. Timewalk fournit les cas concrets : des avatars, des films, et les questions
              de droits qu’ils posent en production.
            </p>
          </div>
          <div className="grid content-start gap-6">
            <h2 className="t2">Ce qui existe déjà</h2>
            <p className="corps">
              Le prototype suit le parcours complet avec treize textes de Victor
              Hugo : choisir les œuvres, déclarer un usage, enregistrer un accord,
              puis compter les citations. Les prix y sont fictifs. La suite
              portera sur un avatar parlant, avec Hugo à nouveau.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
