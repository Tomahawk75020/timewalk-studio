/*
 * Découpe d'un texte en répliques lisibles à voix haute.
 * display_text reste mot pour mot celui de la source ; spoken_text est réservé à la synthèse vocale.
 */

export type SousTitre = { start: number; end: number; text: string };
export type Media = {
  mode: "prerendered_lipsync" | "tts_over_idle";
  video_url: string | null;
  audio_url: string | null;
  subtitles: SousTitre[];
};
export type Segment = {
  chunk_index: number;
  display_text: string;
  spoken_text: string;
  estimated_duration_sec: number;
  media: Media;
};
export type Ere = { id: string; label: string; year_range: [number, number] };
export type Entree = {
  id: string;
  passage_id: string;
  era_id: string;
  year: number;
  source_title: string;
  source_reference: string;
  source_url: string;
  themes: string[];
  priority: "high" | "medium";
  context_bridge: Segment;
  chunks: Segment[];
  legal_traceability: { work_id: string; rights_status: "public_domain"; text_sha256: string; ai_generation_disclosure: string };
};
export type Replique = { id: string; written_by: "Timewalk"; chunks: Segment[] };
export type Repliques = {
  corpus_metadata: { author: string; version: string; language: string; license: string; default_idle_video_url: string; total_texts: number };
  eras: Ere[];
  entries: Entree[];
  avatar_lines: Replique[];
};

export const ERES: Ere[] = [
  { id: "1832", label: "1832 à 1848, le poète et le citoyen", year_range: [1832, 1848] },
  { id: "1849", label: "1849 à 1851, le député et l’orateur", year_range: [1849, 1851] },
  { id: "1856", label: "1852 à 1861, l’exil", year_range: [1852, 1861] },
  { id: "1862", label: "1862 à 1868, Les Misérables", year_range: [1862, 1868] },
  { id: "1869", label: "1869 à 1885, le retour et les luttes", year_range: [1869, 1885] },
];
export const TOUTE_SA_VIE: Ere = { id: "all", label: "Toute sa vie, 1832 à 1885", year_range: [1832, 1885] };
export const ere = (annee: number) => ERES.find((e) => annee <= e.year_range[1]) ?? ERES[ERES.length - 1];

const UNITES = "zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf".split(" ");
const DIZAINES = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];

export function enLettres(n: number): string {
  if (n < 20) return UNITES[n];
  if (n < 100) {
    const d = Math.floor(n / 10);
    const u = d === 7 || d === 9 ? (n % 10) + 10 : n % 10;
    if (!u) return DIZAINES[d] + (d === 8 ? "s" : "");
    return DIZAINES[d] + ((u === 1 || u === 11) && d < 8 ? " et " : "-") + UNITES[u];
  }
  const [base, mot] = n < 1000 ? [100, "cent"] : [1000, "mille"];
  const k = Math.floor(n / base);
  const r = n % base;
  return `${k > 1 ? `${enLettres(k)} ` : ""}${mot}${base === 100 && k > 1 && !r ? "s" : ""}${r ? ` ${enLettres(r)}` : ""}`;
}

/* Texte tel qu'il doit être prononcé : nombres en lettres, abréviations dites, tirets et crochets retirés. */
export const oral = (texte: string) =>
  texte
    .replace(/\[…\]|[—–«»“”]/g, " ")
    .replace(/Napoléon III/g, "Napoléon trois")
    .replace(/\bM\.\s(?=\p{Lu})/gu, "Monsieur ")
    .replace(/\b1er\b/g, "premier")
    .replace(/\d+/g, (n) => enLettres(Number(n)))
    .replace(/\s+/g, " ")
    .replace(/ ([,.])/g, "$1")
    .trim();

const mots = (t: string) => t.split(/\s+/).filter((m) => /[\p{L}\p{N}]/u.test(m)).length;

/* Groupes de souffle : la phrase se coupe à la ponctuation, sans laisser un mot isolé. */
export function souffles(texte: string): string[] {
  const bouts = texte.replace(/\bM\.(?=\s\p{Lu})/gu, "M\u0001").match(/[^,;:.!?…\n]*(?:[,;:.!?…\]\n]+[\s\u00a0]*|$)/g) ?? [];
  const sortie: string[] = [];
  /* Une espace fine peut précéder le signe : « bruit ; » reste d'un seul tenant. */
  for (const b of bouts.map((x) => x.replace(/\u0001/g, ".")).filter(Boolean)) {
    const avant = sortie[sortie.length - 1];
    const colle = avant !== undefined && (mots(b) === 0 || mots(avant) < 3 || (mots(b) < 3 && !/[.;:!?]\s*$|\n\s*$/.test(avant)));
    if (colle && mots(avant) + mots(b) <= 16) sortie[sortie.length - 1] += b;
    else sortie.push(b);
  }
  return sortie;
}

const pause = (t: string) => (/[.!?…]\s*$/.test(t) ? 600 : /[;:]\s*$/.test(t) ? 450 : 280);

/* Regroupe les souffles en segments de 15 à 35 mots, de préférence en fin de phrase. */
export function segmenter(texte: string, isoles: string[] = []): string[][] {
  const s = souffles(texte);
  const bornes = new Set<number>();
  let position = 0;
  const debuts = s.map((x) => (position += x.length) - x.length);
  for (const extrait of isoles) {
    const i = texte.indexOf(extrait);
    if (i < 0) continue;
    const a = debuts.indexOf(i);
    const b = debuts.findIndex((d) => d >= i + extrait.length);
    if (a > 0) bornes.add(a);
    if (b > 0) bornes.add(b);
  }
  const cout = [0, ...s.map(() => Infinity)];
  const depuis = [0, ...s.map(() => 0)];
  for (let j = 1; j <= s.length; j++)
    for (let i = j - 1; i >= 0; i--) {
      const n = mots(s.slice(i, j).join(""));
      const c = cout[i] + 1 + Math.max(0, 15 - n) + 3 * Math.max(0, n - 35) + (j === s.length || /[.!?]\s*$/.test(s[j - 1]) ? 0 : /[;:]\s*$/.test(s[j - 1]) ? 2 : 6);
      if (c < cout[j]) [cout[j], depuis[j]] = [c, i];
      if (bornes.has(i)) break;
    }
  const sortie: string[][] = [];
  for (let j = s.length; j > 0; j = depuis[j]) sortie.unshift(s.slice(depuis[j], j));
  return sortie;
}

const arrondi = (n: number) => Math.round(n * 10) / 10;

export function segment(phrases: string[], index: number): Segment {
  let t = 0.4;
  const lignes = phrases.map((p) => p.replace(/\s+/g, " ").trim());
  const subtitles = lignes.map((text) => {
    const start = arrondi(t);
    t += oral(text).length / 13.5;
    const ligne = { start, end: arrondi(t), text };
    t += pause(text) / 1000;
    return ligne;
  });
  return {
    chunk_index: index,
    display_text: phrases.join("").trim(),
    spoken_text: `<break time="400ms"/> ${lignes.map((l) => `${oral(l)} <break time="${pause(l)}ms"/>`).join(" ")}`,
    estimated_duration_sec: arrondi(t),
    media: { mode: "tts_over_idle", video_url: null, audio_url: null, subtitles },
  };
}

export const decouper = (texte: string, isoles?: string[]) => segmenter(texte, isoles).map((p, i) => segment(p, i + 1));

/* Relit spoken_text pour un moteur qui ne comprend pas le SSML : une ligne par souffle, avec sa pause. */
export const souffler = (ssml: string) =>
  [...ssml.matchAll(/([^<>]+?)\s*<break time="(\d+)ms"\/>/g)].map(([, texte, ms]) => ({ texte: texte.trim(), pause: Number(ms) })).filter((l) => l.texte);
