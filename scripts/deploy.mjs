// Compila la web estática y la publica en la rama gh-pages (GitHub Pages).
import { execFileSync, execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const git = (args, cwd) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
const remote = git(["remote", "get-url", "origin"]);
const [, owner, repo] = remote.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
const base = `/${repo}`;
const url = `https://${owner.toLowerCase()}.github.io${base}`;

// Se conserva .next/dev: "npm run dev" puede estar abierto y en Windows no deja borrarla.
for (const name of fs.existsSync(".next") ? fs.readdirSync(".next") : []) {
  if (name !== "dev") fs.rmSync(path.join(".next", name), { recursive: true, force: true });
}
execSync("npx next build", { stdio: "inherit", env: { ...process.env, DEPLOY_PAGES: "1", NEXT_PUBLIC_BASE_PATH: base, NEXT_PUBLIC_SITE_URL: url } });
fs.writeFileSync("out/.nojekyll", "");

// Copias reducidas para que el celular no descargue las fotos grandes (ver src/lib/image-loader.ts).
for (const file of fs.readdirSync("out/images/gallery").filter((f) => f.endsWith(".webp"))) {
  const full = `out/images/gallery/${file}`;
  for (const size of [480, 828]) {
    await sharp(full).resize({ width: size, withoutEnlargement: true }).webp({ quality: 72 }).toFile(full.replace(/\.webp$/, `-${size}.webp`));
  }
}

// En Windows, Next guarda la precarga en subcarpetas; el navegador la pide con puntos.
for (const entry of fs.readdirSync("out", { recursive: true, withFileTypes: true })) {
  if (!entry.isDirectory() || !entry.name.startsWith("__next.")) continue;
  const dir = path.join(entry.parentPath, entry.name);
  for (const file of fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())) {
    const full = path.join(file.parentPath, file.name);
    fs.copyFileSync(full, path.join(entry.parentPath, `${entry.name}.${path.relative(dir, full).split(path.sep).join(".")}`));
  }
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pages-"));
fs.cpSync("out", tmp, { recursive: true });
git(["init", "-b", "gh-pages"], tmp);
git(["config", "user.name", git(["config", "user.name"])], tmp);
git(["config", "user.email", git(["config", "user.email"])], tmp);
git(["add", "-A"], tmp);
git(["commit", "-m", "Publicar sitio"], tmp);
git(["push", "--force", remote, "gh-pages"], tmp);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Publicado: ${url}/`);
