import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CartesAnnonces from "../../../components/CartesAnnonces";
import Partage from "../../../components/Partage";
import Tokens from "../../../components/Tokens";
import { ANNONCES, PUBLIEES, STAGE } from "../../../lib/annonces";
import { SITE } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ANNONCES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = ANNONCES.find((x) => x.slug === slug);
  if (!a) return {};
  const images = [{ url: `/annonces/${slug}-partage.jpg`, width: 1200, height: 630, alt: a.alt }];
  return {
    title: a.titre,
    description: a.chapo,
    openGraph: { type: "article", locale: "fr_FR", siteName: "Timewalk", title: a.titre, description: a.chapo, url: `/annonces/${slug}`, images },
    twitter: { card: "summary_large_image", images },
  };
}

export default async function AnnoncePage({ params }: Props) {
  const { slug } = await params;
  const i = ANNONCES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const a = ANNONCES[i];
  const suite = [1, 2, 3].map((n) => ANNONCES[(i + n) % ANNONCES.length]);
  const action = a.action ?? [{ href: `/contact?sujet=annonce&annonce=${slug}`, texte: slug === STAGE ? "Postuler" : "Répondre à cette annonce" }];
  const boutons = (
    <div className="actions">
      {action.map((x, n) => <Link key={x.href} href={x.href} className={n ? "bouton vide" : "bouton"}>{x.texte}</Link>)}
    </div>
  );
  /* Lu par les moteurs de recherche d'emploi. */
  const offre = slug === STAGE && {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: "Stage, création d’avatars 2D et production IA (H/F)",
    description: `<p>${a.chapo}</p>` + a.corps.map((b) => `<h3>${b.h}</h3>` + (b.p ? `<p>${b.p}</p>` : "") + (b.l ? `<ul>${b.l.map((x) => `<li>${x}</li>`).join("")}</ul>` : "")).join(""),
    datePosted: PUBLIEES,
    employmentType: "INTERN",
    hiringOrganization: { "@type": "Organization", name: "Timewalk Studio", sameAs: SITE, logo: `${SITE}/marque/logo.png` },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", streetAddress: "6 rue Pierre Mouillard", postalCode: "75020", addressLocality: "Paris", addressCountry: "FR" } },
  };
  return (
    <>
      {offre && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offre) }} />}
      <section className="bloc">
        <div className="cadre duo items-center">
          <div className="grid gap-6">
            <p className="date"><Link href="/annonces" className="lien">Annonces</Link>, {a.etat.toLowerCase()}</p>
            <h1 className="t1">{a.titre}</h1>
            <p className="chapo">{a.chapo}</p>
            <div className="mt-4">{boutons}</div>
          </div>
          <figure>
            <img src={`/annonces/${slug}.jpg`} alt={a.alt} width={1600} height={1280} className="w-full" />
            {a.mention && <figcaption className="petit mt-3">{a.mention}</figcaption>}
          </figure>
        </div>
      </section>
      <section className="clair bloc">
        <div className="cadre duo">
          <dl className="filets self-start">
            {a.faits.map(([nom, valeur]) => (
              <div key={nom}>
                <dt className="date">{nom}</dt>
                <dd className="mt-1">{valeur}</dd>
              </div>
            ))}
          </dl>
          <div className="annonce">
            {a.corps.map((b) => (
              <div key={b.h}>
                <h2 className="t2">{b.h}</h2>
                {b.p && <p className="corps mt-4">{b.p}</p>}
                {b.l && <ul className="corps mt-4">{b.l.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
            ))}
            {boutons}
          </div>
        </div>
      </section>
      <section className="bloc">
        <div className="cadre">
          <h2 className="t3 mb-5">Faire suivre cette annonce</h2>
          <Partage adresse={`${SITE}/annonces/${slug}`} titre={a.titre} />
        </div>
      </section>
      {slug !== STAGE && <Tokens />}
      <section className="bloc" aria-labelledby="t-autres">
        <div className="cadre">
          <div className="tete">
            <h2 id="t-autres" className="t2">Autres annonces</h2>
            <Link href="/annonces" className="lien">Voir les {ANNONCES.length} annonces</Link>
          </div>
          <CartesAnnonces liste={suite} />
        </div>
      </section>
    </>
  );
}
