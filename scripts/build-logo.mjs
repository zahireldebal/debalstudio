/**
 * Genera todas las versiones del logo de Debal Studio a partir de la geometría medida
 * en los originales de ./NuevoLogo y de los contornos de Montserrat (OFL).
 *
 *   node scripts/build-logo.mjs
 *
 * Salidas:
 *   src/components/brand/logo-data.ts   trazos para los componentes React (intro, navbar)
 *   public/logo/*.svg|png               versiones del logo (y copia de los PNG originales)
 *   public/icons/*, public/favicon.ico  favicon, apple-touch, íconos PWA
 *   public/og/og-{es,pt,en}.png         imágenes Open Graph por idioma
 */
import fs from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const font = (f) => {
  const buf = readFileSync(path.join(root, 'scripts/fonts', f));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const bold = font('Montserrat-Bold.ttf');
const medium = font('Montserrat-Medium.ttf');
const semibold = font('Montserrat-SemiBold.ttf');

const C = {
  bg: '#000000',
  /** Fondo de los PNG originales del logo. */
  logoBg: '#0F131C',
  white: '#F5F5F7',
  gray: '#A1A1A6',
  blue: '#0068FD',
  violet: '#9527EE',
};

/** Degradado del ícono, medido en "Solo Logo.png": azul a la izquierda, violeta abajo a la derecha. */
const STOPS = [
  { offset: 0, color: '#0068FD' },
  { offset: 0.28, color: '#1A62F8' },
  { offset: 0.66, color: '#6A42F0' },
  { offset: 1, color: '#9527EE' },
];

const r2 = (n) => Math.round(n * 100) / 100;
/** Serializa un comando de opentype (toPathData de la librería genera NaN en algunos casos). */
const cmdToD = (c) =>
  c.type === 'Z' ? 'Z' : c.type + [c.x1, c.y1, c.x2, c.y2, c.x, c.y].filter((v) => v !== undefined).map(r2).join(' ') + ' ';

/* ------------------------------------------------------------------ */
/* Ícono "D": dos formas (corchete con muesca + curva facetada) y un  */
/* triángulo tipo "play". Unidades = px medidos en "Solo Logo.png"    */
/* (caja 261 × 276), simétrico respecto de y = 138.                   */
/* ------------------------------------------------------------------ */
const poly = (pts) => 'M' + pts.map(([x, y]) => `${x} ${y}`).join(' L') + ' Z';
const MARK = {
  width: 261,
  height: 276,
  /** Corchete izquierdo (dos piezas separadas por la muesca en "<"). */
  left: [
    poly([[0, 0], [80, 0], [124, 44], [44, 44], [44, 130], [0, 86]]),
    poly([[0, 190], [44, 146], [44, 232], [124, 232], [80, 276], [0, 276]]),
  ].join(' '),
  /** Curva de la D, con esquinas a 45°. */
  right: poly([
    [105, 0], [182, 0], [261, 79], [261, 197], [182, 276], [105, 276], [149, 232], [167, 232],
    [218, 181], [218, 95], [167, 44], [149, 44],
  ]),
  /** Triángulo "play" con la muesca a la izquierda. */
  play: poly([[83, 68], [172, 124], [172, 152], [83, 208], [83, 178], [139, 138], [83, 98]]),
  /** Vector del degradado (userSpaceOnUse). */
  gradient: { x1: 0, y1: 0, x2: 261, y2: 140 },
  stops: STOPS,
};

function markDefs(id) {
  const g = MARK.gradient;
  const stops = STOPS.map((s) => `<stop offset="${s.offset}" stop-color="${s.color}"/>`).join('');
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}">${stops}</linearGradient>`;
}
function markPaths(fill) {
  return `<path fill="${fill}" fill-rule="evenodd" d="${MARK.left}"/><path fill="${fill}" d="${MARK.right}"/><path fill="${fill}" d="${MARK.play}"/>`;
}
/** Ícono suelto, sin fondo. */
function markSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK.width} ${MARK.height}" width="${MARK.width}" height="${MARK.height}"><defs>${markDefs('dg')}</defs>${markPaths('url(#dg)')}</svg>`;
}

/** Ícono de app: cuadrado (redondeado o no) con la D centrada. */
function appIcon({ size = 512, pad = 0.2, radius = 0.22, bg = C.logoBg, rounded = true } = {}) {
  const s = (size * (1 - pad * 2)) / MARK.height;
  const tx = (size - MARK.width * s) / 2;
  const ty = (size - MARK.height * s) / 2;
  const rect = bg ? `<rect width="${size}" height="${size}" ${rounded ? `rx="${size * radius}"` : ''} fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><defs>${markDefs('dg')}</defs>${rect}<g transform="translate(${r2(tx)} ${r2(ty)}) scale(${r2(s)})">${markPaths('url(#dg)')}</g></svg>`;
}

/* ------------------------------------------------------------------ */
/* Logotipo                                                            */
/* Medido en "NuevoLogo entero.png" (en px del original):              */
/*   DEBAL  · Montserrat Bold,   mayúscula 106, inicio de cada letra    */
/*            101 · 229 · 334 · 441 · 575 (la L sale cortada en el PNG) */
/*   STUDIO · Montserrat Medium, mayúscula 41, 138 px por debajo,       */
/*            letras en 204 · 263 · 327 · 398 · 470 · 509               */
/* Las letras que "caen" en la intro: D, B, L y T, D, O.               */
/* ------------------------------------------------------------------ */
const DROP = { DEBAL: [0, 2, 4], STUDIO: [1, 3, 5] };

function placeWord({ f, word, starts, cap, top = 0 }, dx = 0, dy = 0) {
  const size = (cap * f.unitsPerEm) / f.tables.os2.sCapHeight;
  return [...word].map((ch, i) => {
    const probe = f.getPath(ch, 0, 0, size).getBoundingBox();
    const p = f.getPath(ch, starts[i] - probe.x1 + dx, top + cap + dy, size);
    const bb = p.getBoundingBox();
    return {
      char: ch,
      group: word,
      drop: DROP[word].includes(i),
      d: p.commands.map(cmdToD).join(''),
      box: { x: r2(bb.x1), y: r2(bb.y1), w: r2(bb.x2 - bb.x1), h: r2(bb.y2 - bb.y1) },
    };
  });
}

/** Ubica las palabras y corre todo para que la caja empiece en (0,0). */
function layout(words) {
  const raw = words.flatMap((w) => placeWord(w));
  const minX = Math.min(...raw.map((l) => l.box.x));
  const minY = Math.min(...raw.map((l) => l.box.y));
  const letters = words.flatMap((w) => placeWord(w, -minX, -minY));
  return {
    width: r2(Math.max(...letters.map((l) => l.box.x + l.box.w))),
    height: r2(Math.max(...letters.map((l) => l.box.y + l.box.h))),
    letters,
  };
}

// --- Apilado (hero): DEBAL grande, STUDIO chico y espaciado debajo, centrados ---
const DEBAL_STARTS = [101, 229, 334, 441, 575];
const STUDIO_STARTS = [204, 263, 327, 398, 470, 509];
const STACKED = layout([
  { f: bold, word: 'DEBAL', starts: DEBAL_STARTS, cap: 106 },
  { f: medium, word: 'STUDIO', starts: STUDIO_STARTS, cap: 41, top: 138 },
]);

// --- En una línea (navbar, footer): misma mayúscula para las dos palabras ---
const INLINE_CAP = 106;
const debalEnd = (() => {
  const last = placeWord({ f: bold, word: 'DEBAL', starts: DEBAL_STARTS, cap: INLINE_CAP }).at(-1).box;
  return last.x + last.w;
})();
// STUDIO va en Medium, con un tracking moderado (en el apilado es mucho más amplio)
const studioInline = (() => {
  const size = (INLINE_CAP * medium.unitsPerEm) / medium.tables.os2.sCapHeight;
  const out = [];
  let x = debalEnd + INLINE_CAP * 0.5;
  for (const ch of 'STUDIO') {
    const bb = medium.getPath(ch, 0, 0, size).getBoundingBox();
    out.push(x);
    x += bb.x2 - bb.x1 + INLINE_CAP * 0.2;
  }
  return out;
})();
const INLINE = layout([
  { f: bold, word: 'DEBAL', starts: DEBAL_STARTS, cap: INLINE_CAP },
  { f: medium, word: 'STUDIO', starts: studioInline, cap: INLINE_CAP },
]);

function wordSvg(layout, { fill = C.white } = {}) {
  const paths = layout.letters.map((l) => `<path fill="${fill}" d="${l.d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${layout.width} ${layout.height}" width="${layout.width}" height="${layout.height}">${paths}</svg>`;
}

/** Logo vertical (como el original): ícono arriba y el logotipo apilado debajo. */
function fullLogoSvg({ light = false } = {}) {
  const pad = 40;
  const iconH = 276;
  const gapY = 70;
  const W = Math.ceil(STACKED.width + pad * 2);
  const H = Math.ceil(pad + iconH + gapY + STACKED.height + pad);
  const ix = (W - MARK.width) / 2;
  const fill = light ? C.bg : C.white;
  const words = STACKED.letters.map((l) => `<path fill="${fill}" d="${l.d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${markDefs('dg')}</defs><g transform="translate(${r2(ix)} ${pad})">${markPaths('url(#dg)')}</g><g transform="translate(${pad} ${pad + iconH + gapY})">${words}</g></svg>`;
}

/** Logo horizontal: ícono + DEBAL STUDIO en una línea. */
function horizontalLogoSvg({ light = false } = {}) {
  const s = INLINE.height / MARK.height * 1.55;
  const iconW = MARK.width * s;
  const iconH = MARK.height * s;
  const gapX = INLINE.height * 0.55;
  const W = Math.ceil(iconW + gapX + INLINE.width);
  const H = Math.ceil(iconH);
  const fill = light ? C.bg : C.white;
  const words = INLINE.letters.map((l) => `<path fill="${fill}" d="${l.d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${markDefs('dg')}</defs><g transform="scale(${r2(s)})">${markPaths('url(#dg)')}</g><g transform="translate(${r2(iconW + gapX)} ${r2((iconH - INLINE.height) / 2)})">${words}</g></svg>`;
}

/** Texto convertido a trazos (para SVG/PNG sin depender de fuentes del sistema). */
function textPath(f, text, x, y, size, { fill, tracking = 0 } = {}) {
  let cx = x;
  let d = '';
  for (const ch of text) {
    const g = f.charToGlyph(ch);
    d += g.getPath(cx, y, size).commands.map(cmdToD).join('');
    cx += (g.advanceWidth * size) / f.unitsPerEm + tracking;
  }
  return `<path fill="${fill}" d="${d}"/>`;
}

/* ------------------------------------------------------------------ */
/* Open Graph por idioma                                              */
/* ------------------------------------------------------------------ */
const OG = {
  es: { title: ['Webs que hacen crecer', 'tu negocio.'], sub: 'DISEÑO Y DESARROLLO WEB · BRASIL · VENEZUELA' },
  pt: { title: ['Sites que fazem o seu', 'negócio crescer.'], sub: 'DESIGN E DESENVOLVIMENTO WEB · BRASIL · VENEZUELA' },
  en: { title: ['Websites that grow', 'your business.'], sub: 'WEB DESIGN & DEVELOPMENT · BRAZIL · VENEZUELA' },
};

function ogSvg(locale) {
  const W = 1200;
  const H = 630;
  const { title, sub } = OG[locale];
  const grid = [];
  for (let x = 0; x <= W; x += 60) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`);
  for (let y = 0; y <= H; y += 60) grid.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`);
  const iconS = 96 / MARK.height;
  const wordS = 36 / INLINE.height;
  const word = INLINE.letters.map((l) => `<path fill="${C.white}" d="${l.d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>${markDefs('dg')}
    <radialGradient id="g1" cx="0.88" cy="0.08" r="0.7"><stop offset="0" stop-color="${C.violet}" stop-opacity="0.2"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0.6" cy="0" r="0.6"><stop offset="0" stop-color="${C.blue}" stop-opacity="0.16"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
    <linearGradient id="bar" x1="0" x2="1"><stop offset="0" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.violet}"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.bg}"/>
  <g stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="1">${grid.join('')}</g>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <g transform="translate(80 80) scale(${r2(iconS)})">${markPaths('url(#dg)')}</g>
  <g transform="translate(${r2(80 + MARK.width * iconS + 28)} ${r2(80 + (96 - 36) / 2)}) scale(${wordS.toFixed(4)})">${word}</g>
  ${textPath(bold, title[0], 80, 330, 72, { fill: C.white, tracking: -1.5 })}
  ${textPath(bold, title[1], 80, 418, 72, { fill: C.white, tracking: -1.5 })}
  <rect x="80" y="476" width="64" height="4" rx="2" fill="url(#bar)"/>
  ${textPath(semibold, sub, 80, 530, 19, { fill: C.gray, tracking: 3 })}
</svg>`;
}

/* ------------------------------------------------------------------ */
async function write(rel, content) {
  const file = path.join(root, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
}
const png = (svg, size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toBuffer();
const lettersJson = (layout) =>
  JSON.stringify(
    layout.letters.map((l) => ({ char: l.char, group: l.group, drop: l.drop, d: l.d, box: l.box })),
    null,
    2,
  );

async function main() {
  // Datos para React
  const ts = `// Archivo generado por scripts/build-logo.mjs — no editar a mano.

/** Ícono "D" (caja ${MARK.width} × ${MARK.height}). */
export const MARK = ${JSON.stringify(MARK, null, 2)} as const;

/** Logotipo apilado: DEBAL grande y STUDIO chico debajo (hero). */
export const WORDMARK_STACKED = {
  width: ${STACKED.width},
  height: ${STACKED.height},
  letters: ${lettersJson(STACKED)},
} as const;

/** Logotipo en una línea: DEBAL STUDIO (navbar, footer). */
export const WORDMARK_INLINE = {
  width: ${INLINE.width},
  height: ${INLINE.height},
  letters: ${lettersJson(INLINE)},
} as const;
`;
  await write('src/components/brand/logo-data.ts', ts);

  // SVG del logo
  await write('public/logo/debalstudio-logo.svg', fullLogoSvg());
  await write('public/logo/debalstudio-logo-light.svg', fullLogoSvg({ light: true }));
  await write('public/logo/debalstudio-logo-horizontal.svg', horizontalLogoSvg());
  await write('public/logo/debalstudio-wordmark.svg', wordSvg(STACKED));
  await write('public/logo/debalstudio-wordmark-inline.svg', wordSvg(INLINE));
  await write('public/logo/debalstudio-mark.svg', markSvg());
  await write('public/logo/debalstudio-icon.svg', appIcon({ size: 512 }));

  // PNG del logo
  await sharp(Buffer.from(fullLogoSvg()), { density: 144 }).png().toFile(path.join(root, 'public/logo/debalstudio-logo.png'));
  await sharp(Buffer.from(appIcon({ size: 512 }))).png().toFile(path.join(root, 'public/logo/debalstudio-icon.png'));

  // Originales entregados (referencia, con su fondo oscuro)
  await fs.copyFile(path.join(root, 'NuevoLogo/NuevoLogo entero.png'), path.join(root, 'public/logo/debalstudio-logo-original.png'));
  await fs.copyFile(path.join(root, 'NuevoLogo/Solo Logo.png'), path.join(root, 'public/logo/debalstudio-icon-original.png'));

  // Favicons: el SVG es la D sola (se ve bien en pestañas claras y oscuras);
  // el .ico y los íconos de app llevan el fondo oscuro del logo.
  await write('public/icons/icon.svg', markSvg());
  const f16 = await png(appIcon({ size: 64, pad: 0.12, radius: 0.2 }), 16);
  const f32 = await png(appIcon({ size: 64, pad: 0.14, radius: 0.2 }), 32);
  const f48 = await png(appIcon({ size: 96, pad: 0.16, radius: 0.2 }), 48);
  await fs.writeFile(path.join(root, 'public/favicon.ico'), await pngToIco([f16, f32, f48]));
  await fs.writeFile(path.join(root, 'public/icons/apple-touch-icon.png'), await png(appIcon({ size: 180, rounded: false }), 180));
  await fs.writeFile(path.join(root, 'public/icons/icon-192.png'), await png(appIcon({ size: 192 }), 192));
  await fs.writeFile(path.join(root, 'public/icons/icon-512.png'), await png(appIcon({ size: 512 }), 512));
  await fs.writeFile(
    path.join(root, 'public/icons/icon-maskable-512.png'),
    await png(appIcon({ size: 512, pad: 0.28, rounded: false }), 512),
  );

  // Open Graph
  await fs.mkdir(path.join(root, 'public/og'), { recursive: true });
  for (const l of Object.keys(OG)) {
    await sharp(Buffer.from(ogSvg(l))).png({ compressionLevel: 9 }).toFile(path.join(root, `public/og/og-${l}.png`));
  }

  console.log(`Logo generado. Apilado ${STACKED.width}×${STACKED.height} · en línea ${INLINE.width}×${INLINE.height}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
