import type { Metadata } from "next";
import Link from "next/link";
import Ensemble from "../../../components/Ensemble";
import Visuel from "../../../components/Visuel";
import { LISTE_PROJETS } from "../../../lib/projets";
import { fiche } from "../../../lib/seo";
import Ariane from "../../../components/Ariane";

const P = LISTE_PROJETS[1];
export const metadata: Metadata = fiche("/innovation/legal-creative-x", P.titre, P.chapo);

const CHAINE = ["Une œuvre", "Ses droits", "Une licence", "Un usage par l’IA", "Une mesure", "Un paiement"];

const BRIQUES = [
  ["RightsHub", "Le guichet", "Un auteur y dépose une œuvre, un producteur vient y chercher une autorisation.", "Le musée trouve le poème et la personne qui en gère les droits."],
  ["RightsGraph", "La carte des droits", "Elle relie une œuvre à ses auteurs, ses interprètes, ses producteurs et ses contrats.", "Il voit que le poème est libre de droits, mais que la traduction anglaise est protégée."],
  ["RightsPass", "Le passeport", "Il accompagne chaque fichier et indique sa provenance et les usages permis, dans un format qu’une machine sait lire.", "La traduction porte désormais la mention « avatar autorisé, publicité interdite »."],
  ["RightsFlow", "La licence", "Le parcours va de la demande à la signature.", "La traductrice reçoit la demande, fixe son prix et signe."],
  ["RightsMeter", "Le compteur", "Il relève chaque usage et sert de base au calcul des rémunérations.", "Le poème est dit quarante fois dans le mois. La traductrice est payée pour quarante usages."],
];

const SECTEURS = [
  ["Patrimoine", "Musées, bibliothèques et archives qui veulent faire parler leurs collections."],
  ["Audiovisuel", "Producteurs et studios qui utilisent l’IA dans un film ou un doublage."],
  ["Presse et édition", "Journaux et éditeurs dont les textes nourrissent des réponses d’IA."],
  ["Création immersive", "Studios de réalité virtuelle, d’avatars et de spectacles numériques."],
];

export default function LegalCreativeXPage() {
  return (
    <>
      <Ariane pas={[["Innovation", "/innovation"], ["Legal Creative X", "/innovation/legal-creative-x"]]} />
      <section className="bloc">
        <div className="cadre duo items-center">
          <div>
            <p className="date"><Link href="/innovation" className="lien">Innovation</Link>, {P.etat.toLowerCase()}</p>
            <h1 className="t1 mt-5">{P.titre}</h1>
            <p className="chapo mt-6">{P.chapo}</p>
            <div className="actions mt-10">
              <Link href="/innovation/legal-creative-x/prototype" className="bouton">Essayer le prototype</Link>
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
          <h2 id="t-briques" className="t2">Cinq outils, suivis sur un exemple</h2>
          <p className="corps mt-5">
            Un musée veut qu’un avatar de poète dise un texte du 19e siècle, en
            français et dans une traduction récente. L’exemple est imaginaire.
          </p>
          <ol className="briques mt-12">
            {BRIQUES.map(([nom, role, texte, exemple]) => (
              <li key={nom}>
                <Visuel slug={nom.toLowerCase()} />
                <div className="grid content-start gap-2">
                  <h3 className="t2">{nom}</h3>
                  <p className="date">{role}</p>
                  <p className="corps mt-2">{texte}</p>
                </div>
                <p className="exemple"><span className="date">Dans l’exemple</span>{exemple}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bloc" aria-labelledby="t-secteurs">
        <div className="cadre">
          <h2 id="t-secteurs" className="t2">À qui s’adresse le programme</h2>
          <dl className="filets mt-12">
            {SECTEURS.map(([t, d]) => (
              <div key={t} className="rang">
                <dt className="t3">{t}</dt>
                <dd className="corps">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bloc border-t border-studio-paper/20" aria-labelledby="t-role">
        <div className="cadre duo">
          <div className="grid content-start gap-6">
            <h2 id="t-role" className="t2">Qui fait quoi</h2>
            <p className="corps">
              Le Legal Data Space coordonne le programme et apporte la partie
              juridique. Alien Intelligence travaille sur l’accès des IA aux
              contenus et sur la mesure des usages. Timewalk fournit les cas
              concrets : des avatars, des films, et les questions de droits
              qu’ils posent en production.
            </p>
          </div>
          <div className="grid content-start justify-items-start gap-6">
            <h2 className="t2">Ce qui existe déjà</h2>
            <p className="corps">
              Le prototype suit le parcours complet avec treize textes de Victor
              Hugo : choisir les œuvres, déclarer un usage, enregistrer un accord,
              puis compter les citations. Les prix y sont fictifs. La suite
              portera sur l’avatar parlant de Victor Hugo.
            </p>
            <Link href="/innovation/legal-creative-x/prototype" className="lien">Ouvrir le prototype</Link>
          </div>
        </div>
      </section>

      <section className="clair bloc" aria-labelledby="t-suite">
        <div className="cadre grid justify-items-start gap-6">
          <h2 id="t-suite" className="t2">Tester le parcours avec vos œuvres</h2>
          <p className="corps">
            Nous cherchons des auteurs, des éditeurs, des musées et des
            producteurs prêts à essayer ces outils sur quelques œuvres.
          </p>
          <Link href={`/contact?sujet=projet&projet=${P.contact}`} className="bouton">Proposer des œuvres</Link>
        </div>
      </section>

      <Ensemble slug={P.slug} />
    </>
  );
}
