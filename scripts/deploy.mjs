// Compila la web estática y la publica en la rama gh-pages (GitHub Pages).
import { execFileSync, execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const git = (args, cwd) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
const remote = git(["remote", "get-url", "origin"]);
const [, owner, repo] = remote.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
const base = `/${repo}`;
const url = `https://${owner.toLowerCase()}.github.io${base}`;

fs.rmSync(".next", { recursive: true, force: true });
execSync("npx next build", { stdio: "inherit", env: { ...process.env, DEPLOY_PAGES: "1", NEXT_PUBLIC_BASE_PATH: base, NEXT_PUBLIC_SITE_URL: url } });
fs.writeFileSync("out/.nojekyll", "");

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
