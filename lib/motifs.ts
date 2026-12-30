/* Dessins des articles d'Actu Tech, dans un cadre de 800 sur 500.
   Un article sans dessin à son nom reçoit celui de sa rubrique, puis l'onde par défaut. */
const L = "#c8a96a";
const P = "#f5f3ee";
const A = "#7a9bb8";
const N = "#0e0f12";
const G = "#1a1c22";

const r = (n: number) => Math.round(n * 10) / 10;
const suite = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join("");
const trait = (x1: number, y1: number, x2: number, y2: number, c = P, e = 2) =>
  `<path d="M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}" stroke="${c}" stroke-width="${e}"/>`;
const rond = (x: number, y: number, k: number, plein = "none", bord = "none", e = 2) =>
  `<circle cx="${r(x)}" cy="${r(y)}" r="${r(k)}" fill="${plein}" stroke="${bord}" stroke-width="${e}"/>`;
const boite = (x: number, y: number, w: number, h: number, plein = "none", bord = "none", e = 2) =>
  `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="${plein}" stroke="${bord}" stroke-width="${e}"/>`;
const amplitude = (i: number) => 18 + 92 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23 + 0.6));

/* Un visage de profil, tourné vers la droite. */
const PROFIL = "M330 420C330 372 300 356 288 312C262 220 318 108 424 108C506 108 548 158 550 222L584 288L554 302L556 330L546 342L550 356L536 370C534 398 506 400 482 394L478 420";

const DESSINS: Record<string, () => string> = {
  onde: () => suite(46, (i) => trait(62 + i * 15, 250 - amplitude(i), 62 + i * 15, 250 + amplitude(i), i % 9 === 4 ? L : P, 4)),

  "raffaella-carra-concert-hologramme": () =>
    `<path d="M400 40L190 400H610Z" fill="${A}" opacity=".16"/>` +
    suite(24, (i) => { const y = 118 + i * 11; const l = 46 * Math.sin((Math.PI * (i + 1.4)) / 13) ** 2 + 16 + i * 1.6; return trait(400 - l, y, 400 + l, y, i % 6 === 2 ? L : P, 3); }) +
    `<ellipse cx="400" cy="400" rx="210" ry="30" fill="none" stroke="${L}" stroke-width="2"/><ellipse cx="400" cy="400" rx="140" ry="18" fill="none" stroke="${A}" stroke-width="2"/>` +
    suite(19, (i) => rond(80 + i * 36, 480 + (i % 2) * 10, 16, G, P, 1.5)),

  "meta-hologram-visage-voix": () =>
    `<path d="${PROFIL}" fill="none" stroke="${P}" stroke-width="3"/>` +
    suite(17, (i) => { const x = 40 + i * 14; const h = amplitude(i + 3) * 0.7; return trait(x, 250 - h, x, 250 + h, L, 4); }) +
    suite(5, (i) => `<path d="M${612 + i * 26} ${318 - i * 16}Q${632 + i * 32} 342 ${612 + i * 26} ${366 + i * 16}" fill="none" stroke="${A}" stroke-width="2.5"/>`),

  "musiciens-ia-nouvel-usage": () =>
    rond(400, 250, 200, G, P) + suite(9, (i) => rond(400, 250, 84 + i * 12, "none", i === 5 ? L : "#f5f3ee55", 1.5)) +
    `<path d="M400 250L400 50A200 200 0 0 1 573.2 150Z" fill="${N}" stroke="${L}" stroke-width="3" transform="translate(26 -18)"/>` +
    rond(400, 250, 56, N, L, 3) + rond(400, 250, 8, P),

  "prouver-entrainement-ia": () =>
    suite(20 * 11, (i) => { const x = 58 + (i % 20) * 36; const y = 70 + Math.floor(i / 20) * 36; const d = Math.hypot(x - 510, y - 230); return rond(x, y, d < 104 ? 8 : 4, d < 104 ? (i % 7 === 3 ? L : P) : "#f5f3ee4d"); }) +
    rond(510, 230, 116, "none", L, 5) + trait(594, 314, 690, 410, L, 12),

  "aides-creation-ia-2027": () =>
    [0, 1].map((k) => { const x = 196 + k * 190; const y = 80 + k * 44; return boite(x, y, 230, 316, k ? N : G, k ? L : P, 3) + suite(7, (i) => trait(x + 30, y + 98 + i * 27, x + (i % 3 === 2 ? 130 : 200), y + 98 + i * 27, "#f5f3ee80", 3)) + boite(x + 30, y + 34, 32, 32, "none", k ? L : P, 3) + `<path d="M${x + 36} ${y + 50}l8 9 14-19" fill="none" stroke="${k ? L : P}" stroke-width="4"/>`; }).join(""),

  "signaler-un-avatar-ia": () =>
    `<path d="${PROFIL}" fill="none" stroke="${P}" stroke-width="3" transform="translate(-60 0)"/>` +
    `<path d="M200 74h-46v46M560 74h46v46M200 436h-46v-46M560 436h46v-46" fill="none" stroke="${A}" stroke-width="3"/>` +
    boite(506, 164, 200, 92, N, L, 3) + `<text x="606" y="230" fill="${L}" font-size="58" text-anchor="middle" font-family="var(--titre), S, serif">IA</text>`,

  "danemark-loi-visage-voix": () => {
    const places: [number, number, number][] = [];
    [9, 12, 15, 18, 20, 17, 19].forEach((n, k) => { for (let i = 0; i < n; i++) places.push([Math.PI * (1 - i / (n - 1)), 130 + k * 32, 0]); });
    return places.slice(0, 110).sort((a, b) => b[0] - a[0]).map(([t, k], i) => rond(400 + k * Math.cos(t), 440 - k * Math.sin(t), 11, i < 97 ? P : "none", i < 97 ? "none" : L, 3)).join("");
  },

  "getty-stability-appel": () =>
    boite(110, 100, 250, 300, G, P, 3) + `<path d="M110 340L200 226L262 304L300 262L360 330" fill="none" stroke="${P}" stroke-width="3"/>` + rond(292, 164, 24, "none", L, 3) +
    suite(70, (i) => rond(384 + ((i * 53) % 118), 112 + ((i * 97) % 280), 2 + (i % 3), i % 5 ? "#f5f3ee80" : L)) +
    `<rect x="520" y="100" width="180" height="300" fill="none" stroke="${A}" stroke-width="3" stroke-dasharray="10 10"/>`,

  "doublage-clause-ia-electronic-arts": () =>
    `<rect x="190" y="70" width="110" height="200" rx="55" fill="${G}" stroke="${P}" stroke-width="3"/>` + suite(5, (i) => trait(208, 120 + i * 26, 282, 120 + i * 26, "#f5f3ee66")) +
    `<path d="M156 216a89 89 0 0 0 178 0M245 305v90M185 395h120" fill="none" stroke="${P}" stroke-width="3"/>` +
    boite(430, 80, 240, 320, N, P, 3) + suite(8, (i) => trait(460, 124 + i * 32, i === 7 ? 560 : 640, 124 + i * 32, i === 3 ? L : "#f5f3ee66", i === 3 ? 8 : 3)) + trait(444, 246, 656, 194, L, 4),

  "societes-auteurs-negocier-ensemble-ia": () =>
    suite(20, (i) => { const h = i === 19 ? 340 : 14 + (i % 4) * 5; return boite(70 + i * 33, 420 - h, 22, h, i === 19 ? L : P); }) + trait(60, 420, 740, 420, A, 2),

  "sam-kinison-avatar-succession": () =>
    `<path d="M400 60L250 430H550Z" fill="${L}" opacity=".12"/><ellipse cx="400" cy="430" rx="150" ry="22" fill="none" stroke="${L}" stroke-width="2"/>` +
    trait(400, 176, 400, 424, P, 5) + `<path d="M340 430h120" stroke="${P}" stroke-width="6"/><rect x="380" y="98" width="40" height="78" rx="20" fill="${G}" stroke="${P}" stroke-width="4"/>` +
    trait(60, 470, 740, 470, "#f5f3ee4d") + suite(18, (i) => trait(60 + i * 40, 462, 60 + i * 40, 478, i === 4 ? L : "#f5f3ee80", 2)),

  "musee-munich-avatar-sam": () =>
    boite(70, 90, 210, 290, G, L, 4) + boite(94, 114, 162, 242, "none", "#f5f3ee66") + rond(175, 210, 38, "none", P, 3) + `<path d="M112 356c0-62 32-86 63-86s63 24 63 86" fill="none" stroke="${P}" stroke-width="3"/>` +
    `<path d="M360 110h330v110H440l-40 40v-40h-40Z" fill="${N}" stroke="${P}" stroke-width="3"/><path d="M720 290H430v110h230l40 40v-40h20Z" fill="${N}" stroke="${A}" stroke-width="3"/>` +
    [["Hallo", 525, 184, P], ["Hello", 575, 364, A]].map(([t, x, y, c]) => `<text x="${x}" y="${y}" fill="${c}" font-size="54" text-anchor="middle" font-family="var(--titre), S, serif">${t}</text>`).join(""),

  "cnc-auteur-humain-aides": () =>
    `<path d="M90 380C150 220 210 220 222 320S300 420 350 280S430 160 470 270S540 380 590 262" fill="none" stroke="${P}" stroke-width="4"/><path d="M590 262l26-66 84-120 38 27-84 119Z" fill="${G}" stroke="${L}" stroke-width="4"/>` +
    trait(616, 196, 654, 222, L, 4) + trait(80, 430, 720, 430, "#f5f3ee4d"),

  "animation-doublage-replique-numerique": () =>
    suite(4, (i) => { const x = 60 + i * 176; return boite(x, 130, 160, 240, i === 3 ? N : G, i === 3 ? L : P, 3) + rond(x + 80, 214, 34, "none", i === 3 ? L : P, 3) + `<path d="M${x + 58} ${300 - i * 3}q22 ${8 + i * 12} 44 0" fill="none" stroke="${i === 3 ? L : P}" stroke-width="4"/>`; }) +
    suite(18, (i) => boite(62 + i * 38.5, 92, 20, 18, "#f5f3ee66") + boite(62 + i * 38.5, 390, 20, 18, "#f5f3ee66")),

  "universal-tyger-musique-jeu-video": () =>
    suite(5, (i) => trait(60, 170 + i * 34, 740, 170 + i * 34, "#f5f3ee59")) +
    suite(13, (i) => { const y = 306 - ((i * 5) % 9) * 17; return boite(84 + i * 51, y - 13, 26, 26, i % 4 === 2 ? L : P) + boite(105 + i * 51, y - 98, 5, 90, i % 4 === 2 ? L : P); }),

  "monet-realite-virtuelle-orangerie": () =>
    suite(13, (i) => `<path d="M40 ${70 + i * 32}q90 ${i % 2 ? 14 : -14} 180 0t180 0 180 0 180 0" fill="none" stroke="${i % 3 ? "#7a9bb880" : "#f5f3ee40"}" stroke-width="2"/>`) +
    [[180, 180, 74], [420, 128, 54], [600, 236, 92], [330, 320, 100], [140, 386, 58], [560, 404, 66]].map(([x, y, k], i) => `<ellipse cx="${x}" cy="${y}" rx="${k}" ry="${r(k * 0.34)}" fill="${G}" stroke="${P}" stroke-width="2.5"/>` + (i % 2 ? "" : `<path d="M${x - 24} ${y - 8}q12 -42 24 -4q12 -38 24 4q-24 18 -48 0Z" fill="${N}" stroke="${L}" stroke-width="3"/>`)).join(""),
};

DESSINS.montage = () =>
  [0, 1, 2].map((k) => { let x = 60; return [90, 150, 70, 190, 110].map((w, i) => { const g = boite(x, 120 + k * 92, w, 70, (i + k) % 4 === 1 ? N : G, (i + k) % 4 === 1 ? L : P, 2.5) + (k === 2 ? suite(Math.floor(w / 10) - 2, (j) => trait(x + 14 + j * 10, 339 - amplitude(j + i) * 0.22, x + 14 + j * 10, 339 + amplitude(j + i) * 0.22, "#f5f3ee99", 3)) : ""); x += w + 14; return g; }).join(""); }).join("") +
  trait(438, 70, 438, 420, L, 4) + `<path d="M424 60h28l-14 22Z" fill="${L}"/>`;

/* Les cinq outils de Legal Creative X */
DESSINS.rightshub = () => suite(5, (i) => { const h = [120, 210, 310, 210, 120][i]; return boite(210 + i * 82, 410 - h, 52, h, i === 2 ? L : P); });
DESSINS.rightsgraph = () => { const n = [[230, 130], [570, 130], [230, 370], [570, 370], [400, 80], [400, 420]]; return n.map(([x, y]) => trait(400, 250, x, y, P, 4)).join("") + n.map(([x, y]) => boite(x - 26, y - 26, 52, 52, G, P, 4)).join("") + boite(364, 214, 72, 72, L); };
DESSINS.rightspass = () => boite(270, 80, 240, 330, G, P, 4) + [150, 205, 260].map((y) => trait(310, y, 470, y, P, 4)).join("") + boite(440, 330, 110, 110, L) + `<path d="M466 384l22 24 40 -48" fill="none" stroke="${N}" stroke-width="9"/>`;
DESSINS.rightsflow = () => [[200, 400], [260, 280], [320, 160]].map(([x, w], i) => boite(x, 120 + i * 100, w, 44, i === 2 ? L : P)).join("");
DESSINS.rightsmeter = () => suite(5, (i) => boite(210 + i * 82, 410 - (70 + i * 62), 52, 70 + i * 62, i === 4 ? L : P));

/* Projets */
DESSINS["conservatoire-des-interpretes"] = () =>
  [0, 1, 2, 3].map((i) => `<g transform="translate(${-190 + i * 130} 0)" opacity="${1 - i * 0.2}"><path d="${PROFIL}" fill="${i ? "none" : G}" stroke="${i ? L : P}" stroke-width="3"${i ? ` stroke-dasharray="${14 - i * 3} ${4 + i * 4}"` : ""}/></g>`).reverse().join("") +
  trait(60, 452, 740, 452, "#f5f3ee66");
DESSINS["legal-creative-x"] = () => {
  const n: [number, number, number][] = [[400, 250, 54], [170, 120, 34], [150, 360, 26], [330, 60, 20], [620, 110, 38], [680, 300, 26], [540, 420, 32], [300, 430, 20], [60, 240, 16], [740, 190, 14]];
  return [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [1, 3], [1, 8], [2, 8], [2, 7], [4, 9], [5, 9], [5, 6]].map(([a, b], i) => trait(n[a][0], n[a][1], n[b][0], n[b][1], i < 7 ? L : "#f5f3ee66", i < 7 ? 3 : 2)).join("") +
    n.map(([x, y, k], i) => rond(x, y, k, i ? G : N, i ? P : L, i ? 2.5 : 4)).join("") + `<path d="M378 250l16 18 30-38" stroke="${L}" stroke-width="6" fill="none"/>`;
};

/* Même tête, dessinée d'un côté et maillée de l'autre */
const maille = (cx: number, c: string, demi: boolean) =>
  suite(9, (i) => { const t = -0.8 + i * 0.2, y = r(240 + t * 170), w = r(118 * Math.sqrt(1 - t * t)); return `<path d="M${demi ? cx : cx - w} ${y}Q${cx + (demi ? w / 2 : 0)} ${y + 22} ${cx + w} ${y}" fill="none" stroke="${c}" stroke-width="2"/>`; }) +
  [40, 80].map((w) => `<path d="M${cx} 70C${cx + w * 1.33} 90 ${cx + w * 1.33} 390 ${cx} 410" fill="none" stroke="${c}" stroke-width="2"/>` + (demi ? "" : `<path d="M${cx} 70C${cx - w * 1.33} 90 ${cx - w * 1.33} 390 ${cx} 410" fill="none" stroke="${c}" stroke-width="2"/>`)).join("");
const tete = (cx: number) =>
  `<ellipse cx="${cx}" cy="240" rx="118" ry="170" fill="${G}" stroke="${P}" stroke-width="3"/>`;
DESSINS["avatars-realistes"] = () =>
  tete(400) + maille(400, L, true) + trait(400, 40, 400, 440, L, 3) +
  `<path d="M326 218q24 -20 48 0q-24 16 -48 0Z" fill="none" stroke="${P}" stroke-width="3"/>` + rond(350, 217, 6, P) +
  `<path d="M400 226l-20 66h20M350 338q26 14 50 4" fill="none" stroke="${P}" stroke-width="3"/>` + trait(60, 470, 740, 470, "#f5f3ee66");
DESSINS["avatar-3d"] = () =>
  tete(400) + maille(400, L, false) + trait(400, 70, 400, 410, L, 2) +
  `<ellipse cx="400" cy="430" rx="230" ry="34" fill="none" stroke="${A}" stroke-width="2.5"/><path d="M612 404l22 14 -4 -26" fill="none" stroke="${A}" stroke-width="2.5"/>`;

/* Cinéma et expériences immersives */
const F = "#f5f3ee66";
const perforations = (y: number) => suite(20, (i) => boite(22 + i * 39, y, 18, 14, P));
DESSINS["gods-dont-give-gifts-film-ia"] = () =>
  boite(0, 90, 800, 320, G, F) + perforations(104) + perforations(382) +
  suite(3, (k) => { const x = 30 + k * 252; return boite(x, 136, 236, 228, N, k === 1 ? L : P, 3) +
    suite(12 * 11, (i) => { const c = i % 12, l = Math.floor(i / 12); const vu = Math.hypot(c - 5.5, (l - 5) * 1.05) < 2.2 + k * 1.4; return vu ? boite(x + 12 + c * 18, 148 + l * 19, 14, 14, (c * 3 + l * 5 + k) % 7 === 0 ? L : (c + l) % 3 ? "#f5f3eecc" : A) : rond(x + 19 + c * 18, 155 + l * 19, 1.6, F); }); });
DESSINS["kaix-seoul-films-ia-en-salle"] = () =>
  suite(43, (i) => { const c = i % 9, l = Math.floor(i / 9); return boite(76 + c * 73 + (l === 4 ? 0 : 0), 56 + l * 56, 62, 42, i % 8 === 3 ? L : i % 5 === 1 ? A : G, i % 8 === 3 ? L : P, 1.5); }) +
  suite(2, (l) => suite(16, (i) => `<path d="M${22 + i * 50 + l * 25 - 14} ${462 + l * 34}v-26a14 14 0 0 1 28 0v26" fill="${N}" stroke="${P}" stroke-width="2"/>`));
DESSINS["guide-production-virtuelle-cst"] = () =>
  `<path d="M90 70Q400 130 710 70V350Q400 300 90 350Z" fill="${G}" stroke="${P}" stroke-width="3"/>` +
  suite(11, (i) => { const x = 141 + i * 51.8; const d = 30 * (1 - ((x - 400) / 310) ** 2); return trait(x, 70 + d, x, 350 - d * 0.83, "#7a9bb866", 1.5); }) +
  suite(4, (i) => { const y = 126 + i * 56; const b = 18 - i * 14; return `<path d="M90 ${y}Q400 ${y + b} 710 ${y}" fill="none" stroke="#7a9bb866" stroke-width="1.5"/>`; }) +
  `<path d="M130 316L280 176L356 250L452 150L668 314" fill="none" stroke="${L}" stroke-width="4"/>` + rond(560, 142, 24, "none", L, 4) +
  boite(352, 372, 84, 54, N, P, 3) + `<path d="M436 390l34 -14v46l-34 -14Z" fill="${N}" stroke="${P}" stroke-width="3" transform="rotate(-90 394 399)"/>` + trait(372, 426, 340, 486, P, 3) + trait(416, 426, 448, 486, P, 3) + trait(394, 426, 394, 486, P, 3);
DESSINS["oscars-2027-regles-ia"] = () =>
  `<path d="M150 40L330 470H40Z" fill="${L}" opacity=".12"/><path d="M650 40L760 470H470Z" fill="${A}" opacity=".12"/>` +
  boite(320, 410, 160, 44, N, L, 3) + boite(346, 384, 108, 26, N, L, 3) +
  rond(400, 116, 30, G, L, 4) + `<path d="M358 164Q400 146 442 164L430 252L418 384H382L370 252Z" fill="${G}" stroke="${L}" stroke-width="4"/>` + trait(400, 206, 400, 370, L, 3) + `<path d="M360 176Q344 214 392 226M440 176Q456 214 408 226" fill="none" stroke="${L}" stroke-width="4"/>` +
  suite(7, (i) => trait(560, 170 + i * 28, i % 3 === 2 ? 650 : 710, 170 + i * 28, P, 3)) + `<path d="M560 392q22 -34 38 -6t34 -8t30 6" fill="none" stroke="${L}" stroke-width="4"/>` +
  boite(90, 170, 150, 196, "none", F, 2) + `<path d="M118 262l30 32 62 -72" fill="none" stroke="${P}" stroke-width="6"/>`;
DESSINS["mika-ninagawa-grand-palais"] = () => {
  const fleur = (x: number, y: number, k: number, c: string, plein: string) => suite(6, (i) => `<ellipse cx="${x}" cy="${r(y - k * 0.62)}" rx="${r(k * 0.3)}" ry="${r(k * 0.56)}" fill="${plein}" stroke="${c}" stroke-width="2.5" transform="rotate(${i * 60 + x % 30} ${x} ${y})"/>`) + rond(x, y, k * 0.2, c === L ? P : L);
  return ([[212, 176, 104, L], [430, 120, 72, P], [612, 196, 118, P], [390, 262, 60, A], [90, 300, 52, A], [738, 90, 44, L]] as [number, number, number, string][]).map(([x, y, k, c]) => fleur(x, y, k, c, G) + `<ellipse cx="${x + 26}" cy="446" rx="${k}" ry="${r(k * 0.17)}" fill="#f5f3ee1f"/>`).join("") + trait(40, 400, 760, 400, F, 1.5);
};
DESSINS["cnc-creation-immersive-decembre-2026"] = () =>
  [...Array(10).fill(10), 40, 40, 20, 50, 50, 30, 50, 100, 90, 125, 50, 85, 75, 7, 20, 15, 12.5, 45, 10].map((v: number, i) => { const x = 54 + i * 24 + (i > 9 ? 10 : 0) + (i > 14 ? 10 : 0) + (i > 22 ? 10 : 0); return boite(x, 410 - v * 2.7, 16, v * 2.7, i > 14 && i < 23 ? L : i > 9 && i < 15 ? A : i > 22 ? "#f5f3ee80" : P); }).join("") + trait(40, 411, 780, 411, P, 2);
DESSINS["eclipso-montparnasse-realite-virtuelle"] = () =>
  suite(9, (i) => trait(400, 210, -200 + i * 150, 500, "#7a9bb855", 1.5)) + suite(5, (i) => trait(0, 300 + i * i * 12, 800, 300 + i * i * 12, "#7a9bb855", 1.5)) +
  `<path d="M470 300L616 96L762 300Z" fill="${N}" stroke="${L}" stroke-width="3"/><path d="M616 96L664 300" stroke="${L}" stroke-width="2"/><path d="M400 300L478 192L556 300Z" fill="${N}" stroke="${L}" stroke-width="2.5"/>` +
  ([[190, 1], [330, 0.72]] as [number, number][]).map(([x, k]) => `<g transform="translate(${x} ${440 - 300 * k}) scale(${k})"><path d="M-44 300L-26 196V120Q-30 92 0 90Q32 92 30 120V196L46 300M0 206L-6 300M12 206L18 300" fill="${N}" stroke="${P}" stroke-width="4"/><circle cx="0" cy="48" r="34" fill="${N}" stroke="${P}" stroke-width="4"/><rect x="2" y="32" width="46" height="28" rx="6" fill="${L}"/><path d="M28 130L84 112" stroke="${P}" stroke-width="5"/></g>`).join("");
DESSINS["statue-liberte-realite-virtuelle-orsay"] = () =>
  suite(8, (i) => trait(150 + i * 72, 40, 150 + i * 72, 460, "#f5f3ee40", 2)) + suite(7, (i) => trait(150, 58 + i * 64, 654, 58 + i * 64, "#f5f3ee40", 2)) +
  `<path d="M330 460L352 262Q356 226 388 214L372 152L352 74L374 66L406 146L424 206Q458 224 462 262L494 460Z" fill="${G}" stroke="${P}" stroke-width="3"/>` +
  `<path d="M352 262Q400 300 462 262M346 330Q410 372 474 320M338 396Q410 430 486 390" fill="none" stroke="${A}" stroke-width="3"/>` + rond(428, 172, 30, G, P, 3) +
  suite(7, (i) => { const t = (-100 + i * 26) * Math.PI / 180 - 0.3; return trait(428 + 32 * Math.cos(t), 172 + 32 * Math.sin(t), 428 + 62 * Math.cos(t), 172 + 62 * Math.sin(t), P, 3); }) +
  `<path d="M346 66H380L374 50H352ZM363 48Q340 26 364 4Q388 26 363 48" fill="${L}"/>` + `<path d="M452 262L506 246L520 302L468 318Z" fill="${N}" stroke="${L}" stroke-width="3"/>` +
  suite(4, (i) => `<path d="M${40 + i * 14} ${380 - i * 26}q60 -40 110 -8" fill="none" stroke="${i % 2 ? L : A}" stroke-width="${10 - i}" stroke-linecap="round" opacity=".7"/>`);
DESSINS["venise-immersive-2026-palmares"] = () =>
  suite(30, (i) => { const t = (i / 30) * 2 * Math.PI; return rond(400 + 196 * Math.cos(t), 226 + 196 * Math.sin(t), i % 10 === 7 ? 13 : 6, i % 10 === 7 ? L : "#f5f3ee99"); }) +
  `<path d="M262 250Q330 222 372 236Q392 190 436 196Q458 200 462 218L482 226L460 236Q458 290 400 306L330 312L272 292L330 280Q292 270 262 250Z" fill="${G}" stroke="${P}" stroke-width="3"/><path d="M372 236Q340 160 270 138Q300 190 330 232" fill="${G}" stroke="${P}" stroke-width="3"/>` + rond(442, 214, 4, P) + rond(390, 330, 16, "none", L, 5) + trait(392, 306, 391, 314, P, 3) +
  suite(3, (i) => `<path d="M${120 + i * 20} ${450 + i * 16}q35 -14 70 0t70 0t70 0t70 0t70 0t70 0t70 0" fill="none" stroke="${A}" stroke-width="2.5"/>`);
DESSINS["grand-palais-immersif-quitte-paris"] = () =>
  boite(130, 80, 540, 300, G, P, 3) + `<path d="M130 80L250 140H550L670 80M130 380L250 310H550L670 380" fill="none" stroke="${P}" stroke-width="2.5"/>` + boite(250, 140, 300, 170, N, P, 2.5) +
  `<path d="M400 40L280 310H520Z" fill="${A}" opacity=".12"/>` + boite(364, 196, 72, 114, "none", L, 3) + rond(422, 256, 4, L) +
  `<path d="M436 330Q520 420 700 430M680 414L704 431L678 444" fill="none" stroke="${L}" stroke-width="4" stroke-dasharray="14 10"/>` + suite(6, (i) => rond(170 + i * 34, 430, 9, "none", F, 2));

const RUBRIQUES: Record<string, string> = {
  "Expériences immersives": "eclipso-montparnasse-realite-virtuelle",
  "Cinéma et création numérique": "guide-production-virtuelle-cst",
  "Avatars": "meta-hologram-visage-voix",
  "Droit et IA": "prouver-entrainement-ia",
  "Rémunération et aides": "musiciens-ia-nouvel-usage",
};

export const motif = (slug: string, secteur = "") => (DESSINS[slug] ?? DESSINS[RUBRIQUES[secteur]] ?? DESSINS.onde)();
