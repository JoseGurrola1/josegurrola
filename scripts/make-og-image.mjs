// One-off script: builds the link-preview image and the apple-touch-icon.
//   node scripts/make-og-image.mjs
// Writes public/og-image.png (1200x630) and public/apple-touch-icon.png (180x180).
// Uses sharp (installed with Astro). The site's Montserrat font only ships as woff2,
// which sharp can't load, so this uses a heavy system sans instead.
import { existsSync } from "node:fs";
import sharp from "sharp";
import { site } from "../src/data/site.js";

const W = 1200;
const H = 630;
const ACCENT = "#ff1f3d";

// First font file that exists wins; if none do, Pango falls back to its default sans.
const pick = (...files) => files.find((f) => existsSync(f));
const boldFont = pick(
  "C:/Windows/Fonts/seguibl.ttf", // Segoe UI Black
  "C:/Windows/Fonts/ariblk.ttf", // Arial Black
  "/System/Library/Fonts/Supplemental/Arial Black.ttf",
);
const textFont = pick(
  "C:/Windows/Fonts/segoeui.ttf",
  "C:/Windows/Fonts/arial.ttf",
  "/System/Library/Fonts/Supplemental/Arial.ttf",
);

// Black background with the same red glows as global.css (bottom-right main, faint top-left).
function background(w, h) {
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="core" cx="88%" cy="88%" r="38%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="rgb(255,25,55)" stop-opacity="0.9"/>
      <stop offset="0.35" stop-color="rgb(230,0,40)" stop-opacity="0.5"/>
      <stop offset="1" stop-color="rgb(230,0,40)" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="halo" cx="88%" cy="88%" r="70%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="rgb(140,0,20)" stop-opacity="0.55"/>
      <stop offset="0.5" stop-color="rgb(60,0,10)" stop-opacity="0.25"/>
      <stop offset="1" stop-color="rgb(60,0,10)" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="faint" cx="12%" cy="12%" r="38%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="rgb(255,31,61)" stop-opacity="0.16"/>
      <stop offset="0.45" stop-color="rgb(120,0,15)" stop-opacity="0.08"/>
      <stop offset="1" stop-color="rgb(120,0,15)" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#000"/>
  <rect width="100%" height="100%" fill="url(#halo)"/>
  <rect width="100%" height="100%" fill="url(#core)"/>
  <rect width="100%" height="100%" fill="url(#faint)"/>
</svg>`);
}

// Render Pango markup to a transparent PNG buffer.
function text(markup, font, fontfile) {
  return sharp({ text: { text: markup, font, fontfile, rgba: true, dpi: 72 } }).png().toBuffer({ resolveWithObject: true });
}

const name = await text(
  `<span foreground="#ffffff" letter_spacing="-4000">${site.name}<span foreground="${ACCENT}">.</span></span>`,
  "Segoe UI Black 118",
  boldFont,
);
const sub = await text(
  `<span foreground="#a3a3a3">Computer Science @ UT Austin · Full-stack developer</span>`,
  "Segoe UI 38",
  textFont,
);

const gap = 28;
const blockH = name.info.height + gap + sub.info.height;
const top = Math.round((H - blockH) / 2) - 10;

await sharp(background(W, H))
  .composite([
    { input: name.data, left: Math.round((W - name.info.width) / 2), top },
    { input: sub.data, left: Math.round((W - sub.info.width) / 2), top: top + name.info.height + gap },
  ])
  .png()
  .toFile("public/og-image.png");

// Apple touch icon: same look, "JG" monogram with a red dot. iOS rounds the corners itself.
const S = 180;
const mono = await text(
  `<span foreground="#ffffff" letter_spacing="-2000">JG<span foreground="${ACCENT}">.</span></span>`,
  "Segoe UI Black 74",
  boldFont,
);
await sharp(background(S, S))
  .composite([{ input: mono.data, left: Math.round((S - mono.info.width) / 2), top: Math.round((S - mono.info.height) / 2) }])
  .png()
  .toFile("public/apple-touch-icon.png");

console.log("Wrote public/og-image.png and public/apple-touch-icon.png");
