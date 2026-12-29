"use client";

import { useState, type FormEvent } from "react";
import { FORMULAIRES, type NomFormulaire } from "../lib/formulaires";
import { ADRESSE } from "../lib/site";

export default function Formulaire({ nom }: { nom: NomFormulaire }) {
  const [etat, setEtat] = useState<"saisie" | "envoi" | "envoye" | "erreur">("saisie");
  const f = FORMULAIRES[nom];

  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const donnees = Object.fromEntries(new FormData(e.currentTarget));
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

  return (
    <form className="formulaire" method="post" onSubmit={envoyer}>
      {f.champs.map((c) => {
        const id = `${nom}-${c.nom}`;
        const commun = { id, name: c.nom, required: c.requis, maxLength: c.max };
        return (
          <div key={c.nom}>
            <label htmlFor={id}>{c.libelle}</label>
            {c.type === "textarea" ? (
              <textarea {...commun} rows={5} />
            ) : c.type === "select" ? (
              <select id={id} name={c.nom} required={c.requis} defaultValue="">
                <option value="" disabled>
                  Choisir
                </option>
                {c.choix?.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            ) : (
              <input {...commun} type={c.type} autoComplete={c.auto} />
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
        {etat === "envoi" ? "Envoi en cours" : f.bouton}
      </button>
      <p className="petit">{f.usage}</p>
    </form>
  );
}
