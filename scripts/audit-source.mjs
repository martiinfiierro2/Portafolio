import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, extname, resolve, relative } from "node:path";
import { projects } from "../src/data/projects.js";
// Al leer estos datos, language.js apunta los textos a los que les falta el español o el inglés.
import "../src/data/texts.js";
import "../src/data/about.js";
import "../src/data/contact.js";
import { missingTranslations } from "../src/lib/language.js";

const root = resolve("src");
const visited = new Set();
const missing = [];
const publicRoot = resolve("public");
const publicAssets = new Set();
const fonts = new Set();
function visit(file) {
  if (visited.has(file)) return;
  visited.add(file);
  const source = readFileSync(file, "utf8");
  for (const [, asset] of source.matchAll(/["'(]\/([^"'()\s]+\.(?:png|svg|webm|pdf))/g)) {
    if (!asset.includes("${")) publicAssets.add(resolve(publicRoot, asset));
  }
  if (extname(file) === ".css") {
    for (const [, font] of source.matchAll(/url\(["']?(\.[^"')]+\.(?:ttf|woff2?))["']?\)/g)) {
      fonts.add(resolve(dirname(file), font));
    }
  }
  const pattern = extname(file) === ".css" ? /@import\s+["'](\.[^"']+)["']/g : /import\s+(?:[^;]*?\sfrom\s*)?["'](\.[^"']+)["']/g;
  for (const [, specifier] of source.matchAll(pattern)) {
    const target = resolve(dirname(file), specifier);
    const match = [target, `${target}.jsx`, `${target}.js`, `${target}.css`].find(existsSync);
    if (!match) missing.push(`${relative(root, file)} → ${specifier}`);
    else if (/\.(jsx?|css)$/.test(match)) visit(match);
  }
}
function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}
visit(resolve(root, "main.jsx"));
const unused = files(root).filter(file => /\.(jsx?|css)$/.test(file) && !visited.has(file)).map(file => relative(root, file));
// Cover URLs are constructed from each slug in ProjectCover.
for (const project of projects) publicAssets.add(resolve(publicRoot, "projects", project.slug, "cover.png"));
for (const [, asset] of readFileSync("index.html", "utf8").matchAll(/["']\/([^"']+\.(?:svg|png|js))["']/g)) {
  publicAssets.add(resolve(publicRoot, asset));
}
for (const asset of [...publicAssets, ...fonts]) {
  if (!existsSync(asset)) missing.push(relative(process.cwd(), asset));
}
const unusedAssets = files(publicRoot).filter(file => !publicAssets.has(file)).map(file => relative(publicRoot, file));
console.log(JSON.stringify({ reachable: visited.size, unused, missing, publicAssets: publicAssets.size, fonts: fonts.size, unusedAssets, missingTranslations }, null, 2));
if (missing.length || unused.length || unusedAssets.length || missingTranslations.length) process.exitCode = 1;
