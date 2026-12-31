import Link from "next/link";
import type { Annonce } from "../lib/annonces";
import Boucle from "./Boucle";
import Fabrique from "./Fabrique";

/* La page du stage. Les textes viennent de lib/annonces.ts, où ils servent aussi aux moteurs de recherche d'emploi. */
export default function OffreStage({ a, postuler }: { a: Annonce; postuler: string }) {
  const [studio, film, avatar, profil, ici, envoi] = a.corps;
  const terrains = [
    { ...film, video: "metier-effets", texte: "Une ombre se détache d’un mur et devient un homme qui marche dans une rue pavée" },
    { ...avatar, video: "metier-immersif", texte: "Une plongée au milieu de coraux et d’anémones" },
  ];
  return (
    <>
      <section className="stage">
        <Fabrique />
        <div className="cadre">
          <div className="mots">
            <p className="date"><Link href="/annonces" className="lien">Annonces</Link>, stage dès janvier 2027 (H/F)</p>
            <h1 className="t0">Un stage entre le film et la 3D</h1>
            <p className="chapo">{a.chapo}</p>
            <div className="actions">
              <Link href={postuler} className="bouton">Postuler</Link>
              <a href="#terrains" className="bouton vide">Voir les missions</a>
            </div>
          </div>
        </div>
      </section>

      <section id="terrains" className="terrains" aria-labelledby="t-terrains">
        <div className="cadre">
          <h2 id="t-terrains" className="t1">Deux terrains, un même stage</h2>
          <p className="chapo mt-5">{studio.p}</p>
        </div>
        <div className="diptyque">
          {terrains.map((x) => (
            <div key={x.h}>
              <Boucle nom={x.video} texte={x.texte} />
              <h3 className="t1">{x.h}</h3>
            </div>
          ))}
        </div>
        <div className="cadre missions">
          {terrains.map((x) => (
            <div key={x.h}>
              <h3 className="t3 sr-only">Vos missions : {x.h}</h3>
              <p>{x.p}</p>
              <ul>{x.l?.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="cadre petit mt-10">Vidéos et personnage animé réalisés avec l’IA. Photographie d’archive de Victor Hugo : domaine public.</p>
      </section>

      <section className="clair bloc" aria-labelledby="t-profil">
        <div className="cadre">
          <dl className="reperes">
            {a.faits.map(([nom, valeur]) => (
              <div key={nom}>
                <dt className="date">{nom}</dt>
                <dd>{valeur}</dd>
              </div>
            ))}
          </dl>
          <div className="chapitres">
            <div>
              <h2 id="t-profil" className="t2">{profil.h}</h2>
              <div><ul className="corps">{profil.l?.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
            <div>
              <h2 className="t2">{ici.h}</h2>
              <div>
                <p className="corps">{ici.p}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bloc candidature" aria-labelledby="t-envoi">
        <div className="cadre">
          <h2 id="t-envoi" className="t0">Montrez-nous vos images</h2>
          <p className="chapo">{envoi.p}</p>
          <Link href={postuler} className="bouton">Postuler</Link>
        </div>
      </section>
    </>
  );
}
