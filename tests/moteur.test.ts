import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { repondre } from "../lib/agent.ts";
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
