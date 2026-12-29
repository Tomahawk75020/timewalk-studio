import { TOKENISATION } from "../lib/annonces";

/** Le principe de rémunération commun aux appels à collaboration. Le stage n'est pas concerné. */
export default function Tokens() {
  return (
    <section className="clair bloc" aria-labelledby="t-tokens">
      <div className="cadre duo">
        <h2 id="t-tokens" className="t2">Des apports rémunérés en tokens</h2>
        <div className="grid gap-5">
          <p className="corps">
            Corpus, validation scientifique, voix, direction artistique, conseil
            juridique, formation ou outils : chaque apport à une production
            donne droit à une part de sa valeur, versée en tokens.
          </p>
          <p className="corps">
            Le suivi des contributions et les contrats s’appuient sur le Legal
            Data Space. Le cadre juridique est préparé avec Tomahawk.legal, qui
            présente son approche de la{" "}
            <a className="lien" href={TOKENISATION} target="_blank" rel="noopener noreferrer">tokenisation d’actifs</a>.
          </p>
          <p className="corps">
            Le stage relève d’une convention et de la gratification prévue par la
            loi, versée en euros.
          </p>
        </div>
      </div>
    </section>
  );
}
