"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ACCUEIL, compteRendu, converser, DEPART, type Tour } from "../lib/hugo";
import { masquer, TOURS_TRANSMIS } from "../lib/hugo-libre";
import exil from "../lib/corpus-hugo.json";
import vie from "../lib/textes-hugo.json";
import type { Passage, Ressource } from "../lib/types";
import { decouper, ere, ERES, TOUTE_SA_VIE, type Repliques } from "../lib/repliques";
import { lire, lisible, voixLocale, type Partie } from "./lecteur";

const CATALOGUE: Ressource[] = [...exil, ...vie];
/* La dernière époque ouvre tous les textes : elle se confond avec « Toute sa vie ». */
const EPOQUES = [...ERES.slice(0, -1), TOUTE_SA_VIE];
const FIN = TOUTE_SA_VIE.year_range[1];
/* L'époque choisie ouvre tous les textes écrits jusqu'à sa dernière année. */
const finEpoque = (annee: number) => (annee >= FIN ? FIN : ere(annee).year_range[1]);

/* Ce que l'avatar dit à voix haute pour ce tour. Les réponses qui donnent un numéro d'aide ne se lisent pas. */
function partition(tour: Tour | undefined, repliques: Repliques | null): Partie[] {
  if (!repliques || (tour?.fixe && /\b3114\b/.test(tour.texte))) return [];
  const texte = tour?.texte ?? ACCUEIL;
  const entree = tour?.passage && repliques.entries.find((e) => e.passage_id === tour.passage!.id);
  if (entree) return [...(entree.context_bridge.display_text === texte ? [entree.context_bridge] : decouper(texte)), ...entree.chunks];
  const connue = repliques.avatar_lines.find((l) => l.chunks.map((c) => c.display_text).join(" ") === texte.replace(/\s*\n\s*/g, " "));
  return connue?.chunks ?? decouper(texte);
}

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
  const [annee, setAnnee] = useState(FIN);
  const [repliques, setRepliques] = useState<Repliques | null>(null);
  const [voix, setVoix] = useState<SpeechSynthesisVoice | null>(null);
  /* Le visiteur a demandé la voix : les réponses suivantes se lisent d'elles-mêmes. */
  const [haute, setHaute] = useState(false);
  const [lecture, setLecture] = useState<{ tour: number; partie: number; ligne: string; visage: boolean } | null>(null);
  const [bouge, setBouge] = useState(false);
  const [copie, setCopie] = useState("");
  const section = useRef<HTMLElement>(null);
  const fil = useRef<HTMLDivElement>(null);
  const boucle = useRef<HTMLVideoElement>(null);
  const parole = useRef<HTMLVideoElement>(null);
  const minuterie = useRef(0);
  const son = useRef<HTMLAudioElement>(null);
  const enCours = useRef<AbortController | null>(null);
  const arret = useRef(false);
  const etat = useRef({ tours, annee, haute, voix, repliques });
  etat.current = { tours, annee, haute, voix, repliques };

  /* La boucle d'écoute ne tourne qu'à l'écran, et jamais si le visiteur a demandé moins d'animations. */
  useEffect(() => {
    const v = boucle.current;
    if (!v) return;
    arret.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vue = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!arret.current) v.play().catch(() => {});
    });
    vue.observe(v);
    /* La voix s'arrête quand toute la conversation a quitté l'écran. */
    const presence = new IntersectionObserver(([e]) => { if (!e.isIntersecting) taire(); });
    if (section.current) presence.observe(section.current);
    return () => {
      vue.disconnect();
      presence.disconnect();
      clearTimeout(minuterie.current);
      enCours.current?.abort();
    };
  }, []);

  useEffect(() => {
    fetch("/media/repliques-hugo.json").then((r) => (r.ok ? r.json() : null)).then(setRepliques).catch(() => {});
    if (typeof speechSynthesis === "undefined") return;
    const choisir = () => setVoix(voixLocale());
    choisir();
    speechSynthesis.addEventListener("voiceschanged", choisir);
    return () => speechSynthesis.removeEventListener("voiceschanged", choisir);
  }, []);

  useEffect(() => {
    const f = fil.current;
    const dernier = f?.querySelector<HTMLElement>(".tour:last-child");
    if (f && dernier) f.scrollTo({ top: dernier.offsetTop - 8, behavior: arret.current ? "auto" : "smooth" });
  }, [tours, attente]);

  useEffect(() => {
    const recevoir = (e: Event) => {
      const { question, annee: a } = (e as CustomEvent<{ question: string; annee?: number }>).detail;
      if (a) setAnnee(finEpoque(a));
      section.current?.scrollIntoView({ behavior: arret.current ? "auto" : "smooth" });
      poser(question, a && finEpoque(a));
    };
    addEventListener(EVENEMENT, recevoir);
    return () => removeEventListener(EVENEMENT, recevoir);
  });

  /* tour vaut -1 pour le message d'accueil. */
  async function dire(tour: number, parties: Partie[]) {
    enCours.current?.abort();
    const { voix: v } = etat.current;
    if (!parole.current || !son.current || !lisible(parties, v)) return;
    const c = (enCours.current = new AbortController());
    /* Safari n'autorise la voix que si elle a été sollicitée pendant un clic. */
    if (v && !speechSynthesis.speaking) speechSynthesis.speak(new SpeechSynthesisUtterance(""));
    try {
      await lire(parties, { image: parole.current, son: son.current, voix: v, arret: c.signal, montrer: (e) => setLecture({ tour, ...e }) });
    } catch {
      /* Lecture refusée par le navigateur : le texte reste affiché. */
    }
    if (enCours.current === c) taire();
  }

  function taire() {
    enCours.current?.abort();
    enCours.current = null;
    setLecture(null);
  }

  function ecouter() {
    setHaute(true);
    const i = etat.current.tours.length - 1;
    dire(i, partition(etat.current.tours[i], repliques));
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
      const e = etat.current;
      if (e.haute) dire(precedents.length, partition(tour, e.repliques));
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
    else v.pause();
  }

  /* Pendant la lecture, le segment prononcé ressort dans la citation. */
  function suivre(passage: Passage, tour: number): ReactNode {
    const chunks = lecture?.tour === tour && repliques?.entries.find((e) => e.passage_id === passage.id)?.chunks;
    if (!chunks) return passage.texte;
    const rang = lecture!.partie - (partition(tours[tour], repliques).length - chunks.length);
    let fin = 0;
    return chunks.map((c, k) => {
      const debut = fin;
      fin = passage.texte.indexOf(c.display_text, debut) + c.display_text.length;
      return <span key={k} className={k === rang ? "dit" : "tu"}>{passage.texte.slice(debut, fin)}</span>;
    });
  }

  const dernier = tours[tours.length - 1];
  const millesime = dernier?.ressource?.annee ?? dernier?.allerEn;
  const aLire = partition(dernier, repliques);
  const appareil = voix && aLire.some((p) => p.media.mode === "tts_over_idle" && !p.media.audio_url);
  const suites = (dernier ? dernier.suites : DEPART).filter((s) => !tours.some((t) => t.question === s));

  return (
    <section className="dialogue" id="dialogue" ref={section}>
      <div className="face">
        <video ref={boucle} src="/films/hugo-ecoute.mp4" poster="/films/hugo-ecoute.jpg" muted loop playsInline preload="metadata" aria-label="L’avatar de Victor Hugo écoute, face à vous" onPlay={() => setBouge(true)} onPause={() => setBouge(false)} />
        <video ref={parole} className={lecture?.visage ? "parle" : ""} playsInline preload="none" aria-label="L’avatar de Victor Hugo parle" />
        <audio ref={son} preload="none" />
        {millesime && <p className="millesime" aria-hidden="true" key={tours.length}>{millesime}</p>}
        {lecture?.ligne && <p className="sous-titre" aria-hidden="true"><span>{lecture.ligne}</span></p>}
        <div className="regie">
          {lecture ? (
            <button type="button" className="bouton" onClick={taire}>Interrompre</button>
          ) : (
            lisible(aLire, voix) && <button type="button" className="bouton" onClick={ecouter}>{dernier ? "Écouter cette réponse" : "Écouter Victor Hugo"}</button>
          )}
          {haute && <button type="button" className="lien" onClick={() => { setHaute(false); taire(); }}>Couper la voix</button>}
          {!lecture && <button type="button" className="lien" onClick={basculer}>{bouge ? "Figer l’image" : "Animer l’image"}</button>}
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
                    <p>{suivre(t.passage, i)}</p>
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
              <button type="button" onClick={() => { const a = finEpoque(dernier.allerEn!); setAnnee(a); poser(dernier.question, a); }}>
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
              Époque{" "}
              <select value={annee} onChange={(e) => setAnnee(Number(e.target.value))}>
                {EPOQUES.map((e) => (
                  <option key={e.id} value={e.year_range[1]}>{e.label}</option>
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
            {haute && appareil && " Cette réponse est lue par la voix de synthèse de votre appareil."}
          </p>
        </div>
      </div>
    </section>
  );
}
