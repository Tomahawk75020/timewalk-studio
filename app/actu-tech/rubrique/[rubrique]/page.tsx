import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Fil from "../../../../components/Fil";
import Rubriques from "../../../../components/Rubriques";
import { FICHES, RUBRIQUES } from "../../../../lib/actu";
import { donnees, fiche, fil } from "../../../../lib/seo";

type Props = { params: Promise<{ rubrique: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => RUBRIQUES.map((r) => ({ rubrique: r.slug }));

const trouver = async (params: Props["params"]) => {
  const { rubrique } = await params;
  return RUBRIQUES.find((r) => r.slug === rubrique);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await trouver(params);
  return r ? fiche(`/actu-tech/rubrique/${r.slug}`, `${r.nom} : l’actualité`, r.texte) : {};
}

export default async function RubriquePage({ params }: Props) {
  const r = await trouver(params);
  if (!r) notFound();
  return (
    <section className="bloc">
      <script type="application/ld+json" dangerouslySetInnerHTML={donnees(fil(["Actu Tech", "/actu-tech"], [r.nom, `/actu-tech/rubrique/${r.slug}`]))} />
      <div className="cadre">
        <p className="date">Actu Tech</p>
        <h1 className="t1 mt-3">{r.nom}</h1>
        <p className="chapo mt-6">{r.texte}</p>
        <Rubriques active={r.slug} />
        <div className="mt-12"><Fil fiches={FICHES.filter((f) => f.secteur === r.nom)} /></div>
      </div>
    </section>
  );
}
