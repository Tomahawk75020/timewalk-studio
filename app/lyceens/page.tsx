import type { Metadata } from "next";
import Link from "next/link";
import Dialogue, { Poser } from "../../components/Dialogue";
import { fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/lyceens", "Espace Lycéens : étudier Victor Hugo avec un avatar",
  "Parlez avec l’avatar de Victor Hugo, vérifiez ses sources et suivez trois activités de classe. Sans compte.", { image: "/films/partage-hugo.jpg", alt: "L’avatar de Victor Hugo, créé avec l’IA" , long: true });

const ACTIVITES = [
  {
    titre: "Retrouver le texte derrière la citation",
    duree: "20 minutes",
    texte:
      "Demandez à Hugo ce qu’il pense de la peine de mort, puis ouvrez la page complète. Que dit le paragraphe d’avant ? À qui s’adresse-t-il ? La citation garde-t-elle le même sens dans son contexte ?",
    essais: [{ question: "Que pensez-vous de la peine de mort ?", bouton: "Poser la question" }],
  },
  {
    titre: "Remonter le temps",
    duree: "30 minutes",
    texte:
      "Posez la même question sur la misère à Hugo en 1849, puis en 1862. En 1849, il parle à des députés. En 1862, il écrit un roman. Comparez les mots qu’il choisit, et cherchez ce qui lui est arrivé entre les deux dates.",
    essais: [
      { question: "Que dites-vous de la misère ?", annee: 1849, bouton: "Demander en 1849" },
      { question: "Pourquoi avoir écrit Les Misérables ?", annee: 1862, bouton: "Demander en 1862" },
    ],
  },
  {
    titre: "Trouver ses limites",
    duree: "20 minutes",
    texte:
      "Cherchez une question à laquelle il refuse de répondre et expliquez pourquoi. Posez-la ensuite à un assistant IA généraliste. Laquelle des deux réponses pouvez-vous vérifier ?",
    essais: [{ question: "Que pensez-vous de TikTok ?", bouton: "Essayer avec TikTok" }],
  },
];

export default function LyceensPage() {
  return (
    <>
      <Ariane pas={[["Espace Lycéens", "/lyceens"]]} />
      <Dialogue>
        <p className="date">Espace Lycéens</p>
        <h1 className="t1">Posez vos questions à Victor Hugo</h1>
      </Dialogue>
      <section className="clair bloc" aria-labelledby="t-activites">
        <div className="cadre">
          <h2 id="t-activites" className="t1">Trois activités de classe</h2>
          <ol className="activites">
            {ACTIVITES.map((a) => (
              <li key={a.titre}>
                <div>
                  <h3 className="t2">{a.titre}</h3>
                  <p className="date mt-3">{a.duree}</p>
                </div>
                <div>
                  <p className="corps">{a.texte}</p>
                  <div className="actions mt-6">
                    {a.essais.map((e) => (
                      <Poser key={e.bouton} question={e.question} annee={"annee" in e ? e.annee : 1885}>{e.bouton}</Poser>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="corps mt-12">
            Le bouton « Copier l’échange » reprend les questions, les citations et
            leurs sources, à coller dans un devoir. Aucun compte n’est demandé, et
            les questions des élèves ne sont pas transmises à Timewalk.
          </p>
          <div className="actions mt-8">
            <Link href="/contact?sujet=scolaire" className="bouton">Proposer votre classe</Link>
          </div>
        </div>
      </section>
    </>
  );
}
