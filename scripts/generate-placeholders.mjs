// Generates original, abstract SVG placeholder artwork for public/images/**.
// These are stylised illustrations (not photography), created for this
// project, used only until real Rumah Kitchen photography is supplied.
// Re-run with `node scripts/generate-placeholders.mjs` if you need to
// regenerate them.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(root, "..", "public", "images");

const palette = {
  chilli: "#b8391c",
  chilliLight: "#d95a37",
  chilliDark: "#8c2a13",
  cream: "#fbf3e6",
  creamDark: "#f1e4cd",
  charcoal: "#241f1b",
  turmeric: "#e3a636",
  turmericDark: "#c88a1f",
  leaf: "#5f7a52",
  leafDark: "#47603c",
};

function seededRand(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h || 1;
}

// A stylised "plate" illustration: gradient background, a plate ellipse, an
// abstract food mound, garnish dots and a steam curl. Every dish gets a
// different accent colour and a deterministic layout from its id.
function dishSvg({ id, width = 900, height = 900, accent, accentDark }) {
  const rand = seededRand(hashSeed(id));
  const cx = width / 2;
  const cy = height / 2 + 30;
  const plateRx = width * 0.32;
  const plateRy = height * 0.2;

  const garnishes = Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * Math.PI * 2 + rand() * 0.5;
    const r = plateRx * (0.35 + rand() * 0.3);
    const gx = cx + Math.cos(angle) * r;
    const gy = cy + Math.sin(angle) * r * 0.55;
    const size = 6 + rand() * 8;
    const fill = i % 2 === 0 ? palette.leaf : palette.turmeric;
    return `<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="${size.toFixed(1)}" fill="${fill}" opacity="0.85" />`;
  }).join("\n    ");

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated placeholder dish artwork">
  <defs>
    <radialGradient id="bg-${id}" cx="50%" cy="35%" r="75%">
      <stop offset="0%" stop-color="${palette.cream}" />
      <stop offset="100%" stop-color="${palette.creamDark}" />
    </radialGradient>
    <linearGradient id="mound-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${accent}" />
      <stop offset="100%" stop-color="${accentDark}" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg-${id})" />
  <ellipse cx="${cx}" cy="${cy}" rx="${plateRx}" ry="${plateRy}" fill="${palette.cream}" stroke="${palette.charcoal}" stroke-opacity="0.08" stroke-width="10" />
  <ellipse cx="${cx}" cy="${cy}" rx="${plateRx * 0.72}" ry="${plateRy * 0.72}" fill="none" stroke="${palette.charcoal}" stroke-opacity="0.06" stroke-width="4" />
  <ellipse cx="${cx}" cy="${cy - plateRy * 0.12}" rx="${plateRx * 0.52}" ry="${plateRy * 0.52}" fill="url(#mound-${id})" />
  ${garnishes}
  <path d="M ${cx - 40} ${cy - plateRy - 60} Q ${cx - 60} ${cy - plateRy - 110}, ${cx - 30} ${cy - plateRy - 160}" stroke="${palette.charcoal}" stroke-opacity="0.15" stroke-width="6" fill="none" stroke-linecap="round" />
  <path d="M ${cx + 10} ${cy - plateRy - 50} Q ${cx - 10} ${cy - plateRy - 105}, ${cx + 25} ${cy - plateRy - 150}" stroke="${palette.charcoal}" stroke-opacity="0.12" stroke-width="6" fill="none" stroke-linecap="round" />
</svg>`;
}

function heroSvg() {
  const width = 1600;
  const height = 1200;
  const rand = seededRand(hashSeed("hero-main"));
  const plates = [
    { cx: 520, cy: 720, r: 280, accent: palette.chilli, accentDark: palette.chilliDark },
    { cx: 980, cy: 560, r: 340, accent: palette.turmeric, accentDark: palette.turmericDark },
    { cx: 1220, cy: 900, r: 220, accent: palette.leaf, accentDark: palette.leafDark },
  ];
  const plateMarkup = plates
    .map(({ cx, cy, r }, i) => {
      const garnishes = Array.from({ length: 5 }, (_, gi) => {
        const angle = (gi / 5) * Math.PI * 2 + rand() * 0.6;
        const gr = r * 0.55;
        const gx = cx + Math.cos(angle) * gr;
        const gy = cy + Math.sin(angle) * gr * 0.5;
        return `<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="${(5 + rand() * 6).toFixed(1)}" fill="${palette.cream}" opacity="0.8" />`;
      }).join("\n      ");
      return `<g>
      <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.58}" fill="${palette.cream}" opacity="0.14" />
      <ellipse cx="${cx}" cy="${cy}" rx="${r * 0.68}" ry="${r * 0.4}" fill="url(#hero-mound-${i})" />
      ${garnishes}
    </g>`;
    })
    .join("\n    ");

  const gradientDefs = plates
    .map(
      (p, i) => `<linearGradient id="hero-mound-${i}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.accent}" />
      <stop offset="100%" stop-color="${p.accentDark}" />
    </linearGradient>`
    )
    .join("\n    ");

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated placeholder hero artwork of South-East Asian dishes">
  <defs>
    ${gradientDefs}
    <radialGradient id="hero-bg" cx="30%" cy="30%" r="90%">
      <stop offset="0%" stop-color="${palette.chilliDark}" />
      <stop offset="100%" stop-color="${palette.charcoal}" />
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#hero-bg)" />
  ${plateMarkup}
</svg>`;
}

function textureSvg({ id, accent, label }) {
  const width = 1200;
  const height = 900;
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="grad-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${accent}" />
      <stop offset="100%" stop-color="${palette.charcoal}" />
    </linearGradient>
    <radialGradient id="spot-${id}" cx="30%" cy="25%" r="65%">
      <stop offset="0%" stop-color="${palette.cream}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${palette.cream}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#grad-${id})" />
  <rect width="${width}" height="${height}" fill="url(#spot-${id})" />
  <circle cx="${width * 0.78}" cy="${height * 0.7}" r="180" fill="${palette.cream}" opacity="0.08" />
  <circle cx="${width * 0.18}" cy="${height * 0.75}" r="110" fill="${palette.turmeric}" opacity="0.18" />
</svg>`;
}

mkdirSync(path.join(publicDir, "hero"), { recursive: true });
mkdirSync(path.join(publicDir, "menu"), { recursive: true });
mkdirSync(path.join(publicDir, "gallery"), { recursive: true });
mkdirSync(path.join(publicDir, "about"), { recursive: true });

writeFileSync(path.join(publicDir, "hero", "hero-main.svg"), heroSvg());

const menuDishes = [
  { id: "nasi-goreng", accent: palette.turmeric, accentDark: palette.turmericDark },
  { id: "vegetable-fried-rice", accent: palette.leaf, accentDark: palette.leafDark },
  { id: "mee-goreng", accent: palette.chilli, accentDark: palette.chilliDark },
  { id: "laksa", accent: palette.turmericDark, accentDark: palette.chilliDark },
  { id: "curry-chicken", accent: palette.chilliDark, accentDark: palette.charcoal },
  { id: "beef-rendang", accent: palette.chilli, accentDark: palette.charcoal },
  { id: "tofu-vegetable-curry", accent: palette.leaf, accentDark: palette.leafDark },
  { id: "satay-chicken", accent: palette.turmeric, accentDark: palette.chilliDark },
  { id: "vegetable-spring-rolls", accent: palette.leaf, accentDark: palette.turmericDark },
  { id: "banana-fritters", accent: palette.turmericDark, accentDark: palette.chilliDark },
  { id: "iced-lemongrass-tea", accent: palette.leaf, accentDark: palette.leafDark },
  { id: "iced-lychee-drink", accent: palette.chilliLight, accentDark: palette.chilli },
];

for (const dish of menuDishes) {
  writeFileSync(path.join(publicDir, "menu", `${dish.id}.svg`), dishSvg(dish));
}

const galleryAccents = [
  palette.chilli,
  palette.turmeric,
  palette.leaf,
  palette.chilliDark,
  palette.turmericDark,
  palette.leafDark,
  palette.chilliLight,
  palette.charcoal,
];
for (let i = 0; i < 8; i++) {
  const num = String(i + 1).padStart(2, "0");
  writeFileSync(
    path.join(publicDir, "gallery", `gallery-${num}.svg`),
    textureSvg({ id: `gallery-${num}`, accent: galleryAccents[i], label: `Placeholder gallery image ${num}` })
  );
}

const aboutImages = [
  { id: "about-story", accent: palette.chilliDark },
  { id: "about-kitchen", accent: palette.turmericDark },
  { id: "about-dishes", accent: palette.leafDark },
];
for (const img of aboutImages) {
  writeFileSync(
    path.join(publicDir, "about", `${img.id}.svg`),
    textureSvg({ id: img.id, accent: img.accent, label: "Placeholder about-page image" })
  );
}

console.log("Placeholder artwork generated.");
