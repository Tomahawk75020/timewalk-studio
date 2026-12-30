/*
 * Écrit public/media/repliques-hugo.json à partir du corpus.
 * Un fichier déposé dans public/media est rattaché à son segment :
 *   clips/<id>.mp4 (visage et voix), audio/<id>.mp3 (voix seule, sur la boucle d'écoute).
 * Usage : npm run repliques
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { ACCUEIL, FILS, FIXES } from "../lib/hugo.ts";
import { decouper, ere, ERES, segment, souffles, TOUTE_SA_VIE, type Repliques, type Segment } from "../lib/repliques.ts";
import type { Ressource } from "../lib/types.ts";

const racine = new URL("../", import.meta.url);
const lire = (f: string): Ressource[] => JSON.parse(readFileSync(new URL(f, racine), "utf8"));
const catalogue = [...lire("lib/corpus-hugo.json"), ...lire("lib/textes-hugo.json")];
const MENTION = "Avatar, image et voix générés par IA ; texte original non modifié.";

/* Extraits prévus pour les clips filmés : du premier au dernier mot indiqués, d'un seul tenant. */
const CLIPS: Record<string, [string, string] | []> = {
  "miserables-1": ["tant qu’il y aura sur la terre", "inutiles."],
  "geneve-1": [],
  "misere-1849-2": [],
  "demain-1": ["Demain, dès l’aube", "tu m’attends.\n"],
  "enseignement-1": ["L’instruction gratuite", "tous les degrés."],
  "paix-1849-2": [],
  "ultima-verba-1": ["S’il en demeure", "celui-là !"],
};
function extrait(texte: string, [debut, fin]: string[]): string[] {
  if (!debut) return [];
  const a = texte.indexOf(debut);
  const b = texte.replace(/[\u00a0\u202f]/g, " ").indexOf(fin, a);
  if (a < 0 || b < 0) throw new Error(`Extrait introuvable : ${debut}`);
  return [texte.slice(a, b + fin.length)];
}

/* La prise d'accueil existe déjà : ses repères de temps sont relevés sur le son. */
const ACCUEIL_FILME: Segment["media"] = {
  mode: "prerendered_lipsync",
  video_url: "/films/hugo-bonjour.mp4",
  audio_url: null,
  subtitles: [
    { start: 0.5, end: 3.3, text: "Je suis un avatar de Victor Hugo, créé avec l’IA." },
    { start: 3.6, end: 7, text: "Posez-moi une question sur Les Misérables, la justice ou la misère." },
    { start: 7.3, end: 8.9, text: "Je vous répondrai avec ses textes." },
  ],
};

const manque: string[] = [];
function rattacher(s: Segment, id: string): Segment {
  const clip = `/media/clips/${id}.mp4`;
  const son = `/media/audio/${id}.mp3`;
  const chemin = (u: string) => new URL(`public${u}`, racine);
  const video = existsSync(chemin(clip));
  const audio = existsSync(chemin(son));
  if (!video && !audio) {
    manque.push(id);
    return s;
  }
  const duree = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", chemin(video ? clip : son).pathname], { encoding: "utf8" }));
  const k = duree / s.estimated_duration_sec;
  const a = (n: number) => Math.round(n * k * 10) / 10;
  return {
    ...s,
    estimated_duration_sec: Math.round(duree * 10) / 10,
    media: {
      mode: video ? "prerendered_lipsync" : "tts_over_idle",
      video_url: video ? clip : null,
      audio_url: audio ? son : null,
      subtitles: s.media.subtitles.map((t) => ({ ...t, start: a(t.start), end: a(t.end) })),
    },
  };
}

const sortie: Repliques = {
  corpus_metadata: {
    author: "Victor Hugo",
    version: "1.0.0",
    language: "fr-FR",
    license: "Textes originaux : domaine public. Phrases de liaison : Timewalk, tous droits réservés.",
    default_idle_video_url: "/films/hugo-ecoute.mp4",
    total_texts: catalogue.length,
  },
  eras: [...ERES, TOUTE_SA_VIE],
  entries: catalogue.flatMap((r) =>
    r.passages.map((p, i) => {
      const id = `hugo_${r.id.replace(/-(\d{4})$/, "").replace(/-/g, "_")}_${r.annee}_${String(i + 1).padStart(2, "0")}`;
      const clip = CLIPS[p.id];
      return {
        id,
        passage_id: p.id,
        era_id: ere(r.annee).id,
        year: r.annee,
        source_title: r.titre,
        source_reference: `${r.genre}, ${r.date}`,
        source_url: r.source,
        themes: [p.theme, ...p.motsCles],
        priority: clip === undefined ? ("medium" as const) : ("high" as const),
        context_bridge: rattacher(segment(souffles(FILS[r.id].intro), 0), `${id.slice(0, -3)}_intro`),
        chunks: decouper(p.texte, extrait(p.texte, clip ?? [])).map((s) => rattacher(s, `${id}_c${s.chunk_index}`)),
        legal_traceability: {
          work_id: `FR-VH-${r.annee}-${r.id.replace(/-\d{4}$/, "").toUpperCase()}`,
          rights_status: "public_domain" as const,
          text_sha256: createHash("sha256").update(p.texte).digest("hex"),
          ai_generation_disclosure: MENTION,
        },
      };
    }),
  ),
  avatar_lines: [
    ["accueil", ACCUEIL] as const,
    ...Object.entries(FILS).map(([id, f]) => [`contexte_${id}`, f.contexte] as const),
    ...FIXES.map((r) => [`repere_${r.id}`, r.texte] as const),
  ].map(([id, texte]) => ({
    id,
    written_by: "Timewalk" as const,
    chunks:
      id === "accueil"
        ? [{ ...segment(souffles(texte), 1), media: ACCUEIL_FILME }]
        : decouper(texte).map((s) => rattacher(s, `${id}_c${s.chunk_index}`)),
  })),
};

writeFileSync(new URL("public/media/repliques-hugo.json", racine), JSON.stringify(sortie, null, 1) + "\n");
const n = (l: { chunks: Segment[] }[]) => l.reduce((t, e) => t + e.chunks.length, 0);
console.log(`${sortie.entries.length} passages, ${n(sortie.entries)} segments, ${n(sortie.avatar_lines)} segments de l'avatar ; sans enregistrement : ${new Set(manque).size}`);
