import type { Metadata } from "next";
import Link from "next/link";
import Fil from "../../components/Fil";
import Reseaux from "../../components/Reseaux";
import Rubriques from "../../components/Rubriques";
import Visuel from "../../components/Visuel";
import { FICHES, UNE } from "../../lib/actu";
import { fiche } from "../../lib/seo";

export const metadata: Metadata = fiche("/actu-tech", "Actu Tech : IA, cinéma et expériences immersives",
  "L’actualité des expériences immersives culturelles, du cinéma numérique, des avatars et du droit de l’IA. Chaque article cite ses sources.");

const moisDe = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

export default function ActuTechPage() {
  const [tete, ...cote] = UNE;
  const autres = FICHES.filter((f) => !UNE.includes(f));
  const mois = [...new Set(autres.map((f) => f.date.slice(0, 7)))].map((m) => autres.filter((f) => f.date.startsWith(m)));
  return (
    <section className="bloc">
      <div className="cadre">
        <h1 className="t1">Actu Tech</h1>
        <p className="chapo mt-6">
          Expériences immersives, cinéma numérique, avatars, droit de l’IA et
          rémunération des artistes. Chaque article cite ses sources.
        </p>
        <Rubriques />
        <div className="manchette mt-12">
          <Link href={`/actu-tech/${tete.slug}`} className="grande">
            <Visuel slug={tete.slug} secteur={tete.secteur} />
            <span className="date mt-6 block">{tete.secteur}, {tete.quand}</span>
            <h2 className="t1 mt-3">{tete.titre}</h2>
            <span className="corps mt-4 block">{tete.chapo}</span>
          </Link>
          <Fil fiches={cote} court />
        </div>
        {mois.map((liste) => (
          <section key={liste[0].date} className="mois">
            <h2 className="t2">{moisDe(liste[0].date)}</h2>
            <Fil fiches={liste} />
          </section>
        ))}
        <div className="mt-20">
          <h2 className="t2">Suivre Actu Tech</h2>
          <p className="mt-4">
            Les nouveaux articles sont annoncés sur nos pages. Ils arrivent aussi
            par le <a href="/feed.xml" className="lien">flux RSS</a>.
          </p>
          <Reseaux className="mt-6" />
        </div>
      </div>
    </section>
  );
}
