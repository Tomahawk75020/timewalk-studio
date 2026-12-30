import type { Metadata } from "next";
import Link from "next/link";
import { donnees, fiche } from "../../lib/seo";
import { SITE } from "../../lib/site";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/offres", "Tarifs vidéo IA, avatars et tournage",
  "Packs vidéo IA dès 1 000 € HT, avatars sur mesure dès 5 000 € HT, tournage au Studio Ferber et coproduction.");

const PACKS = [
  ["Starter", "1 000 € HT", "Des visuels et des formats vidéo courts pour vos réseaux sociaux, avec un suivi léger."],
  ["Pro", "2 000 € HT", "Une campagne complète, avec un accompagnement éditorial et, si vous le souhaitez, l’avatar d’un collaborateur."],
  ["Premium", "5 000 € HT", "Une vidéo HD de bout en bout : scénario, direction artistique et production."],
  ["Enterprise", "Sur devis", "Un dispositif plus large, qui peut comprendre la formation de vos équipes."],
];

const AUTRES = [
  ["Tournage au Studio Ferber", "À partir de 2 000 € HT", "Captation vidéo et audio, enregistrement de voix et direction artistique sur place."],
  ["Avatar d’expert", "À partir de 5 000 € HT", "Un avatar de médecin, d’avocat ou de dirigeant, créé avec son accord écrit et sous son contrôle. Hébergement et maintenance en sus."],
  ["Coproduction", "À partir de 10 000 € HT", "Un personnage historique ou un film, financé à plusieurs, avec un partage des recettes proportionnel à l’apport."],
];

const AVATAR = [
  "Le personnage se présente dans une vidéo d’introduction d’une minute trente environ.",
  "Il propose trois questions, le visiteur en choisit une.",
  "L’échange se poursuit sur cinq tours, puis le personnage renvoie vers vos contenus.",
  "Le module s’intègre à votre site.",
];

/* Les tarifs lus par les moteurs : un catalogue de services, prix hors taxes. */
const montant = (prix: string) => { const m = prix.replace(/\s/g, "").match(/(\d+)€/); return m ? Number(m[1]) : null; };
const CATALOGUE = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Offres et tarifs de Timewalk Studio",
  url: `${SITE}/offres`,
  itemListElement: [...PACKS, ...AUTRES].map(([nom, prix, texte]) => {
    const n = montant(prix);
    return {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: nom, description: texte, provider: { "@id": `${SITE}/#organisation` } },
      ...(n ? { priceSpecification: { "@type": "PriceSpecification", minPrice: n, priceCurrency: "EUR", valueAddedTaxIncluded: false } } : {}),
    };
  }),
};

function Tarifs({ lignes }: { lignes: string[][] }) {
  return (
    <ul className="filets">
      {lignes.map(([nom, prix, texte]) => (
        <li key={nom} className="rang prix">
          <h3 className="t3">{nom}</h3>
          <p className="t3">{prix}</p>
          <p className="corps">{texte}</p>
        </li>
      ))}
    </ul>
  );
}

export default function OffresPage() {
  return (
    <div className="clair">
      <Ariane pas={[["Offres et tarifs", "/offres"]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={donnees(CATALOGUE)} />
      <section className="bloc">
        <div className="cadre">
          <h1 className="t1">Offres et tarifs</h1>
          <p className="chapo mt-6">
            Pour les entreprises, les institutions culturelles et les écoles qui
            veulent un film ou un personnage.
          </p>
          <h2 className="t2 mb-8 mt-20">Packs vidéo</h2>
          <Tarifs lignes={PACKS} />
          <h2 className="t2 mb-8 mt-20">Sur mesure</h2>
          <Tarifs lignes={AUTRES} />
        </div>
      </section>
      <section className="bloc bg-studio-black text-studio-paper">
        <div className="cadre duo">
          <h2 className="t2">Un avatar sur votre site, le parcours type</h2>
          <ol className="filets">
            {AVATAR.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bloc">
        <div className="cadre grid justify-items-start gap-6">
          <h2 className="t2">Parler de votre projet</h2>
          <p className="corps">
            Dites-nous ce que vous voulez montrer, à qui et pour quand. Nous
            répondons avec un devis.
          </p>
          <Link href="/contact?sujet=production" className="bouton">Décrire mon projet</Link>
        </div>
      </section>
    </div>
  );
}
