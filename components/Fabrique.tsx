"use client";

import { useEffect, useRef, useState } from "react";
import { useDefilement } from "./defilement";

/* Un même visage en quatre états : l'archive, l'image animée, le volume, la pièce virtuelle.
   Le volume est calculé ici, à partir de /films/hugo-ecoute.jpg, image de départ de la boucle : les points
   tombent donc exactement sur la vidéo quand elle s'efface. */
const ETATS = [
  ["Archive", "Une photographie de Victor Hugo, dans ses dernières années."],
  ["2D", "Le personnage prend vie : il écoute, respire et cligne des yeux."],
  ["3D", "Le portrait passe en volume. Bougez la souris ou le doigt."],
  ["Immersion", "Le personnage entre dans une pièce virtuelle où le public peut circuler."],
] as const;
const LARGE = 1280, HAUT = 672;

const SOMMETS = `
attribute vec3 pos;
attribute vec4 teinte;
attribute vec2 sorte;
uniform vec2 ecran;
uniform float relief, piece, tour, incline, temps, pas;
varying vec4 v;
varying float rond;
void main(){
  float genre = sorte.x, a = sorte.y;
  vec3 p = pos;
  float buste = step(genre, 1.5);
  /* Les points se soulèvent en désordre avant de se poser sur le volume. */
  float vol = buste * sin(3.14159 * relief) * (1.0 - piece);
  p.z *= mix(1.0, relief, buste);
  p += vol * vec3(sin(a * 40.0) * 60.0, cos(a * 57.0) * 60.0, (a - 0.3) * 420.0);
  if (genre > 2.5) p.y = mod(p.y + temps * (8.0 + 14.0 * a) + 420.0, 780.0) - 420.0;
  p.xy *= mix(1.0, mix(1.0, 0.92, relief) * mix(1.0, 0.87, piece), buste);
  p.y -= buste * (relief * 26.0 + piece * 42.0);
  float c = cos(tour), s = sin(tour);
  p = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s);
  c = cos(incline); s = sin(incline);
  p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  float w = 1500.0 - p.z;
  float k = 1500.0 / max(w, 1.0);
  float ligne = step(0.5, genre) * step(genre, 1.5);
  float balai = exp(-pow((pos.y - (mod(temps * 210.0, 1100.0) - 550.0)) / 46.0, 2.0));
  float vu = genre < 0.5 ? smoothstep(0.0, 0.35, relief) : genre < 1.5 ? relief * (0.16 + balai * 0.8) * (1.0 - 0.45 * piece) : piece;
  float bas = mix(1.0, smoothstep(-330.0, -215.0, pos.y), piece * buste);
  v = vec4(teinte.rgb + ligne * balai * 0.2 + (1.0 - step(0.5, genre)) * balai * relief * 0.12, teinte.a * vu * bas * step(80.0, w) * smoothstep(3400.0, 1500.0, w));
  rond = step(0.5, abs(genre - 1.5));
  gl_PointSize = pas * k * (genre > 2.5 ? 0.55 + 0.9 * a : 1.18);
  gl_Position = vec4(p.xy * 2.0 / ecran * w * k, 0.0, w);
}`;
const FOND = `
precision mediump float;
varying vec4 v;
uniform float points;
void main(){
  float d = points > 0.5 ? smoothstep(0.5, 0.3, length(gl_PointCoord - 0.5)) : 1.0;
  gl_FragColor = vec4(v.rgb, 1.0) * v.a * d;
}`;

/** Profondeur du buste au point (x, y) de l'image : un ovale pour la tête, un pour les épaules. Zéro hors du sujet. */
function volume(x: number, y: number) {
  const tx = (x - 641) / 137, ty = (y - 200) / 198;
  const tete = 1 - tx * tx - ty * ty;
  const nez = Math.exp(-(((x - 607) / 17) ** 2) - ((y - 226) / 34) ** 2) * 26;
  const zt = tete > 0 ? Math.sqrt(tete) * 135 + nez : 0;
  const demi = y < 318 ? 0 : 329 * Math.sqrt(Math.min(1, (y - 318) / 330));
  const e = demi ? 1 - ((x - 688) / demi) ** 2 : 0;
  const zc = e > 0 ? Math.sqrt(e) * (60 + Math.min(70, (y - 318) * 0.35)) : 0;
  return { z: Math.max(zt, zc), tete: zt > zc, bord: 1 - Math.sqrt(Math.max(0, zt > zc ? tete : e)) };
}

function construire(image: HTMLImageElement) {
  const c = document.createElement("canvas");
  c.width = LARGE;
  c.height = HAUT;
  const x2 = c.getContext("2d", { willReadFrequently: true })!;
  x2.drawImage(image, 0, 0, LARGE, HAUT);
  const px = x2.getImageData(0, 0, LARGE, HAUT).data;
  const S: number[] = [];
  const laiton = [0.784, 0.663, 0.416], ardoise = [0.478, 0.608, 0.722];
  const mettre = (x: number, y: number, z: number, t: number[], a: number, genre: number, h = Math.random()) => S.push(x, y, z, t[0], t[1], t[2], a, genre, h);

  const pas = 3.4;
  for (let y = 12; y < HAUT; y += pas) for (let x = 340; x < 1040; x += pas) {
    const { z, bord, tete } = volume(x, y);
    if (!z) continue;
    const n = (Math.round(y) * LARGE + Math.round(x)) * 4;
    const t = [px[n] / 255, px[n + 1] / 255, px[n + 2] / 255];
    const l = t[0] * 0.3 + t[1] * 0.59 + t[2] * 0.11;
    /* Autour de la tête, le fond noir de l'image ne fait pas partie du volume : cheveux et oreille gardent leur contour. */
    if (tete && l < 0.13 && bord > 0.35) continue;
    const r = bord ** 3 * 0.5, sombre = Math.max(0, 0.2 - l) * 0.55;
    mettre(x - LARGE / 2, HAUT / 2 - y, z + (l - 0.35) * 16, t.map((v, i) => v * 1.12 + laiton[i] * r + ardoise[i] * sombre), 1, 0);
  }
  const nPoints = S.length / 9;

  /* Le maillage, plus lâche que les points. */
  const m = 17;
  const noeud = (x: number, y: number) => { const { z } = volume(x, y); return z ? [x - LARGE / 2, HAUT / 2 - y, z + 3] : null; };
  for (let y = 14; y < HAUT; y += m) for (let x = 340; x < 1040; x += m) {
    const a = noeud(x, y);
    if (!a) continue;
    for (const b of [noeud(x + m, y), noeud(x, y + m)]) if (b) {
      mettre(a[0], a[1], a[2], laiton, 1, 1);
      mettre(b[0], b[1], b[2], laiton, 1, 1);
    }
  }
  const nMaille = S.length / 9;

  /* La pièce : sol, murs du fond et des côtés, puis des cercles de lumière au pied du personnage. */
  const L = 1000, B = -335, H = 520, F = -1000, D = 1000;
  const trait = (a: number[], b: number[], t: number[], o: number) => {
    /* Découpé, pour que la lumière baisse avec la distance et que rien ne passe derrière l'œil. */
    for (let i = 0; i < 10; i++) for (const k of [i / 10, (i + 1) / 10]) mettre(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, t, o, 2);
  };
  for (let i = -L; i <= L; i += 125) {
    trait([i, B, F], [i, B, D], ardoise, 0.95);
    trait([-L, B, i], [L, B, i], ardoise, 0.95);
    trait([i, B, F], [i, H, F], ardoise, 0.5);
  }
  for (let y = B; y <= H; y += 122) {
    trait([-L, y, F], [L, y, F], ardoise, 0.5);
    trait([-L, y, F], [-L, y, D], ardoise, 0.5);
    trait([L, y, F], [L, y, D], ardoise, 0.5);
  }
  for (const [r, o] of [[330, 1], [352, 0.5], [470, 0.35]]) for (let i = 0; i < 96; i++) for (const j of [i, i + 1]) {
    const g = (j / 96) * Math.PI * 2;
    mettre(Math.cos(g) * r + 30, B, Math.sin(g) * r, laiton, o, 2);
  }
  const nPiece = S.length / 9;
  for (let i = 0; i < 700; i++) mettre((Math.random() - 0.5) * 2000, (Math.random() - 0.5) * 800, (Math.random() - 0.4) * 1600, i % 3 ? laiton : [0.96, 0.95, 0.93], 0.75, 3);
  return { S: new Float32Array(S), nPoints, nMaille, nPiece, total: S.length / 9 };
}

export default function Fabrique() {
  const { i, marche, aller, basculer } = useDefilement(4, 5200, 1);
  const boite = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const etat = useRef(i);
  const relance = useRef(() => {});
  const [relief, setRelief] = useState(false);
  etat.current = i;

  useEffect(() => {
    relance.current();
    const v = video.current;
    if (!v) return;
    if (i === 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
    else {
      const t = setTimeout(() => v.pause(), 900);
      return () => clearTimeout(t);
    }
  }, [i]);

  useEffect(() => {
    const c = toile.current, zone = boite.current;
    const gl = c?.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!c || !zone || !gl) return;
    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prog = gl.createProgram()!;
    for (const [type, code] of [[gl.VERTEX_SHADER, SOMMETS], [gl.FRAGMENT_SHADER, FOND]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code.trim());
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const U = Object.fromEntries(["ecran", "relief", "piece", "tour", "incline", "temps", "pas", "points"].map((n) => [n, gl.getUniformLocation(prog, n)]));
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let scene: ReturnType<typeof construire> | null = null;
    let boucle = 0, avant = 0, visible = true, fini = false;
    let relief = 0, piece = 0, tour = 0, incline = 0, vx = 0, vy = 0;

    const dessiner = (t: number) => {
      boucle = 0;
      if (!scene || fini) return;
      const dt = Math.min(0.05, (t - (avant || t)) / 1000);
      avant = t;
      const e = etat.current;
      const vers = (v: number, but: number, duree: number) => calme ? but : but > v ? Math.min(but, v + dt / duree) : Math.max(but, v - dt / duree);
      relief = vers(relief, e >= 2 ? 1 : 0, 1.5);
      piece = vers(piece, e === 3 ? 1 : 0, 1.6);
      const doux = (v: number) => v * v * (3 - 2 * v);
      const s = calme ? 0 : t / 1000;
      const r = doux(relief), p = doux(piece);
      const suite = calme ? 1 : Math.min(1, dt * 5);
      tour += ((vx * 0.28 + Math.sin(s * 0.7) * 0.14) * r - tour) * suite;
      incline += ((vy * 0.12 + p * 0.1) * r - incline) * suite;
      if (relief > 0 || calme) {
        const d = c.height / HAUT;
        gl.uniform2f(U.ecran, c.width / d, HAUT);
        gl.uniform1f(U.relief, r);
        gl.uniform1f(U.piece, p);
        gl.uniform1f(U.tour, tour);
        gl.uniform1f(U.incline, incline);
        gl.uniform1f(U.temps, s);
        gl.uniform1f(U.pas, 3.4 * d);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        if (p > 0) { gl.uniform1f(U.points, 0); gl.drawArrays(gl.LINES, scene.nMaille, scene.nPiece - scene.nMaille); }
        gl.uniform1f(U.points, 1);
        gl.drawArrays(gl.POINTS, 0, scene.nPoints);
        gl.uniform1f(U.points, 0);
        gl.drawArrays(gl.LINES, scene.nPoints, scene.nMaille - scene.nPoints);
        if (p > 0) { gl.uniform1f(U.points, 1); gl.drawArrays(gl.POINTS, scene.nPiece, scene.total - scene.nPiece); }
      }
      if (!calme && visible && (e >= 2 || relief > 0)) demander();
      else avant = 0;
    };
    const demander = () => { boucle ||= requestAnimationFrame(dessiner); };
    relance.current = demander;

    const taille = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      c.width = Math.round(c.clientWidth * d);
      c.height = Math.round(c.clientHeight * d);
      gl.viewport(0, 0, c.width, c.height);
      demander();
    };
    const image = new Image();
    image.onload = () => {
      if (fini) return;
      scene = construire(image);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, scene.S, gl.STATIC_DRAW);
      for (const [nom, n, debut] of [["pos", 3, 0], ["teinte", 4, 12], ["sorte", 2, 28]] as const) {
        const a = gl.getAttribLocation(prog, nom);
        gl.enableVertexAttribArray(a);
        gl.vertexAttribPointer(a, n, gl.FLOAT, false, 36, debut);
      }
      setRelief(true);
      taille();
    };
    image.src = "/films/hugo-ecoute.jpg";

    const mesure = new ResizeObserver(taille);
    mesure.observe(c);
    const vue = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) demander(); });
    vue.observe(c);
    const bouger = (e: PointerEvent) => {
      const r = zone.getBoundingClientRect();
      vx = ((e.clientX - r.left) / r.width) * 2 - 1;
      vy = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (calme) demander();
    };
    const lacher = () => { vx = vy = 0; };
    zone.addEventListener("pointermove", bouger, { passive: true });
    zone.addEventListener("pointerleave", lacher);
    return () => {
      fini = true;
      cancelAnimationFrame(boucle);
      mesure.disconnect();
      vue.disconnect();
      zone.removeEventListener("pointermove", bouger);
      zone.removeEventListener("pointerleave", lacher);
      relance.current = () => {};
    };
  }, []);

  /* Sans WebGL, les deux derniers états restent sur l'image animée. */
  const montre = i >= 2 && !relief ? 1 : i;
  return (
    <div className="fabrique">
      <div ref={boite} className="plateau" data-etat={montre} aria-hidden="true">
        <img className="tirage" src="/portraits/hugo-grand.jpg" alt="" width={1190} height={1488} />
        <video ref={video} src="/films/hugo-ecoute.mp4" poster="/films/hugo-ecoute.jpg" muted loop playsInline preload="metadata" />
        <canvas ref={toile} />
      </div>
      <div className="etats">
        <p>{ETATS[i][1]}</p>
        <div className="crans4" role="group" aria-label="Étapes de fabrication d’un avatar">
          {ETATS.map(([nom], n) => (
            <button key={nom} type="button" aria-pressed={n === i} onClick={() => aller(n)}>
              {n === i && marche && <span className="jauge" key={i} style={{ animationDuration: "5.2s" }} />}
              {nom}
            </button>
          ))}
          <button type="button" className="pause" onClick={basculer} aria-label={marche ? "Arrêter le défilement" : "Reprendre le défilement"}>
            <svg viewBox="0 0 18 18" width="16" fill="currentColor" aria-hidden="true">
              {marche ? <path d="M4 3h3v12H4zM11 3h3v12h-3z" /> : <path d="M5 2l10 7-10 7z" />}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
