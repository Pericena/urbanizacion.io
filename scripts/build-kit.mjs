// Kit de marca para compartir (carpeta branding-kit/). Usa los mismos trazos que la web.
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import sharp from "sharp";

const C = { main: "#46734D", soft: "#7EA67C", deep: "#477306", brown: "#594507", orange: "#F29422", sand: "#FBE3C2", ink: "#26352A", bg: "#F8FAF7", muted: "#647067", white: "#FFFFFF", black: "#000000" };
const OUT = "branding-kit";
const URL_WEB = "pericena.github.io/urbanizacion.io";
for (const d of ["logos-png", "logos-svg", "redes"]) fs.mkdirSync(path.join(OUT, d), { recursive: true });

const font = (f) => {
  const b = fs.readFileSync(path.join("node_modules/@fontsource", f));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const serif = font("fraunces/files/fraunces-latin-600-normal.woff");
const sans = font("manrope/files/manrope-latin-700-normal.woff");
const body = font("manrope/files/manrope-latin-400-normal.woff");

const width = (f, s, size, t = 0) => f.getAdvanceWidth(s, size, { letterSpacing: t }) - size * t;
function text(f, s, x, y, size, fill, { t = 0, center = false, cls = "" } = {}) {
  const left = center ? x - width(f, s, size, t) / 2 : x;
  return `<path ${cls ? `class="${cls}" ` : ""}fill="${fill}" d="${f.getPath(s, left, y, size, { letterSpacing: t }).toPathData(2)}"/>`;
}
const svg = (w, h, content) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${content}</svg>`;

// Símbolo (retícula 120 x 120)
const ARCH = "M12 112V60C12 33.5 33.5 12 60 12s48 21.5 48 48v52Z";
const color = (p) =>
  `<path class="arch" fill="${p.arch}" d="${ARCH}"/><path fill="${C.orange}" d="M39 68a21 21 0 0 1 42 0Z"/><path class="left" fill="${p.left}" d="M12 72h43L32 112H12Z"/><path class="right" fill="${p.right}" d="M65 72h43v40H88Z"/><path fill="${C.sand}" d="M55 72h10l23 40H32Z"/>`;
const mono = (fill) =>
  `<path fill="${fill}" fill-rule="evenodd" d="M12 68V60C12 33.5 33.5 12 60 12s48 21.5 48 48v8ZM39 68h42a21 21 0 0 0-42 0Z"/><path fill="${fill}" d="M12 73h42L31 112H12ZM66 73h42v39H89Z"/>`;

const THEMES = {
  "fondo-claro": { symbol: color({ arch: C.main, left: C.soft, right: C.deep }), top: C.main, name: C.ink, bg: C.white },
  "fondo-oscuro": { symbol: color({ arch: C.soft, left: C.main, right: C.deep }), top: C.soft, name: C.white, bg: "#111111" },
  blanco: { symbol: mono(C.white), top: C.white, name: C.white, bg: C.main },
  negro: { symbol: mono(C.black), top: C.black, name: C.black, bg: C.white },
};

// Composiciones. Devuelven { w, h, content }.
const LAYOUTS = {
  horizontal({ symbol, top, name }) {
    const w = Math.ceil(126 + Math.max(width(serif, "La Esperanza", 54), width(sans, "URBANIZACIÓN", 17, 0.24)) + 12);
    return { w, h: 124, content: symbol + text(sans, "URBANIZACIÓN", 128, 43, 17, top, { t: 0.24, cls: "top" }) + text(serif, "La Esperanza", 126, 97, 54, name, { cls: "name" }) };
  },
  vertical({ symbol, top, name }) {
    const w = Math.ceil(width(serif, "La Esperanza", 48) + 32);
    return { w, h: 232, content: `<g transform="translate(${(w - 120) / 2} 0)">${symbol}</g>` + text(sans, "URBANIZACIÓN", w / 2, 150, 16, top, { t: 0.28, center: true, cls: "top" }) + text(serif, "La Esperanza", w / 2, 208, 48, name, { center: true, cls: "name" }) };
  },
  isotipo({ symbol }) {
    return { w: 120, h: 124, content: symbol };
  },
};
const lockup = (layout, theme) => LAYOUTS[layout](THEMES[theme]);
/** Coloca una composición centrada en (cx, cy) con el ancho indicado. */
function place(l, cx, cy, targetW) {
  const k = targetW / l.w;
  return `<g transform="translate(${cx - targetW / 2} ${cy - (l.h * k) / 2}) scale(${k})">${l.content}</g>`;
}
const png = (markup, file) => sharp(Buffer.from(markup)).png().toFile(path.join(OUT, file));

// 1. Logos: SVG + PNG transparente de 2000 px
for (const layout of Object.keys(LAYOUTS)) {
  for (const theme of Object.keys(THEMES)) {
    const l = lockup(layout, theme);
    const base = `la-esperanza-${layout}-${theme}`;
    fs.writeFileSync(path.join(OUT, "logos-svg", `${base}.svg`), svg(l.w, l.h, l.content));
    const W = layout === "isotipo" ? 1200 : 2000;
    await png(svg(W, Math.round((W * l.h) / l.w), place(l, W / 2, (W * l.h) / l.w / 2, W)), `logos-png/${base}.png`);
  }
}
// SVG que cambia solo entre modo claro y oscuro
const a = lockup("horizontal", "fondo-claro");
const style = `<style>@media (prefers-color-scheme: dark){.name{fill:${C.white}}.top{fill:${C.soft}}.arch{fill:${C.soft}}.left{fill:${C.main}}}</style>`;
fs.writeFileSync(path.join(OUT, "logos-svg", "la-esperanza-adaptable.svg"), svg(a.w, a.h, style + a.content));

// 2. Redes sociales
const tagline = "Un lugar para echar raíces";
for (const [suffix, theme, bg, fg] of [["claro", "fondo-claro", C.bg, C.ink], ["oscuro", "fondo-oscuro", "#111111", C.white], ["verde", "blanco", C.main, C.white]]) {
  await png(svg(1080, 1080, `<rect width="1080" height="1080" fill="${bg}"/>` + place(lockup("vertical", theme), 540, 540, 680)), `redes/perfil-${suffix}.png`);
  await png(svg(1640, 624, `<rect width="1640" height="624" fill="${bg}"/>` + place(lockup("horizontal", theme), 820, 280, 1000) + text(body, tagline, 820, 500, 40, fg, { center: true })), `redes/portada-${suffix}.png`);
}
const PHOTO = "public/images/gallery/aerea-caminos-y-lotes.webp";
for (const [file, W, H, logoY] of [["publicacion-cuadrada.png", 1080, 1080, 700], ["historia-vertical.png", 1080, 1920, 1350]]) {
  const overlay = svg(W, H, `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.3" stop-color="#14221a" stop-opacity="0.05"/><stop offset="0.95" stop-color="#14221a" stop-opacity="0.95"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>` +
    place(lockup("vertical", "blanco"), W / 2, logoY, 620) + text(body, tagline, W / 2, logoY + 250, 42, C.white, { center: true }) + text(sans, URL_WEB, W / 2, H - 60, 28, C.orange, { center: true }));
  await sharp(PHOTO).resize(W, H, { fit: "cover" }).composite([{ input: Buffer.from(overlay) }]).png().toFile(path.join(OUT, "redes", file));
}

// 3. Tablero de marca: una sola imagen para compartir
const title = (s, y) => text(serif, s, 80, y, 40, C.ink);
const card = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="${fill}" stroke="#E5EAE4" stroke-width="2"/>`;
let b = `<rect width="1600" height="2300" fill="${C.bg}"/>` + text(sans, "MANUAL DE MARCA", 80, 90, 22, C.main, { t: 0.24 }) + text(serif, "Urbanización La Esperanza", 80, 165, 64, C.ink) + text(body, "Amanecer en el camino: arco (hogar), sol (esperanza), camino y campos (terrenos).", 80, 215, 26, C.muted);
b += title("Logotipo según el fondo", 310);
[["fondo-claro", C.white, "Fondo blanco"], ["fondo-oscuro", "#111111", "Fondo negro"], ["blanco", C.main, "Fondo de color o foto"], ["negro", C.white, "Una sola tinta"]].forEach(([theme, fill, label], i) => {
  const x = 80 + (i % 2) * 730, y = 345 + Math.floor(i / 2) * 300;
  b += card(x, y, 710, 240, fill) + place(lockup("horizontal", theme), x + 355, y + 120, 520) + text(body, label, x, y + 275, 22, C.muted);
});
b += title("Versiones", 1020) + card(80, 1055, 710, 360, C.white) + place(lockup("vertical", "fondo-claro"), 435, 1235, 330) + card(810, 1055, 710, 360, C.white) + place(lockup("isotipo", "fondo-claro"), 1165, 1235, 230);
b += title("Colores", 1510);
[["Verde principal", C.main], ["Verde secundario", C.soft], ["Verde profundo", C.deep], ["Marrón", C.brown], ["Naranja", C.orange], ["Arena", C.sand]].forEach(([n, hex], i) => {
  const x = 80 + i * 242;
  b += `<rect x="${x}" y="1545" width="228" height="170" rx="24" fill="${hex}"/>` + text(sans, n, x, 1750, 20, C.ink) + text(body, hex, x, 1780, 20, C.muted);
});
b += title("Tipografías", 1885);
for (const [x, f, name, use] of [[80, serif, "Fraunces", "Títulos · 600"], [830, body, "Manrope", "Texto y cifras · 400 / 700"]]) {
  b += text(f, "Aa", x, 2030, 120, C.main) + text(f, name, x + 220, 1975, 48, C.ink) + text(body, use, x + 220, 2015, 24, C.muted) +
    text(f, "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ", x, 2095, 30, C.ink) + text(f, "abcdefghijklmnñopqrstuvwxyz", x, 2140, 30, C.ink) + text(f, "0123456789  m²  áéíóú", x, 2185, 30, C.ink);
}
b += text(body, `No deformar, girar ni cambiar colores. Margen libre: un cuarto del símbolo. ${URL_WEB}`, 80, 2260, 22, C.muted);
await png(svg(1600, 2300, b), "tablero-de-marca.png");

fs.writeFileSync(path.join(OUT, "LEEME.txt"), `KIT DE MARCA - URBANIZACIÓN LA ESPERANZA

tablero-de-marca.png   Resumen de la marca en una imagen.
logos-png/             Logos con fondo transparente.
logos-svg/             Logos vectoriales (imprenta y diseño).
redes/                 Perfil, portada, publicación e historia.

Qué versión usar:
  fondo blanco o claro  -> ...-fondo-claro
  fondo negro u oscuro  -> ...-fondo-oscuro
  sobre foto o color    -> ...-blanco
  impresión a una tinta -> ...-negro
  la-esperanza-adaptable.svg cambia solo según el modo claro u oscuro del equipo.

Tipografías: Fraunces y Manrope (gratuitas, licencia SIL OFL).
`, "utf8");
console.log("Kit generado en", OUT);
