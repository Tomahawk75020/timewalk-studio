"use client";

import { useEffect, useRef } from "react";

/* Les portraits en points de lumière. Toutes les figures tiennent dans une seule image,
   public/portraits/points.webp : 5 colonnes sur 5 rangs, dans l'ordre de la collection. */
const RANGS = 210;

const SOMMETS = `
attribute vec2 uv;
uniform sampler2D atlas;
uniform vec2 de, vers, ecran, centre, souris;
uniform float k, temps, haut, pas, presence;
varying vec3 teinte;
varying float force;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lu(vec2 c){ return texture2D(atlas, (c + uv) / 5.0).r; }
void main(){
  float a = h(uv), b = h(uv + 7.3), c = h(uv + 3.1);
  float t = smoothstep(0.0, 1.0, clamp((k - uv.x * 0.28 - a * 0.22) / 0.5, 0.0, 1.0));
  float vol = sin(3.14159 * t);
  float l = mix(lu(de), lu(vers), t);
  /* Un peu de poussière reste en suspension autour du portrait. */
  float grain = step(0.988, b) * step(l, 0.04);
  vec2 p = vec2((uv.x - 0.5) * 0.8, 0.5 - uv.y);
  p += grain * (vec2(c - 0.5, a - 0.5) * 1.3 + 0.03 * vec2(sin(temps * 0.3 + a * 40.0), cos(temps * 0.24 + c * 40.0)));
  /* Entre deux époques, les points filent le long de la pente du monogramme. */
  p += vol * (vec2(0.27, -0.96) * (b - 0.5) * 0.95 + 0.09 * vec2(sin(a * 30.0 + t * 5.0), cos(c * 30.0 + t * 5.0)));
  /* Les zones claires avancent : le visage prend du relief quand la souris bouge. */
  p += souris * (l - 0.35) * 0.05;
  p.y += 0.0035 * sin(temps * 0.9 + uv.x * 7.0 + uv.y * 4.0);
  float lum = max(l, grain * 0.34);
  force = smoothstep(0.03, 0.12, lum) * presence * (1.0 - 0.35 * vol);
  gl_PointSize = pas * (0.3 + 0.95 * pow(lum, 0.7)) * (1.0 - 0.3 * vol) * step(0.03, lum);
  vec3 laiton = vec3(0.784, 0.663, 0.416), papier = vec3(0.961, 0.953, 0.933);
  teinte = mix(laiton * (0.55 + 0.9 * lum), papier, smoothstep(0.3, 0.72, l) * (1.0 - 0.8 * vol));
  vec2 px = centre + p * haut;
  gl_Position = vec4(px / ecran * 2.0 - 1.0, 0.0, 1.0);
}`;
const FOND = `
precision mediump float;
varying vec3 teinte;
varying float force;
void main(){
  float d = length(gl_PointCoord - 0.5);
  gl_FragColor = vec4(teinte, 1.0) * smoothstep(0.5, 0.36, d) * force;
}`;

type Props = { i: number; pret: () => void };

export default function Points({ i, pret }: Props) {
  const toile = useRef<HTMLCanvasElement>(null);
  const cible = useRef(i);
  const relance = useRef(() => {});
  cible.current = i;

  useEffect(() => relance.current(), [i]);

  useEffect(() => {
    const c = toile.current;
    const gl = c?.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!c || !gl || !gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS)) return;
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
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    const uv = gl.getAttribLocation(prog, "uv");
    gl.enableVertexAttribArray(uv);
    gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = Object.fromEntries(["de", "vers", "ecran", "centre", "souris", "k", "temps", "haut", "pas", "presence"].map((n) => [n, u(n)]));
    const cellule = (n: number) => [n % 5, Math.floor(n / 5)] as const;

    let de = cible.current, vers = cible.current, depart = 0, naissance = 0;
    let boucle = 0, total = 0, visible = true, charge = false, fini = false;
    const souris = [0, 0], doux = [0, 0];

    const taille = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      c.width = Math.round(c.clientWidth * d);
      c.height = Math.round(c.clientHeight * d);
      gl.viewport(0, 0, c.width, c.height);
      const large = c.clientWidth >= 1000;
      const voulu = large ? Math.min(c.height * 1.02, c.width * 0.62) : Math.min(c.height, c.width * 1.2);
      /* Un pas entier en pixels évite le moiré, surtout sur téléphone. */
      const pas = Math.max(4, Math.round(voulu / RANGS));
      const ny = Math.floor(voulu / pas), nx = Math.floor(ny * 0.8), haut = ny * pas;
      if (nx * ny !== total) {
        total = nx * ny;
        const grille = new Float32Array(total * 2);
        for (let n = 0; n < total; n++) {
          grille[n * 2] = ((n % nx) + 0.5) / nx;
          grille[n * 2 + 1] = (Math.floor(n / nx) + 0.5) / ny;
        }
        gl.bufferData(gl.ARRAY_BUFFER, grille, gl.STATIC_DRAW);
      }
      gl.uniform2f(U.ecran, c.width, c.height);
      gl.uniform2f(U.centre, c.width * (large ? 0.73 : 0.5), large ? c.height - haut * 0.5 : c.height * 0.5);
      gl.uniform1f(U.haut, haut);
      gl.uniform1f(U.pas, pas);
    };
    const dessiner = (t: number) => {
      boucle = 0;
      if (!charge || fini) return;
      naissance ||= t;
      let k = calme ? 1 : (t - depart) / 1700;
      if (k >= 1) {
        de = vers;
        if (cible.current !== vers) {
          vers = cible.current;
          depart = t;
          k = calme ? 1 : 0;
          if (calme) de = vers;
        } else k = 1;
      }
      doux[0] += (souris[0] - doux[0]) * 0.06;
      doux[1] += (souris[1] - doux[1]) * 0.06;
      gl.uniform2f(U.de, ...cellule(de));
      gl.uniform2f(U.vers, ...cellule(vers));
      gl.uniform2f(U.souris, doux[0], doux[1]);
      gl.uniform1f(U.k, k);
      gl.uniform1f(U.temps, calme ? 0 : t / 1000);
      gl.uniform1f(U.presence, calme ? 1 : Math.min(1, (t - naissance) / 900));
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, total);
      if (!calme && visible) demander();
    };
    const demander = () => { boucle ||= requestAnimationFrame(dessiner); };
    relance.current = demander;

    const image = new Image();
    image.onload = () => {
      if (fini) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, image);
      for (const [p, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, p, v);
      charge = true;
      taille();
      pret();
      demander();
    };
    image.src = "/portraits/points.webp";

    const mesure = new ResizeObserver(() => { taille(); demander(); });
    mesure.observe(c);
    const vue = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) demander(); });
    vue.observe(c);
    const bouger = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      souris[0] = ((e.clientX - r.left) / r.width) * 2 - 1;
      souris[1] = 1 - ((e.clientY - r.top) / r.height) * 2;
    };
    if (!calme) addEventListener("pointermove", bouger, { passive: true });
    return () => {
      fini = true;
      cancelAnimationFrame(boucle);
      mesure.disconnect();
      vue.disconnect();
      removeEventListener("pointermove", bouger);
      relance.current = () => {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={toile} className="points" aria-hidden="true" />;
}
