import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reseaux from "../../../components/Reseaux";
import Visuel from "../../../components/Visuel";
import { SITE } from "../../../lib/site";
import { ARTICLES, REDIGE, actualite, jour } from "../../../lib/actu";
import { donnees, fiche, fil } from "../../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  return fiche(`/actu-tech/${slug}`, a.titre, a.chapo, { image: `/actu-tech/${slug}.jpg`, long: true, article: REDIGE });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const i = ARTICLES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const a = ARTICLES[i];
  const suite = ARTICLES[(i + 1) % ARTICLES.length];
  const adresse = encodeURIComponent(`${SITE}/actu-tech/${slug}`);
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titre,
    description: a.chapo,
    image: `${SITE}/actu-tech/${slug}.jpg`,
    datePublished: REDIGE,
    inLanguage: "fr",
    articleSection: a.secteur,
    author: { "@type": "Organization", name: "Timewalk Studio", url: SITE },
    publisher: { "@id": `${SITE}/#organisation` },
    mainEntityOfPage: `${SITE}/actu-tech/${slug}`,
    citation: a.sources.map((s) => s.url),
  };
  return (
    <article className="article bloc">
      <script type="application/ld+json" dangerouslySetInnerHTML={donnees([article, fil(["Actu Tech", "/actu-tech"], [a.titre, `/actu-tech/${slug}`])])} />
      <p className="date"><Link href="/actu-tech" className="lien">Actu Tech</Link>, {a.secteur}</p>
      <h1 className="t1 mt-5">{a.titre}</h1>
      <p className="petit mt-5">{actualite(a)}. Article rédigé le <time dateTime={REDIGE}>{jour(REDIGE)}</time>.</p>
      <figure className="repere mt-10">
        <Visuel slug={slug} secteur={a.secteur} />
        <figcaption>
          <span className="chiffre">{a.repere[0]}</span>
          <span>{a.repere[1]}</span>
        </figcaption>
      </figure>
      <p className="chapo mt-10">{a.chapo}</p>
      <div className="texte mt-10">
        {a.corps.map((b, n) => ("h" in b ? <h2 key={n} className="t2">{b.h}</h2> : <p key={n}>{b.p}</p>))}
      </div>
      <aside className="cotes mt-14">
        <h2 className="t3">Chez Timewalk</h2>
        <p className="mt-3">{a.chez}</p>
      </aside>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <a className="lien" href={`https://www.linkedin.com/sharing/share-offsite/?url=${adresse}`} target="_blank" rel="noopener noreferrer">Partager sur LinkedIn</a>
        <a className="lien" href={`https://www.facebook.com/sharer/sharer.php?u=${adresse}`} target="_blank" rel="noopener noreferrer">Partager sur Facebook</a>
      </div>
      <section className="sources mt-14" aria-labelledby="t-sources">
        <h2 id="t-sources" className="t3">Sources</h2>
        <ul className="mt-4 grid gap-3">
          {a.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.titre}</a>, {s.editeur}
            </li>
          ))}
        </ul>
        <p className="petit mt-7">
          Article préparé avec l’aide de l’IA à partir des sources ci-dessus. Il
          informe et ne remplace pas l’avis d’un avocat.
        </p>
      </section>
      <div className="mt-14 grid gap-8 border-t border-studio-paper/20 pt-8">
        <Link className="ensuite" href={`/actu-tech/${suite.slug}`}>
          <Visuel slug={suite.slug} secteur={suite.secteur} />
          <span>
            <span className="date block">À lire ensuite</span>
            <span className="t3 mt-2 block">{suite.titre}</span>
          </span>
        </Link>
        <Reseaux />
      </div>
    </article>
  );
}
