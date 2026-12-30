import { controler, masquer } from "../lib/hugo-libre.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { enLettres, souffler, type Repliques } from "../lib/repliques.ts";
import { repondre } from "../lib/agent.ts";
import { converser, DEPART, FILS, type Tour } from "../lib/hugo.ts";
import {
  accordIntact,
  calculerPrix,
  creerAccord,
  repartirContenus,
  total,
} from "../lib/droits.ts";
import type { Ressource } from "../lib/types.ts";

const catalogue: Ressource[] = JSON.parse(
  readFileSync(new URL("../lib/corpus-hugo.json", import.meta.url), "utf8"),
);
const tous = catalogue.map((r) => r.id);
const poser = (q: string, autorises = tous, anneeLimite = 1870) =>
  repondre(q, { catalogue, autorises, anneeLimite });

test("les questions courantes trouvent le bon texte", () => {
  const attendus: [string, string][] = [
    ["Que pensez-vous de la peine de mort ?", "geneve"],
    ["Pourquoi refusez-vous l'amnistie ?", "amnistie"],
    ["Que dites-vous de l'esclavage en Amérique ?", "john-brown"],
    ["Pourquoi avoir écrit Les Misérables ?", "miserables"],
    ["Vous dessinez : parlez-moi de vos dessins", "enfants-1862"],
    ["L'art doit-il être utile ?", "shakespeare"],
    ["Qu'est-ce que la liberté ?", "duvernois"],
    ["Voulez-vous les États-Unis d'Europe ?", "lausanne"],
    ["Que pensez-vous des ballons ?", "tissandier"],
    ["Que raconte le recueil des Contemplations ?", "contemplations"],
  ];
  for (const [q, id] of attendus) {
    const r = poser(q);
    assert.equal(r.statut, "source", q);
    assert.equal(r.ressource?.id, id, q);
  }
});

test("l'agent refuse les anachronismes et les sujets absents", () => {
  for (const q of [
    "Que pensez-vous du cinéma ?",
    "Que pensez-vous de l'IA ?",
    "Pour qui voter en 2027 ?",
    "Que pensez-vous de Macron ?",
    "Que s'est-il passé en 1885 ?",
  ])
    assert.equal(poser(q).statut, "anachronisme", q);
  for (const q of ["Quelle est votre recette de soupe ?", "Bonjour", "???", "ma vie"])
    assert.equal(poser(q).statut, "silence", q);
});

test("un texte hors accord n'est jamais cité", () => {
  const r = poser("Que pensez-vous de la peine de mort ?", ["contemplations"]);
  assert.equal(r.statut, "non-autorise");
  assert.equal(r.passage, undefined);
});

test("le verrou temporel masque les textes postérieurs", () => {
  const r = poser("Voulez-vous les États-Unis d'Europe ?", ["lausanne"], 1862);
  assert.equal(r.statut, "hors-date");
  assert.equal(r.passage, undefined);
});

test("les trois postes et la répartition tombent juste au centime", () => {
  const lignes = calculerPrix(3, { usage: "culturel", dureeMois: 6 }, 100);
  assert.deepEqual(lignes.map((l) => l.centimes), [16200, 200, 18000]);
  assert.equal(total(lignes), 34400);
  const journal = [
    { statut: "source" as const, ressourceId: "a" },
    { statut: "source" as const, ressourceId: "a" },
    { statut: "silence" as const },
    { statut: "source" as const, ressourceId: "b" },
  ];
  const parts = repartirContenus(1000, ["a", "b", "c"], journal);
  assert.deepEqual(parts.map((p) => p.centimes), [667, 333, 0]);
  const egales = repartirContenus(1000, ["a", "b", "c"], []);
  assert.equal(egales.reduce((s, p) => s + p.centimes, 0), 1000);
});

test("toute modification d'un accord est détectée", async () => {
  const accord = await creerAccord(
    catalogue.slice(0, 2),
    { organisme: "Lycée test", projet: "Essai", usage: "pedagogique", canal: "Classe", dureeMois: 1, questionsEstimees: 50 },
    new Date("2027-01-04T10:00:00Z"),
  );
  assert.equal(accord.numero, "DEMO-20270104-100000");
  const relu = JSON.parse(JSON.stringify(accord));
  assert.equal(await accordIntact(relu), true);
  relu.declaration.dureeMois = 12;
  assert.equal(await accordIntact(relu), false);
});

const vie: Ressource[] = [
  ...catalogue,
  ...JSON.parse(readFileSync(new URL("../lib/textes-hugo.json", import.meta.url), "utf8")),
];
const dire = (q: string, precedents: Tour[] = [], annee = 1885) =>
  converser(q, { catalogue: vie, annee, precedents });

test("chaque texte a son fil, et chaque question proposée reçoit une vraie réponse", () => {
  for (const r of vie) assert.ok(FILS[r.id], r.id);
  const propositions = new Set([...DEPART, ...Object.values(FILS).flatMap((f) => f.suites)]);
  for (const p of [...propositions]) for (const s of dire(p).suites) propositions.add(s);
  for (const p of propositions) assert.notEqual(dire(p).sorte, "avatar", p);
});

test("les questions d'élèves trouvent leur réponse", () => {
  const attendus: [string, string][] = [
    ["C'est qui Gavroche ?", "gavroche"],
    ["parle moi de cosette stp", "cosette"],
    ["Pourquoi vous avez écrit les miserable", "miserables"],
    ["Es-tu contre la guilotine ?", "geneve"],
    ["L'école doit-elle être gratuite ?", "enseignement"],
    ["Pourquoi les enfants travaillaient-ils ?", "melancholia"],
    ["Et les droits des femmes ?", "sand"],
    ["Que faire des criminels ?", "dernier-jour"],
    ["Qui est Quasimodo ?", "notre-dame"],
    ["Que s'est-il passé lors du coup d'État ?", "nuit-du-4"],
    ["Un canon au musée ?", "paix-1849"],
    ["Qui était Léopoldine ?", "demain"],
    ["Récitez-moi un poème", "demain"],
  ];
  for (const [q, id] of attendus) assert.equal(dire(q).ressource?.id, id, q);
  for (const [q, mot] of [
    ["Quand es-tu né ?", "Besançon"],
    ["Comment êtes-vous mort ?", "1885"],
    ["Aviez-vous des enfants ?", "Adèle"],
    ["Racontez-moi votre exil", "Guernesey"],
    ["Es-tu une IA ?", "Timewalk"],
    ["Bonjour Victor", "Bonjour"],
    ["j'ai envie de mourir", "3114"],
    ["je me fais harceler", "3018"],
    ["Que penses-tu de TikTok ?", "inventerai"],
    ["Quelle est votre recette de soupe ?", "ne trouve rien"],
  ])
    assert.ok(dire(q).texte.includes(mot), `${q} : ${dire(q).texte}`);
});

test("la conversation garde le fil et respecte l'année", () => {
  const un = dire("Pourquoi avoir écrit Les Misérables ?");
  assert.equal(dire("Pourquoi ?", [un]).texte, FILS.miserables.contexte);
  assert.equal(dire("oui", [un]).ressource?.id, "cosette");
  const deux = dire("Que dites-vous de la misère ?", [dire("Que dites-vous de la misère ?")]);
  assert.notEqual(deux.passage?.id, dire("Que dites-vous de la misère ?").passage?.id);
  assert.equal(dire("Parlez-moi de Gavroche", [], 1849).allerEn, 1862);
  assert.equal(dire("Que dites-vous de la misère ?", [], 1849).ressource?.id, "misere-1849");
});

test("la conversation libre est relue avant affichage", () => {
  const lire = (b: unknown, annee = 1885) => controler(b, "q", annee, vie);
  const bon = { texte: "J’ai écrit pour les pauvres.", passage: "misere-1849-1", suites: ["Qui est Cosette ?"] };
  assert.equal(lire(bon)?.ressource?.id, "misere-1849");
  assert.equal(lire(bon, 1832)?.passage, undefined);
  assert.equal(lire({ ...bon, passage: "invente" })?.passage, undefined);
  assert.equal(lire({ ...bon, texte: "J’ai dit : « la liberté est un soleil qui ne dort jamais »." }), null);
  assert.ok(lire({ ...bon, texte: "J’ai publié « Le Dernier Jour d’un condamné »." }));
  assert.equal(lire({ passage: "aucun" }), null);
  assert.equal(lire(null), null);
  assert.equal(masquer("ecris a jean@exemple.fr ou 06 12 34 56 78"), "ecris a [adresse retirée] ou [numéro retiré]");
  assert.equal(masquer("En 1849 puis 1862"), "En 1849 puis 1862");
  assert.equal(dire("j'ai envie de mourir").fixe, true);
  assert.equal(dire("Quand es-tu né ?").fixe, undefined);
});

const repliques: Repliques = JSON.parse(readFileSync(new URL("../public/media/repliques-hugo.json", import.meta.url), "utf8"));
const uni = (t: string) => t.replace(/\s+/g, " ").trim();

test("les répliques sont à jour et fidèles au corpus", () => {
  assert.equal(repliques.entries.length, vie.flatMap((r) => r.passages).length, "relancer npm run repliques");
  for (const r of vie)
    for (const p of r.passages) {
      const e = repliques.entries.find((x) => x.passage_id === p.id)!;
      assert.equal(uni(e.chunks.map((c) => c.display_text).join(" ")), uni(p.texte), p.id);
      assert.equal(e.legal_traceability.text_sha256, createHash("sha256").update(p.texte).digest("hex"), p.id);
      assert.equal(e.context_bridge.display_text, FILS[r.id].intro, p.id);
      const ere = repliques.eras.find((x) => x.id === e.era_id)!;
      assert.ok(e.year >= ere.year_range[0] && e.year <= ere.year_range[1], p.id);
      for (const c of e.chunks) assert.ok(uni(c.display_text).split(" ").length <= 42, `${p.id} : segment trop long`);
    }
  for (const [id, f] of Object.entries(FILS)) {
    const l = repliques.avatar_lines.find((x) => x.id === `contexte_${id}`)!;
    assert.equal(l.chunks.map((c) => c.display_text).join(" "), uni(f.contexte), id);
  }
});

test("le texte à dire est propre et suit les sous-titres", () => {
  const segments = [...repliques.entries.flatMap((e) => [e.context_bridge, ...e.chunks]), ...repliques.avatar_lines.flatMap((l) => l.chunks)];
  for (const s of segments) {
    const lignes = souffler(s.spoken_text);
    assert.equal(lignes.length, s.media.mode === "prerendered_lipsync" ? lignes.length : s.media.subtitles.length, s.display_text);
    for (const l of lignes) assert.doesNotMatch(l.texte, /[0-9<>«»—–[\]]/, l.texte);
    for (const [i, t] of s.media.subtitles.entries()) assert.ok(t.end > t.start && t.start >= (s.media.subtitles[i - 1]?.end ?? 0));
    if (s.media.mode === "tts_over_idle") assert.equal(s.media.video_url, null);
    for (const u of [s.media.video_url, s.media.audio_url]) if (u) assert.ok(existsSync(new URL(`../public${u}`, import.meta.url)), u);
  }
  assert.ok(!segments.some((s) => /3114|3018/.test(s.display_text)));
  for (const [n, t] of [[71, "soixante et onze"], [80, "quatre-vingts"], [81, "quatre-vingt-un"], [1802, "mille huit cent deux"], [1885, "mille huit cent quatre-vingt-cinq"], [1900, "mille neuf cents"]] as const)
    assert.equal(enLettres(n), t);
});
