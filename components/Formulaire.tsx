"use client";

import { useState, type FormEvent } from "react";
import { FIGURES } from "../lib/collection";
import { FORMULAIRES, rediger, visibles, type Champ, type NomFormulaire, type Valeurs } from "../lib/formulaires";
import { ADRESSE, LINKEDIN } from "../lib/site";

type Props = { nom: NomFormulaire; envoi: boolean; defaut?: Valeurs };

/* Sans service d'envoi (voir README), le formulaire prépare un message à copier. */
export default function Formulaire({ nom, envoi, defaut = {} }: Props) {
  const [etat, setEtat] = useState<"saisie" | "envoi" | "envoye" | "erreur">("saisie");
  const [reponses, setReponses] = useState<Valeurs>(defaut);
  const [texte, setTexte] = useState("");
  const [copie, setCopie] = useState(false);
  const f = FORMULAIRES[nom];
  const champs = visibles(nom, reponses);
  const figure = champs.some((c) => c.nom === "figure") && FIGURES.find((x) => x.nom === reponses.figure);
  const repondre = (champ: string, valeur: string) => setReponses((r) => ({ ...r, [champ]: valeur }));

  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const donnees = Object.fromEntries(new FormData(e.currentTarget)) as Valeurs;
    if (!envoi) {
      const m = rediger(nom, donnees);
      setTexte(`${m.objet}\n\n${m.texte}`);
      return;
    }
    setEtat("envoi");
    try {
      const r = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...donnees, formulaire: nom }),
      });
      setEtat(r.ok ? "envoye" : "erreur");
    } catch {
      setEtat("erreur");
    }
  }

  if (etat === "envoye")
    return (
      <p className="merci" role="status">
        {f.merci}
      </p>
    );

  if (texte)
    return (
      <div className="formulaire" role="status">
        <p className="merci">Votre message est prêt. L’envoi direct n’est pas encore ouvert sur ce site.</p>
        <p>
          Copiez-le, puis collez-le dans un message à notre page{" "}
          <a className="lien" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>, ou envoyez-le par
          courrier : Timewalk Studio, {ADRESSE}.
        </p>
        <pre className="apercu" tabIndex={0}>{texte}</pre>
        <div className="actions">
          <button type="button" className="bouton" onClick={() => navigator.clipboard.writeText(texte).then(() => setCopie(true), () => setCopie(false))}>
            {copie ? "Message copié" : "Copier le message"}
          </button>
          <button type="button" className="bouton vide" onClick={() => { setTexte(""); setCopie(false); }}>
            Recommencer
          </button>
        </div>
      </div>
    );

  function saisie(c: Champ, id: string) {
    const commun = { id, name: c.nom, required: c.requis, maxLength: c.max, "aria-describedby": c.aide ? `${id}-aide` : undefined };
    if (c.type === "textarea") return <textarea {...commun} rows={5} />;
    if (c.type === "select")
      return (
        <select id={id} name={c.nom} required={c.requis} value={reponses[c.nom] ?? ""} onChange={(e) => repondre(c.nom, e.target.value)} aria-describedby={commun["aria-describedby"]}>
          <option value="" disabled>
            Choisir
          </option>
          {c.choix?.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      );
    return <input {...commun} type={c.type} autoComplete={c.auto} />;
  }

  return (
    <form className="formulaire" method="post" onSubmit={envoyer}>
      {champs.map((c) => {
        const id = `${nom}-${c.nom}`;
        if (c.type === "choix")
          return (
            <fieldset key={c.nom}>
              <legend>{c.libelle}</legend>
              <div className="pastilles">
                {c.choix?.map((x) => (
                  <label key={x}>
                    <input type="radio" name={c.nom} value={x} required={c.requis} checked={reponses[c.nom] === x} onChange={() => repondre(c.nom, x)} />
                    <span>{x}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          );
        return (
          <div key={c.nom} className="champ">
            <label htmlFor={id}>{c.libelle}</label>
            {saisie(c, id)}
            {c.aide && <p id={`${id}-aide`} className="petit mt-2">{c.aide}</p>}
            {c.nom === "figure" && figure && nom === "contact" && (
              <div className="fiche">
                <img src={`/portraits/${figure.id}.jpg`} alt="" width={96} height={120} />
                <p>
                  <strong>Ce que nous avons repéré.</strong> {figure.source}
                </p>
              </div>
            )}
          </div>
        );
      })}
      <div className="piege" aria-hidden="true">
        <label htmlFor={`${nom}-site`}>Ne pas remplir</label>
        <input id={`${nom}-site`} name="site" tabIndex={-1} autoComplete="off" />
      </div>
      {etat === "erreur" && (
        <p role="alert" className="alerte">
          L’envoi a échoué. Réessayez dans quelques minutes, ou écrivez-nous par
          courrier : Timewalk Studio, {ADRESSE}.
        </p>
      )}
      <button className="bouton" disabled={etat === "envoi"}>
        {etat === "envoi" ? "Envoi en cours" : envoi ? f.bouton : "Préparer mon message"}
      </button>
      <p className="petit">{envoi ? f.usage : "Rien n’est transmis : le message est préparé dans votre navigateur."}</p>
    </form>
  );
}
