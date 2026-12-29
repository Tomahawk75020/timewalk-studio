"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ACCUEIL, compteRendu, converser, DEPART, PRISES, type Tour } from "../lib/hugo";
import { masquer, TOURS_TRANSMIS } from "../lib/hugo-libre";
import exil from "../lib/corpus-hugo.json";
import vie from "../lib/textes-hugo.json";
import type { Ressource } from "../lib/types";

const CATALOGUE: Ressource[] = [...exil, ...vie];
const ANNEES = [1832, 1849, 1856, 1862, 1869, 1885];
const MUET = "muet";
const EVENEMENT = "hugo:question";

/* Bouton d'une activité : il pose sa question dans la conversation de la page. */
export function Poser({ question, annee, children }: { question: string; annee?: number; children: ReactNode }) {
  return (
    <button type="button" className="bouton vide" onClick={() => dispatchEvent(new CustomEvent(EVENEMENT, { detail: { question, annee } }))}>
      {children}
    </button>
  );
}

/* libre : la page propose aussi la conversation rédigée par un modèle d'IA, sur accord du visiteur. */
export default function Dialogue({ children, libre = false }: { children: ReactNode; libre?: boolean }) {
  const [accord, setAccord] = useState(false);
  const [simple, setSimple] = useState(false);
  const [tours, setTours] = useState<Tour[]>([]);
  const [attente, setAttente] = useState("");
  const [saisie, setSaisie] = useState("");
  const [annee, setAnnee] = useState(1885);
  const [prise, setPrise] = useState("");
  const [bouge, setBouge] = useState(false);
  const [copie, setCopie] = useState("");
  const section = useRef<HTMLElement>(null);
  const fil = useRef<HTMLDivElement>(null);
  const boucle = useRef<HTMLVideoElement>(null);
  const parole = useRef<HTMLVideoElement>(null);
  const minuterie = useRef(0);
  const silence = useRef(0);
  const arret = useRef(false);
  const etat = useRef({ tours, annee });
  etat.current = { tours, annee };

  /* La boucle d'écoute ne tourne qu'à l'écran, et jamais si le visiteur a demandé moins d'animations. */
  useEffect(() => {
    const v = boucle.current;
    if (!v) return;
    arret.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vue = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) {
        v.pause();
        parole.current?.pause();
      } else if (!arret.current) v.play().catch(() => {});
    });
    vue.observe(v);
    return () => {
      vue.disconnect();
      clearTimeout(minuterie.current);
      clearTimeout(silence.current);
    };
  }, []);

  useEffect(() => {
    const f = fil.current;
    const dernier = f?.querySelector<HTMLElement>(".tour:last-child");
    if (f && dernier) f.scrollTo({ top: dernier.offsetTop - 8, behavior: arret.current ? "auto" : "smooth" });
  }, [tours, attente]);

  useEffect(() => {
    const recevoir = (e: Event) => {
      const { question, annee: a } = (e as CustomEvent<{ question: string; annee?: number }>).detail;
      if (a) setAnnee(a);
      section.current?.scrollIntoView({ behavior: arret.current ? "auto" : "smooth" });
      poser(question, a);
    };
    addEventListener(EVENEMENT, recevoir);
    return () => removeEventListener(EVENEMENT, recevoir);
  });

  function jouer(nom: string) {
    const v = parole.current;
    if (!v) return;
    clearTimeout(silence.current);
    v.muted = v.loop = false;
    v.src = `/films/${nom}.mp4`;
    setPrise(nom);
    v.play().catch(() => setPrise(""));
  }

  /* Réponse écrite : le visage parle sans le son, le temps de la lire à peu près, puis revient à l'écoute. */
  function remuer(texte: string) {
    const v = parole.current;
    if (!v || arret.current) return;
    clearTimeout(silence.current);
    v.muted = v.loop = true;
    /* La parole commence à 0,7 s dans la prise d'accueil. */
    v.src = `/films/${PRISES.accueil}.mp4#t=0.7`;
    setPrise(MUET);
    v.play().catch(() => setPrise(""));
    silence.current = window.setTimeout(taire, Math.min(2500 + texte.length * 35, 9000));
  }

  function taire() {
    clearTimeout(silence.current);
    parole.current?.pause();
    setPrise("");
  }

  /* Rend null en cas de panne, de quota ou de réponse écartée : la conversation continue avec les textes. */
  async function demander(question: string, a: number, precedents: Tour[]): Promise<Tour | null> {
    try {
      const r = await fetch("/api/hugo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: masquer(question),
          annee: a,
          simple,
          precedents: precedents.filter((t) => !t.fixe).slice(-TOURS_TRANSMIS).map((t) => ({ question: masquer(t.question), reponse: t.texte })),
        }),
        signal: AbortSignal.timeout(30_000),
      });
      const { tour } = await r.json();
      return r.ok && tour ? { ...tour, question } : null;
    } catch {
      return null;
    }
  }

  function poser(texte: string, en?: number) {
    const question = texte.trim();
    if (!question || attente) return;
    taire();
    setSaisie("");
    setCopie("");
    setAttente(question);
    /* Un temps de réflexion, pour que la réponse se lise comme une réponse. */
    minuterie.current = window.setTimeout(async () => {
      const { tours: precedents, annee: a } = etat.current;
      const local = converser(question, { catalogue: CATALOGUE, annee: en ?? a, precedents });
      const tour = (libre && accord && !local.fixe && (await demander(question, en ?? a, precedents))) || local;
      setTours([...precedents, tour]);
      setAttente("");
      const nom = tour.passage && PRISES[tour.passage.id];
      if (nom) jouer(nom);
      /* Pas de mise en scène sur les numéros d'aide. */
      else if (!tour.fixe || tour.suites.length) remuer(tour.texte);
    }, 700);
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(compteRendu(tours));
      setCopie("Échange copié, avec ses sources.");
    } catch {
      setCopie("La copie a échoué. Sélectionnez le texte à la main.");
    }
  }

  function basculer() {
    const v = boucle.current;
    if (!v) return;
    arret.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else {
      v.pause();
      taire();
    }
  }

  const dernier = tours[tours.length - 1];
  const millesime = dernier?.ressource?.annee ?? dernier?.allerEn;
  const suites = (dernier ? dernier.suites : DEPART).filter((s) => !tours.some((t) => t.question === s));

  return (
    <section className="dialogue" id="dialogue" ref={section}>
      <div className="face">
        <video ref={boucle} src="/films/hugo-ecoute.mp4" poster="/films/hugo-ecoute.jpg" muted loop playsInline preload="metadata" aria-label="L’avatar de Victor Hugo écoute, face à vous" onPlay={() => setBouge(true)} onPause={() => setBouge(false)} />
        <video ref={parole} className={prise ? "parle" : ""} playsInline preload="none" aria-label="L’avatar de Victor Hugo parle" onEnded={() => setPrise("")} />
        {millesime && <p className="millesime" aria-hidden="true" key={tours.length}>{millesime}</p>}
        <div className="regie">
          {prise && prise !== MUET ? (
            <button type="button" className="bouton" onClick={taire}>Interrompre</button>
          ) : (
            <button type="button" className="bouton" onClick={() => jouer(PRISES.accueil)}>Écouter Victor Hugo</button>
          )}
          <button type="button" className="lien" onClick={basculer}>{bouge ? "Figer l’image" : "Animer l’image"}</button>
        </div>
      </div>

      <div className="cadre">
        <div className="echange">
          <div className="titre">{children}</div>
          <div className="fil" ref={fil} role="log" aria-label="Conversation" tabIndex={0}>
            <div className="tour">
              <p className="avatar">{ACCUEIL}</p>
            </div>
            {tours.map((t, i) => (
              <div className="tour" key={i}>
                <p className="question"><span className="sr-only">Vous : </span>{t.question}</p>
                <p className="avatar">{t.texte}</p>
                {t.passage && t.ressource && (
                  <blockquote className={t.passage.texte.includes("\n") ? "vers" : undefined}>
                    <p>{t.passage.texte}</p>
                    <footer>
                      {t.ressource.titre}, {t.ressource.date}.{" "}
                      <a className="lien" href={t.ressource.source} target="_blank" rel="noreferrer">Lire la page complète</a>
                    </footer>
                  </blockquote>
                )}
                {t.sorte === "repere" && <p className="note">Repère écrit par Timewalk</p>}
                {t.sorte === "libre" && <p className="note">Réponse rédigée par une IA à partir des textes du site</p>}
              </div>
            ))}
            {attente && (
              <div className="tour">
                <p className="question">{attente}</p>
                <p className="avatar songe">Je cherche la page…</p>
              </div>
            )}
          </div>

          <div className="suites">
            {dernier?.allerEn && (
              <button type="button" onClick={() => { setAnnee(dernier.allerEn!); poser(dernier.question, dernier.allerEn); }}>
                Aller en {dernier.allerEn}
              </button>
            )}
            {dernier?.passage && <button type="button" onClick={() => poser("Expliquez-moi ce passage")}>Expliquez-moi ce passage</button>}
            {suites.map((s) => (
              <button type="button" key={s} onClick={() => poser(s)}>{s}</button>
            ))}
          </div>

          {libre && (
            <label className="accord">
              <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} />
              <span>
                Activer la conversation libre. J’ai 15 ans ou plus et j’accepte que mes questions soient envoyées à Anthropic,
                dont l’IA rédige alors les réponses. Je n’y mets ni nom ni coordonnées.
              </span>
            </label>
          )}

          <form onSubmit={(e) => { e.preventDefault(); poser(saisie); }}>
            <label htmlFor="q-hugo" className="sr-only">Votre question à Victor Hugo</label>
            <input id="q-hugo" value={saisie} onChange={(e) => setSaisie(e.target.value)} maxLength={300} autoComplete="off" placeholder="Votre question à Victor Hugo" />
            <button type="submit" className="bouton">Demander</button>
          </form>

          <div className="outils">
            <label>
              Lui parler en{" "}
              <select value={annee} onChange={(e) => setAnnee(Number(e.target.value))}>
                {[...new Set([...ANNEES, annee])].sort().map((a) => (
                  <option key={a} value={a}>{a === 1885 ? "1885, toute sa vie" : a}</option>
                ))}
              </select>
            </label>
            {accord && (
              <label>
                <input type="checkbox" checked={simple} onChange={(e) => setSimple(e.target.checked)} /> Avec des mots simples
              </label>
            )}
            {tours.length > 0 && <button type="button" className="lien" onClick={copier}>Copier l’échange</button>}
            <span role="status">{copie}</span>
          </div>
          <p className="note">
            Avatar, image et voix créés avec l’IA. Les citations sont de Victor Hugo, mot pour mot.{" "}
            {accord
              ? "L’IA peut se tromper dans les autres phrases : vérifiez avec la source."
              : "Vos questions restent sur votre appareil."}
          </p>
        </div>
      </div>
    </section>
  );
}
