import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CartesAnnonces from "../../../components/CartesAnnonces";
import OffreStage from "../../../components/OffreStage";
import Partage from "../../../components/Partage";
import Tokens from "../../../components/Tokens";
import { ANNONCES, PUBLIEES, STAGE } from "../../../lib/annonces";
import { SITE } from "../../../lib/site";
import { donnees, fiche, fil } from "../../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ANNONCES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = ANNONCES.find((x) => x.slug === slug);
  if (!a) return {};
  return fiche(`/annonces/${slug}`, a.titre, a.chapo, { image: `/annonces/${slug}-partage.jpg`, long: true, article: PUBLIEES, alt: a.alt });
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
    title: "Stage, création audiovisuelle, avatars 2D-3D et immersion (H/F)",
    description: `<p>${a.chapo}</p>` + a.corps.map((b) => `<h3>${b.h}</h3>` + (b.p ? `<p>${b.p}</p>` : "") + (b.l ? `<ul>${b.l.map((x) => `<li>${x}</li>`).join("")}</ul>` : "")).join(""),
    datePosted: PUBLIEES,
    employmentType: "INTERN",
    hiringOrganization: { "@type": "Organization", name: "Timewalk Studio", sameAs: SITE, logo: `${SITE}/marque/logo.png` },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", streetAddress: "6 rue Pierre Mouillard", postalCode: "75020", addressLocality: "Paris", addressCountry: "FR" } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={donnees(fil(["Annonces", "/annonces"], [a.titre, `/annonces/${slug}`]))} />
      {offre && <script type="application/ld+json" dangerouslySetInnerHTML={donnees(offre)} />}
      {slug === STAGE ? <OffreStage a={a} postuler={action[0].href} /> : (
        <>
          <section className="ouverture">
            <figure>
              <img src={`/annonces/${slug}.jpg`} alt={a.alt} width={1600} height={1280} />
              {a.mention && <figcaption>{a.mention}</figcaption>}
            </figure>
            <div className="mots">
              <p className="date"><Link href="/annonces" className="lien">Annonces</Link>, {a.etat.toLowerCase()}</p>
              <h1 className="t1">{a.titre}</h1>
              <p className="chapo">{a.chapo}</p>
              <div className="mt-4">{boutons}</div>
            </div>
          </section>
          <section className="clair bloc">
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
                {a.corps.map((b) => (
                  <div key={b.h}>
                    <h2 className="t2">{b.h}</h2>
                    <div>
                      {b.p && <p className="corps">{b.p}</p>}
                      {b.l && <ul className="corps">{b.l.map((x) => <li key={x}>{x}</li>)}</ul>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="conclure">
                <p className="ital">Une question ou une idée ? Écrivez-nous, même en quelques lignes.</p>
                {boutons}
              </div>
            </div>
          </section>
        </>
      )}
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
