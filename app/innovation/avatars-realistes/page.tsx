import type { Metadata } from "next";
import Link from "next/link";
import Boucle from "../../../components/Boucle";
import Ensemble from "../../../components/Ensemble";
import Visuel from "../../../components/Visuel";
import { LISTE_PROJETS } from "../../../lib/projets";
import { fiche } from "../../../lib/seo";
import Ariane from "../../../components/Ariane";

const P = LISTE_PROJETS[0];
export const metadata: Metadata = fiche("/innovation/avatars-realistes", P.titre, P.chapo);

export default function AvatarsRealistesPage() {
  return (
    <>
      <Ariane pas={[["Innovation", "/innovation"], ["Avatars réalistes", "/innovation/avatars-realistes"]]} />
      <section className="bloc">
        <div className="cadre duo items-center">
          <div>
            <p className="date"><Link href="/innovation" className="lien">Innovation</Link>, {P.etat.toLowerCase()}</p>
            <h1 className="t1 mt-5">{P.titre}</h1>
            <p className="chapo mt-6">
              À quel moment a-t-on l’impression de parler à quelqu’un ? Nous
              préparons un programme de recherche sur cette question avec
              l’Institut Arts et Métiers de Laval (ENSAM).
            </p>
            <div className="actions mt-10">
              <Link href={`/contact?sujet=projet&projet=${P.contact}`} className="bouton">Nous écrire sur ce projet</Link>
            </div>
          </div>
          <Visuel slug={P.slug} />
        </div>
      </section>

      <section className="clair bloc" aria-labelledby="t-familles">
        <div className="cadre">
          <h2 id="t-familles" className="t2">En 2D et en 3D</h2>
          <ul className="metiers mt-12">
            <li>
              <Boucle nom="metier-avatars" texte="Napoléon parle dans son bureau, un secrétaire écrit derrière lui" />
              <h3 className="t2 mt-6">L’avatar 2D</h3>
              <p className="corps mt-3">
                Un portrait que l’on anime, visible sur une page web ou sur une
                borne de musée.
              </p>
            </li>
            <li>
              <Visuel slug="avatar-3d" />
              <h3 className="t2 mt-6">L’avatar 3D</h3>
              <p className="corps mt-3">
                Un personnage en volume, que l’on approche et que l’on rencontre
                en réalité virtuelle.
              </p>
            </li>
          </ul>
          <p className="corps mt-12">
            Dans les deux cas, le visage, la voix, les gestes et l’écoute doivent
            rester cohérents entre eux. Le visiteur saura toujours qu’il parle à
            une IA, et aucune personne réelle ne sera recréée sans accord écrit.
          </p>
          <p className="petit mt-10">Vidéo réalisée avec l’IA par Timewalk, pour illustrer l’avatar 2D.</p>
        </div>
      </section>

      <Ensemble slug={P.slug} />
    </>
  );
}
