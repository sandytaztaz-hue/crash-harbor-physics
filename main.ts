// Crash Harbor — make.fun dossier builder (Node 22, standard library only)
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const root = new URL(".", import.meta.url).pathname;
for (const dir of ["game", "screenshots"]) {
  const src = join(root, dir);
  if (existsSync(src)) cpSync(src, join(outDir, dir), { recursive: true });
}

const dossier = await buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("dossier bytes:", dossier.length);
