import { souffler, type Media } from "../lib/repliques";

export type Partie = { display_text: string; spoken_text: string; media: Media };
export type Sorties = {
  image: HTMLVideoElement;
  son: HTMLAudioElement;
  voix: SpeechSynthesisVoice | null;
  /* Le visage filmé remplace la boucle d'écoute quand visage vaut true. */
  montrer: (etat: { partie: number; ligne: string; visage: boolean }) => void;
  arret: AbortSignal;
};

/* Voix française installée sur l'appareil : le texte n'est envoyé à aucun service. */
export function voixLocale(): SpeechSynthesisVoice | null {
  if (typeof speechSynthesis === "undefined") return null;
  const fr = speechSynthesis.getVoices().filter((v) => /^fr/i.test(v.lang) && v.localService);
  const note = (v: SpeechSynthesisVoice) =>
    (/thomas|paul|henri|claude|nicolas|jacques|homme|\bmale/i.test(v.name) ? 4 : 0) + (/premium|enhanced|natural|améliorée/i.test(v.name) ? 2 : 0) + (/^fr[-_]FR/i.test(v.lang) ? 1 : 0);
  return fr.sort((a, b) => note(b) - note(a))[0] ?? null;
}

const enregistree = (m: Media) => Boolean(m.audio_url || (m.mode === "prerendered_lipsync" && m.video_url));
export const lisible = (parties: Partie[], voix: SpeechSynthesisVoice | null) =>
  parties.length > 0 && parties.every((p) => voix || enregistree(p.media));

function jouer(lecteur: HTMLMediaElement, url: string, media: Media, ligne: (t: string) => void, arret: AbortSignal) {
  return new Promise<void>((fini, echec) => {
    const fin = new AbortController();
    const finir = (suite: () => void) => {
      fin.abort();
      lecteur.pause();
      suite();
    };
    const o = { signal: fin.signal };
    lecteur.addEventListener("timeupdate", () => ligne(media.subtitles.find((s) => lecteur.currentTime >= s.start && lecteur.currentTime < s.end)?.text ?? ""), o);
    lecteur.addEventListener("ended", () => finir(fini), o);
    lecteur.addEventListener("error", () => finir(() => echec(new Error("média illisible"))), o);
    arret.addEventListener("abort", () => finir(fini), o);
    lecteur.src = url;
    lecteur.play().catch((e) => finir(() => echec(e)));
  });
}

const attendre = (ms: number, arret: AbortSignal) =>
  new Promise<void>((fini) => {
    const t = setTimeout(fini, ms);
    arret.addEventListener("abort", () => { clearTimeout(t); fini(); }, { once: true });
  });

async function dire(partie: Partie, voix: SpeechSynthesisVoice, ligne: (t: string) => void, arret: AbortSignal) {
  const lignes = souffler(partie.spoken_text);
  for (const [i, l] of lignes.entries()) {
    if (arret.aborted) return;
    ligne(partie.media.subtitles[i]?.text ?? "");
    await new Promise<void>((fini, echec) => {
      const e = new SpeechSynthesisUtterance(l.texte);
      e.voice = voix;
      e.lang = voix.lang;
      e.rate = 0.92;
      e.pitch = 0.85;
      /* Certains navigateurs n'annoncent pas toujours la fin d'une phrase. */
      const garde = setTimeout(fini, 4000 + l.texte.length * 150);
      e.onend = () => { clearTimeout(garde); fini(); };
      e.onerror = () => { clearTimeout(garde); if (arret.aborted) fini(); else echec(new Error("voix indisponible")); };
      arret.addEventListener("abort", () => { speechSynthesis.cancel(); fini(); }, { once: true });
      speechSynthesis.speak(e);
    });
    await attendre(l.pause, arret);
  }
}

/*
 * Lit les parties l'une après l'autre :
 *   prerendered_lipsync  le clip filmé, plein cadre, avec ses sous-titres ;
 *   tts_over_idle        la voix seule, sur la boucle d'écoute, lèvres fermées.
 * Sans enregistrement, la voix de l'appareil lit spoken_text sur la même boucle.
 */
export async function lire(parties: Partie[], { image, son, voix, montrer, arret }: Sorties) {
  for (const [partie, p] of parties.entries()) {
    if (arret.aborted) return;
    const m = p.media;
    const filme = m.mode === "prerendered_lipsync" && m.video_url;
    const ligne = (visage: boolean) => (t: string) => { if (!arret.aborted) montrer({ partie, ligne: t, visage }); };
    ligne(Boolean(filme))("");
    try {
      if (filme) await jouer(image, filme, m, ligne(true), arret);
      else if (m.audio_url) await jouer(son, m.audio_url, m, ligne(false), arret);
      else if (voix) await dire(p, voix, ligne(false), arret);
    } catch (e) {
      /* Un fichier manquant ne coupe pas la lecture si l'appareil peut prendre le relais. */
      if (!voix || !enregistree(m)) throw e;
      await dire(p, voix, ligne(false), arret);
    }
  }
}
