"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { repondre } from "../lib/agent";
import {
  accordIntact,
  calculerPrix,
  CONDITIONS,
  creerAccord,
  repartirContenus,
  total,
  USAGES,
} from "../lib/droits";
import corpus from "../lib/corpus-hugo.json";
import type {
  Accord,
  Declaration,
  Interaction,
  LignePrix,
  Reponse,
  Ressource,
  Statut,
  Usage,
} from "../lib/types";

const CATALOGUE: Ressource[] = corpus;
const CLE = "timewalk-demo-hugo-v1";
const ETAPES = ["Textes", "Usage", "Droits et prix", "Accord", "Dialogue"];
const CANAUX = ["Site web", "Borne sur site", "Classe", "Application mobile"];
const DUREES = [1, 3, 6, 12];
const ANNEES = [1856, 1859, 1862, 1864, 1866, 1867, 1869, 1870];

const SUGGESTIONS = [
  "Que pensez-vous de la peine de mort ?",
  "Pourquoi avoir écrit Les Misérables ?",
  "L’art doit-il être utile ?",
  "Voulez-vous les États-Unis d’Europe ?",
  "Que pensez-vous du cinéma ?",
];

const STATUTS: Record<Statut, string> = {
  source: "Source directe",
  "non-autorise": "Hors de votre accord",
  "hors-date": "Postérieur à l’année choisie",
  anachronisme: "Anachronisme refusé",
  silence: "Pas de source",
};

const POSTES: Record<LignePrix["poste"], string> = {
  contenus: "Rémunération des contenus",
  technique: "Coûts techniques",
  service: "Prix du service",
};

const DECLARATION_INITIALE: Declaration = {
  organisme: "",
  projet: "",
  usage: "culturel",
  canal: CANAUX[0],
  dureeMois: 3,
  questionsEstimees: 500,
};

const euros = (centimes: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(
    centimes / 100,
  );

const label =
  "text-[12px] font-medium uppercase tracking-[0.16em] text-studio-slate";
const champ =
  "mt-2 w-full rounded-sm border border-studio-paper/25 bg-studio-black px-4 py-3 text-[16px] text-studio-paper";
const principal =
  "border border-studio-paper bg-studio-paper px-6 py-4 text-[15px] font-semibold text-studio-black transition hover:border-studio-brass hover:bg-transparent hover:text-studio-paper disabled:cursor-not-allowed disabled:opacity-40";
const secondaire =
  "border border-studio-paper/30 px-6 py-4 text-[15px] font-semibold text-studio-paper transition hover:border-studio-brass hover:text-studio-brass";

function Facture({ lignes, titre }: { lignes: LignePrix[]; titre: string }) {
  return (
    <div className="border border-studio-brass/40 bg-studio-anthracite p-6">
      <p className={label}>{titre}</p>
      <dl className="mt-4 space-y-3 text-[15px]">
        {lignes.map((l) => (
          <div key={l.poste} className="flex justify-between gap-4">
            <dt className="text-studio-paper/80">{POSTES[l.poste]}</dt>
            <dd className="tabular-nums">{euros(l.centimes)}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-studio-paper/20 pt-3 font-semibold">
          <dt>Total HT</dt>
          <dd className="tabular-nums text-studio-brass">{euros(total(lignes))}</dd>
        </div>
      </dl>
      <p className="mt-4 text-[13px] leading-[20px] text-studio-paper/70">
        Montants d’illustration, à fixer avec les partenaires.
      </p>
    </div>
  );
}

function telecharger(nom: string, contenu: object) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(contenu, null, 2)], { type: "application/json" }),
  );
  const lien = document.createElement("a");
  lien.href = url;
  lien.download = nom;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

type Echange = Reponse & { question: string; anneeLimite: number };

export default function Demonstrateur() {
  const [etape, setEtape] = useState(0);
  const [recherche, setRecherche] = useState("");
  const [choix, setChoix] = useState<string[]>([]);
  const [declaration, setDeclaration] = useState(DECLARATION_INITIALE);
  const [accepte, setAccepte] = useState(false);
  const [accord, setAccord] = useState<Accord | null>(null);
  const [question, setQuestion] = useState("");
  const [annee, setAnnee] = useState(1870);
  const [echanges, setEchanges] = useState<Echange[]>([]);
  const [journal, setJournal] = useState<Interaction[]>([]);
  const [erreur, setErreur] = useState("");
  const titre = useRef<HTMLHeadingElement>(null);
  const premierRendu = useRef(true);

  /* Reprise d'un accord enregistré, après contrôle de son empreinte. */
  useEffect(() => {
    let actif = true;
    (async () => {
      try {
        const brut = localStorage.getItem(CLE);
        if (!brut) return;
        const garde = JSON.parse(brut) as { accord: Accord; journal: Interaction[] };
        if (!(await accordIntact(garde.accord))) {
          localStorage.removeItem(CLE);
          return;
        }
        if (!actif) return;
        setAccord(garde.accord);
        setJournal(garde.journal);
        setChoix(garde.accord.ressources.map((r) => r.id));
        setDeclaration(garde.accord.declaration);
        setEtape(4);
      } catch {
        /* Stockage indisponible ou illisible : on repart de zéro. */
      }
    })();
    return () => {
      actif = false;
    };
  }, []);

  useEffect(() => {
    if (!accord) return;
    try {
      localStorage.setItem(CLE, JSON.stringify({ accord, journal }));
    } catch {
      /* La démonstration continue sans archivage local. */
    }
  }, [accord, journal]);

  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false;
      return;
    }
    titre.current?.focus();
  }, [etape]);

  const visibles = useMemo(() => {
    const r = recherche.trim().toLowerCase();
    return CATALOGUE.filter((t) =>
      `${t.titre} ${t.genre} ${t.date} ${t.passages.map((p) => p.theme).join(" ")}`
        .toLowerCase()
        .includes(r),
    );
  }, [recherche]);

  const selection = CATALOGUE.filter((t) => choix.includes(t.id));
  const prixEstime = calculerPrix(
    choix.length,
    declaration,
    declaration.questionsEstimees,
  );
  const usageComplet =
    declaration.organisme.trim() !== "" &&
    declaration.projet.trim() !== "" &&
    declaration.questionsEstimees >= 1;

  const maj = (partie: Partial<Declaration>) =>
    setDeclaration((d) => ({ ...d, ...partie }));

  async function enregistrer() {
    try {
      setErreur("");
      setAccord(await creerAccord(selection, declaration, new Date()));
      setJournal([]);
      setEchanges([]);
      setEtape(4);
    } catch {
      setErreur(
        "L’accord n’a pas pu être enregistré. Rechargez la page en connexion sécurisée (https), puis recommencez.",
      );
    }
  }

  function poser(texte: string) {
    const q = texte.trim();
    if (!q || !accord) return;
    const reponse = repondre(q, {
      catalogue: CATALOGUE,
      autorises: accord.ressources.map((r) => r.id),
      anneeLimite: annee,
      dejaCites: journal.flatMap((i) => i.passageId ?? []),
    });
    setEchanges((e) => [{ ...reponse, question: q, anneeLimite: annee }, ...e]);
    setJournal((j) => [
      ...j,
      {
        horodatage: new Date().toISOString(),
        question: q,
        anneeLimite: annee,
        statut: reponse.statut,
        ressourceId: reponse.ressource?.id,
        passageId: reponse.passage?.id,
      },
    ]);
    setQuestion("");
  }

  function recommencer() {
    try {
      localStorage.removeItem(CLE);
    } catch {
      /* Rien à effacer. */
    }
    setAccord(null);
    setJournal([]);
    setEchanges([]);
    setChoix([]);
    setDeclaration(DECLARATION_INITIALE);
    setAccepte(false);
    setEtape(0);
  }

  const entete = (texte: string, aide: ReactNode) => (
    <div className="mb-8 max-w-3xl">
      <h2
        ref={titre}
        tabIndex={-1}
        className="scroll-mt-40 font-serif text-[32px] leading-[1.15] outline-none md:text-[40px]"
      >
        {texte}
      </h2>
      <p className="mt-3 text-[16px] leading-[26px] text-studio-paper/80">{aide}</p>
    </div>
  );

  const factureReelle = accord
    ? calculerPrix(accord.ressources.length, accord.declaration, journal.length)
    : [];
  const parts = accord
    ? repartirContenus(
        factureReelle[0].centimes,
        accord.ressources.map((r) => r.id),
        journal,
      )
    : [];

  return (
    <div>
      <ol
        aria-label="Étapes"
        className="mb-12 grid grid-cols-5 gap-2 text-[11px] md:text-[13px]"
      >
        {ETAPES.map((nom, i) => (
          <li
            key={nom}
            aria-current={i === etape ? "step" : undefined}
            className={`border-t-2 pt-3 ${
              i === etape
                ? "border-studio-brass text-studio-paper"
                : i < etape
                  ? "border-studio-brass/50 text-studio-paper/70"
                  : "border-studio-paper/20 text-studio-paper/60"
            }`}
          >
            <span className="tabular-nums">{i + 1}</span>
            <span className={i === etape ? "ml-2" : "ml-2 hidden sm:inline"}>
              {nom}
            </span>
          </li>
        ))}
      </ol>

      {etape === 0 && (
        <section>
          {entete(
            "Choisissez les textes",
            "Treize textes de Victor Hugo, publiés ou écrits en exil entre 1856 et 1870. L’agent ne pourra citer que ceux que vous retenez.",
          )}
          <div className="mb-6 flex flex-wrap items-end gap-4">
            <label className="min-w-0 flex-1 basis-64">
              <span className={label}>Rechercher un titre ou un thème</span>
              <input
                type="search"
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                placeholder="peine de mort, Europe, dessins"
                className={champ}
              />
            </label>
            <button
              type="button"
              className={secondaire}
              onClick={() =>
                setChoix(
                  choix.length === CATALOGUE.length ? [] : CATALOGUE.map((t) => t.id),
                )
              }
            >
              {choix.length === CATALOGUE.length ? "Tout retirer" : "Tout choisir"}
            </button>
          </div>
          <ul className="grid gap-3 md:grid-cols-2">
            {visibles.map((t) => (
              <li
                key={t.id}
                className={`border bg-studio-anthracite p-5 ${
                  choix.includes(t.id) ? "border-studio-brass" : "border-studio-paper/10"
                }`}
              >
                <label className="flex cursor-pointer gap-4">
                  <input
                    type="checkbox"
                    checked={choix.includes(t.id)}
                    onChange={() =>
                      setChoix((c) =>
                        c.includes(t.id) ? c.filter((i) => i !== t.id) : [...c, t.id],
                      )
                    }
                    className="mt-1 h-5 w-5 shrink-0 accent-studio-brass"
                  />
                  <span>
                    <span className="block font-serif text-[21px] leading-[27px]">
                      {t.titre}
                    </span>
                    <span className="mt-1 block text-[14px] text-studio-paper/75">
                      {t.genre}, {t.date}
                    </span>
                    <span className="mt-2 block text-[14px] leading-[21px] text-studio-slate">
                      {t.passages.map((p) => p.theme).join(" · ")}
                    </span>
                  </span>
                </label>
                <a
                  href={t.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-9 mt-3 inline-block text-[14px] text-studio-paper/80 underline decoration-studio-brass/60 underline-offset-4 hover:text-studio-brass"
                >
                  Lire sur Wikisource
                </a>
              </li>
            ))}
          </ul>
          {visibles.length === 0 && (
            <p className="text-[16px] text-studio-paper/80">
              Aucun texte ne correspond à cette recherche.
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              disabled={!choix.length}
              onClick={() => setEtape(1)}
              className={principal}
            >
              Déclarer l’usage
            </button>
            <p aria-live="polite" className="text-[15px] text-studio-paper/80">
              {choix.length === 0
                ? "Aucun texte choisi"
                : `${choix.length} texte${choix.length > 1 ? "s" : ""} choisi${choix.length > 1 ? "s" : ""}`}
            </p>
          </div>
        </section>
      )}

      {etape === 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (usageComplet) setEtape(2);
          }}
        >
          {entete(
            "Déclarez votre usage",
            "Ces informations déterminent les conditions et le prix. Elles restent dans votre navigateur.",
          )}
          <div className="grid gap-6 md:grid-cols-2">
            <label>
              <span className={label}>Organisme</span>
              <input
                required
                maxLength={120}
                value={declaration.organisme}
                onChange={(e) => maj({ organisme: e.target.value })}
                className={champ}
              />
            </label>
            <label>
              <span className={label}>Projet</span>
              <input
                required
                maxLength={160}
                value={declaration.projet}
                onChange={(e) => maj({ projet: e.target.value })}
                className={champ}
              />
            </label>
            <label>
              <span className={label}>Nature de l’usage</span>
              <select
                value={declaration.usage}
                onChange={(e) => maj({ usage: e.target.value as Usage })}
                className={champ}
              >
                {Object.entries(USAGES).map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className={label}>Canal de diffusion</span>
              <select
                value={declaration.canal}
                onChange={(e) => maj({ canal: e.target.value })}
                className={champ}
              >
                {CANAUX.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              <span className={label}>Durée</span>
              <select
                value={declaration.dureeMois}
                onChange={(e) => maj({ dureeMois: Number(e.target.value) })}
                className={champ}
              >
                {DUREES.map((d) => (
                  <option key={d} value={d}>
                    {d} mois
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className={label}>Questions attendues sur la période</span>
              <input
                type="number"
                required
                min={1}
                max={1000000}
                step={1}
                value={declaration.questionsEstimees || ""}
                onChange={(e) =>
                  maj({ questionsEstimees: Math.trunc(Number(e.target.value)) })
                }
                className={champ}
              />
            </label>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="submit" className={principal}>
              Voir les droits et le prix
            </button>
            <button type="button" className={secondaire} onClick={() => setEtape(0)}>
              Retour
            </button>
          </div>
        </form>
      )}

      {etape === 2 && (
        <section>
          {entete(
            "Fiches de droits, conditions et prix",
            "Une fiche par texte. Les champs marqués « à valider » attendent la BnF et Alien.",
          )}
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <ul className="space-y-3">
              {selection.map((t) => (
                <li key={t.id} className="border border-studio-paper/10 bg-studio-anthracite p-5">
                  <h3 className="font-serif text-[21px] leading-[27px]">{t.titre}</h3>
                  <dl className="mt-3 grid gap-x-6 gap-y-2 text-[14px] leading-[21px] sm:grid-cols-[auto_1fr]">
                    <dt className="text-studio-slate">Auteur</dt>
                    <dd>Victor Hugo (1802-1885)</dd>
                    <dt className="text-studio-slate">Œuvre</dt>
                    <dd>Domaine public, droit moral à respecter</dd>
                    <dt className="text-studio-slate">Transcription</dt>
                    <dd>Wikisource, licence CC BY-SA</dd>
                    <dt className="text-studio-slate">Exemplaire BnF</dt>
                    <dd className="text-studio-brass">Référence et conditions à valider</dd>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="space-y-6">
              <Facture lignes={prixEstime} titre="Prix estimé" />
              <div>
                <h3 className={label}>Conditions</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[23px] text-studio-paper/85">
                  {CONDITIONS.map((c) => (
                    <li key={c}>{c.replaceAll("'", "’")}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="button" className={principal} onClick={() => setEtape(3)}>
              Préparer l’accord
            </button>
            <button type="button" className={secondaire} onClick={() => setEtape(1)}>
              Retour
            </button>
          </div>
        </section>
      )}

      {etape === 3 && (
        <section>
          {entete(
            "Enregistrez l’accord",
            "L’accord reçoit un numéro, une date et une empreinte SHA-256 qui permet de repérer toute modification.",
          )}
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <dl className="grid content-start gap-x-8 gap-y-4 border border-studio-paper/10 bg-studio-anthracite p-6 text-[15px] leading-[23px] sm:grid-cols-[auto_1fr]">
              <dt className="text-studio-slate">Organisme</dt>
              <dd className="break-words">{declaration.organisme}</dd>
              <dt className="text-studio-slate">Projet</dt>
              <dd className="break-words">{declaration.projet}</dd>
              <dt className="text-studio-slate">Usage</dt>
              <dd>
                {USAGES[declaration.usage]}, {declaration.canal.toLowerCase()},{" "}
                {declaration.dureeMois} mois
              </dd>
              <dt className="text-studio-slate">Textes</dt>
              <dd>{selection.map((t) => t.titre).join(" ; ")}</dd>
            </dl>
            <Facture lignes={prixEstime} titre="Prix estimé" />
          </div>
          <label className="mt-8 flex max-w-3xl cursor-pointer gap-4 text-[16px] leading-[25px]">
            <input
              type="checkbox"
              checked={accepte}
              onChange={(e) => setAccepte(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-studio-brass"
            />
            J’accepte les conditions et j’ai compris que cet accord de démonstration
            n’a pas de valeur juridique et n’entraîne aucun paiement.
          </label>
          {erreur && (
            <p role="alert" className="mt-4 text-[15px] text-studio-brass">
              {erreur}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              disabled={!accepte}
              onClick={enregistrer}
              className={principal}
            >
              Enregistrer et ouvrir le dialogue
            </button>
            <button type="button" className={secondaire} onClick={() => setEtape(2)}>
              Retour
            </button>
          </div>
        </section>
      )}

      {etape === 4 && accord && (
        <section>
          {entete(
            "Interrogez Victor Hugo",
            "Vous dialoguez avec un système automatique. Il cite des passages exacts des textes de votre accord et refuse de répondre quand il n’a pas de source.",
          )}
          <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
            <div className="min-w-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  poser(question);
                }}
                className="border border-studio-paper/15 bg-studio-anthracite p-5"
              >
                <label>
                  <span className={label}>Votre question</span>
                  <input
                    value={question}
                    maxLength={300}
                    onChange={(e) => setQuestion(e.target.value)}
                    className={champ}
                  />
                </label>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                  <label>
                    <span className={label}>Hugo parle depuis l’année</span>
                    <select
                      value={annee}
                      onChange={(e) => setAnnee(Number(e.target.value))}
                      className={champ}
                    >
                      {ANNEES.map((a) => (
                        <option key={a}>{a}</option>
                      ))}
                    </select>
                  </label>
                  <button type="submit" disabled={!question.trim()} className={principal}>
                    Demander
                  </button>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => poser(s)}
                      className="border border-studio-paper/25 px-3 py-2 text-left text-[14px] text-studio-paper/85 transition hover:border-studio-brass hover:text-studio-brass"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </form>

              <div aria-live="polite" className="mt-6 space-y-5">
                {echanges.map((e, i) => (
                  <article
                    key={echanges.length - i}
                    className="border-l-2 border-studio-brass bg-studio-anthracite/60 p-6"
                  >
                    <p className="text-[15px] text-studio-paper/80">{e.question}</p>
                    <p
                      className={`mt-3 text-[12px] font-semibold uppercase tracking-[0.12em] ${
                        e.statut === "source" ? "text-studio-brass" : "text-studio-slate"
                      }`}
                    >
                      {STATUTS[e.statut]}
                    </p>
                    {e.passage && e.ressource ? (
                      <>
                        <blockquote className="mt-3 font-serif text-[22px] leading-[31px]">
                          «&nbsp;{e.passage.texte}&nbsp;»
                        </blockquote>
                        <p className="mt-4 text-[14px] leading-[21px] text-studio-paper/80">
                          Victor Hugo,{" "}
                          <a
                            href={e.ressource.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-studio-brass/60 underline-offset-4 hover:text-studio-brass"
                          >
                            {e.ressource.titre}
                          </a>
                          , {e.ressource.date}
                        </p>
                        <details className="mt-4 text-[14px] leading-[21px] text-studio-paper/75">
                          <summary className="cursor-pointer text-studio-slate">
                            Expliquer cette réponse
                          </summary>
                          <p className="mt-2">{e.explication}</p>
                        </details>
                      </>
                    ) : (
                      <p className="mt-3 text-[16px] leading-[25px]">
                        {e.explication.replaceAll("'", "’")}
                        {e.ressource && ` Texte concerné : ${e.ressource.titre}.`}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <aside className="min-w-0 space-y-6">
              <div className="border border-studio-paper/10 bg-studio-anthracite p-6 text-[14px] leading-[21px]">
                <h3 className={label}>Accord enregistré</h3>
                <p className="mt-3 text-[16px]">{accord.numero}</p>
                <p className="mt-1 text-studio-paper/75">
                  {new Date(accord.horodatage).toLocaleString("fr-FR", {
                    dateStyle: "long",
                    timeStyle: "short",
                  })}
                </p>
                <p className="mt-3 break-all font-mono text-[12px] text-studio-paper/70">
                  {accord.empreinte}
                </p>
                <p className="mt-3 text-studio-paper/75">
                  Conservé dans ce navigateur uniquement.
                </p>
              </div>

              <Facture lignes={factureReelle} titre="Facture simulée" />

              <div className="text-[14px] leading-[21px]">
                <h3 className={label}>Relevé d’usage</h3>
                <p className="mt-3" data-testid="compteur">
                  {journal.length} question{journal.length > 1 ? "s" : ""},{" "}
                  {journal.filter((j) => j.statut === "source").length} avec citation
                </p>
                <ul className="mt-3 space-y-2">
                  {parts.map((p) => (
                    <li key={p.id} className="flex justify-between gap-4">
                      <span className="text-studio-paper/80">
                        {accord.ressources.find((r) => r.id === p.id)?.titre}
                        <span className="text-studio-paper/60"> ({p.citations})</span>
                      </span>
                      <span className="shrink-0 tabular-nums">{euros(p.centimes)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-studio-paper/70">
                  La part des contenus se répartit selon le nombre de citations.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  className={secondaire}
                  onClick={() =>
                    telecharger(`${accord.numero}.json`, {
                      accord,
                      journal,
                      facture: factureReelle,
                    })
                  }
                >
                  Télécharger le dossier
                </button>
                <button type="button" className={secondaire} onClick={recommencer}>
                  Effacer et recommencer
                </button>
              </div>
            </aside>
          </div>
        </section>
      )}
    </div>
  );
}
