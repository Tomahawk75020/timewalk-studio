import type { Metadata } from "next";
import Link from "next/link";
import Dialogue from "../../components/Dialogue";
import { fiche } from "../../lib/seo";
import Ariane from "../../components/Ariane";

export const metadata: Metadata = fiche("/demonstrateur", "Parler avec Victor Hugo : l’avatar qui cite ses textes",
  "Posez vos questions à l’avatar de Victor Hugo. Il répond avec vingt-six de ses textes, cités mot pour mot, et chaque source peut être ouverte.", { image: "/films/partage-hugo.jpg", alt: "L’avatar de Victor Hugo, créé avec l’IA", long: true });

/* La conversation libre apparaît quand la clé et le modèle sont réglés sur l’hébergement. */
const LIBRE = Boolean(process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_MODEL);

export default function DemonstrateurPage() {
  return (
    <>
      <Ariane pas={[["Démonstrateur Victor Hugo", "/demonstrateur"]]} />
      <Dialogue libre={LIBRE}>
        <h1 className="t1">Parler avec Victor Hugo</h1>
      </Dialogue>
      <section className="clair bloc" aria-labelledby="t-fabrique">
        <div className="cadre duo">
          <div>
            <h2 id="t-fabrique" className="t2">Comment il répond</h2>
            <p className="corps mt-6">
              L’avatar cherche dans vingt-six textes de Victor Hugo, écrits entre
              1832 et 1876. Il lit le passage qui traite votre sujet et donne sa
              date. S’il n’a rien trouvé, il vous le dit.
            </p>
            <p className="corps mt-5">
              Les phrases qui relient les citations et les repères sur sa vie
              sont écrits par Timewalk.{" "}
              {!LIBRE && "Aucun modèle d’IA ne rédige de réponse pendant la conversation."}
            </p>
            <p className="corps mt-5">
              Son visage et sa voix sont créés avec l’IA. Demandez à écouter
              une réponse : si elle a été filmée, il la dit face à vous. Sinon,
              il garde les lèvres closes et la voix de synthèse de votre
              appareil lit le texte, quand il en a une en français.
            </p>
            {LIBRE && (
              <p className="corps mt-5">
                Si vous activez la conversation libre, une IA d’Anthropic
                rédige les réponses avec ces mêmes textes et repères. Elle
                désigne le passage à citer et le site affiche l’original. Elle
                peut se tromper dans ses propres phrases.
              </p>
            )}
          </div>
          <div className="grid content-start justify-items-start gap-6">
            <h2 className="t2">Pour aller plus loin</h2>
            <p className="corps">
              L’Espace Lycéens propose trois activités à faire avec Hugo. Le
              prototype Legal Creative X montre comment suivre les droits d’une
              œuvre citée par un avatar.
            </p>
            <div className="actions">
              <Link href="/lyceens" className="bouton">Espace Lycéens</Link>
              <Link href="/innovation/legal-creative-x/prototype" className="bouton vide">Voir le prototype des droits</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
