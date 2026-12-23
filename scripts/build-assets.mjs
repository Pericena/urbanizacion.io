// Genera la marca (SVG vectorial, texto convertido a trazados), la imagen Open Graph
// y las copias optimizadas de las fotografías. Los originales nunca se modifican.
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import sharp from "sharp";

const C = { main: "#46734D", soft: "#7EA67C", deep: "#477306", brown: "#594507", orange: "#F29422", white: "#FFFFFF", text: "#26352A", bg: "#F8FAF7" };
const BRANDING = "public/images/branding";
const GALLERY = "public/images/gallery";
fs.mkdirSync(BRANDING, { recursive: true });
fs.mkdirSync(GALLERY, { recursive: true });

const font = (file) => {
  const b = fs.readFileSync(path.join("node_modules/@fontsource", file));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const serif = font("fraunces/files/fraunces-latin-600-normal.woff");
const sans = font("manrope/files/manrope-latin-700-normal.woff");

function text(f, str, x, y, size, fill, tracking = 0) {
  const d = f.getPath(str, x, y, size, { letterSpacing: tracking }).toPathData(2);
  return `<path fill="${fill}" d="${d}"/>`;
}
const width = (f, str, size, tracking = 0) => f.getAdvanceWidth(str, size, { letterSpacing: tracking });

// Isotipo "Amanecer en el camino" sobre una retícula de 120 x 120.
const ARCH = "M12 112V60C12 33.5 33.5 12 60 12s48 21.5 48 48v52Z";
function symbolColor({ arch = C.main, left = C.soft, right = C.deep, road = "#FBE3C2" } = {}) {
  return `<path fill="${arch}" d="${ARCH}"/><path fill="${C.orange}" d="M39 68a21 21 0 0 1 42 0Z"/><path fill="${left}" d="M12 72h43L32 112H12Z"/><path fill="${right}" d="M65 72h43v40H88Z"/><path fill="${road}" d="M55 72h10l23 40H32Z"/>`;
}
function symbolMono(fill) {
  const sky = "M12 68V60C12 33.5 33.5 12 60 12s48 21.5 48 48v8ZM39 68h42a21 21 0 0 0-42 0Z";
  return `<path fill="${fill}" fill-rule="evenodd" d="${sky}"/><path fill="${fill}" d="M12 73h42L31 112H12ZM66 73h42v39H89Z"/>`;
}

const svg = (w, h, body, title = "Urbanización La Esperanza") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

function horizontal(symbol, top, name) {
  const x = 126;
  const w = Math.ceil(x + Math.max(width(serif, "La Esperanza", 54), width(sans, "URBANIZACIÓN", 17, 0.24)) + 10);
  return svg(w, 120, `${symbol}${text(sans, "URBANIZACIÓN", x + 2, 43, 17, top, 0.24)}${text(serif, "La Esperanza", x, 97, 54, name)}`);
}
function vertical(symbol, top, name) {
  const wName = width(serif, "La Esperanza", 48);
  const wTop = width(sans, "URBANIZACIÓN", 16, 0.28) - 16 * 0.28;
  const w = Math.ceil(wName + 32);
  return svg(w, 236, `<g transform="translate(${(w - 120) / 2} 0)">${symbol}</g>${text(sans, "URBANIZACIÓN", (w - wTop) / 2, 150, 16, top, 0.28)}${text(serif, "La Esperanza", (w - wName) / 2, 208, 48, name)}`);
}
function reduced() {
  const w = Math.ceil(126 + width(serif, "La Esperanza", 52) + 8);
  return svg(w, 120, `${symbolColor()}${text(serif, "La Esperanza", 126, 82, 52, C.text)}`);
}

const primary = horizontal(symbolColor(), C.main, C.text);
const files = {
  "logo.svg": primary,
  "logo-horizontal.svg": primary,
  "logo-vertical.svg": vertical(symbolColor(), C.main, C.text),
  "logo-reducido.svg": reduced(),
  "logo-white.svg": horizontal(symbolMono(C.white), C.white, C.white),
  "logo-dark.svg": horizontal(symbolMono(C.text), C.text, C.text),
  "logo-on-dark.svg": horizontal(symbolColor({ arch: C.soft, left: C.main, right: C.deep }), C.soft, C.white),
  "isotipo.svg": svg(120, 120, symbolColor()),
  "favicon.svg": svg(120, 120, `<g transform="translate(60 60) scale(1.16) translate(-60 -62)">${symbolColor()}</g>`),
};
for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(BRANDING, name), body);
fs.mkdirSync("src/app", { recursive: true });
fs.writeFileSync("src/app/icon.svg", files["favicon.svg"]);

// Iconos PNG para celulares (pantalla de inicio e instalación).
for (const [size, out] of [[180, "src/app/apple-icon.png"], [192, `${BRANDING}/icon-192.png`], [512, `${BRANDING}/icon-512.png`]]) {
  const mark = await sharp(Buffer.from(files["isotipo.svg"]), { density: 600 }).resize(Math.round(size * 0.78)).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: C.bg } }).composite([{ input: mark }]).png().toFile(out);
}

// Fotografías: copias WebP con nombres descriptivos.
const photos = [
  ["a43dac4f-a1e0-435a-a427-58b6fda42978.jfif", "aerea-entorno-urbano.webp"],
  ["bf6813a7-c263-4169-95a4-8fef21394d13.jfif", "aerea-caminos-y-lotes.webp"],
  ["2d652679-c9a2-47eb-bddd-692489963e93.jfif", "aerea-terreno-y-vecindario.webp"],
  ["12718b5f-5b0f-4b6e-9e09-df10467f6fc8.jfif", "aerea-panorama-accesos.webp"],
];
for (const [src, out] of photos) {
  if (fs.existsSync(src)) await sharp(src).webp({ quality: 80 }).toFile(path.join(GALLERY, out));
}

// Imagen para redes sociales (1200 x 630).
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3324" stop-opacity=".35"/><stop offset="1" stop-color="#1f3324" stop-opacity=".9"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`;
const logoPng = await sharp(Buffer.from(files["logo-white.svg"]), { density: 300 }).resize({ width: 760 }).png().toBuffer();
await sharp(path.join(GALLERY, "aerea-caminos-y-lotes.webp"))
  .resize(1200, 630, { fit: "cover" })
  .composite([{ input: Buffer.from(overlay) }, { input: logoPng, left: 70, top: 390 }])
  .webp({ quality: 84 })
  .toFile(path.join(BRANDING, "og-image.webp"));

// Hoja de revisión de la marca (solo para control visual).
if (process.argv[2]) {
  const rows = [["logo-horizontal.svg", C.white], ["logo-vertical.svg", C.white], ["logo-on-dark.svg", C.text], ["logo-white.svg", C.main], ["logo-dark.svg", C.white], ["isotipo.svg", C.white]];
  const tiles = [];
  for (const [i, [file, bg]] of rows.entries()) {
    const logo = await sharp(Buffer.from(files[file]), { density: 200 }).resize({ width: 520, height: 260, fit: "inside" }).png().toBuffer();
    tiles.push({ input: await sharp({ create: { width: 600, height: 320, channels: 4, background: bg } }).composite([{ input: logo }]).png().toBuffer(), left: (i % 2) * 600, top: Math.floor(i / 2) * 320 });
  }
  await sharp({ create: { width: 1200, height: 960, channels: 4, background: "#ddd" } }).composite(tiles).png().toFile(process.argv[2]);
}
console.log("Recursos generados.");
