#!/usr/bin/env node
// Monte la version du projet (package.json), ajoute une entrée dans CHANGELOG.md,
// commite ces deux fichiers et pose un tag git vX.Y.Z. Ne pousse rien.
//
// Usage :
//   pnpm release:patch "Correction du texte de la page tarifs"
//   pnpm release:minor "Nouvelle page bassin de Pertuis"
//   pnpm release:major "Refonte complète du site"
//   Ajouter --dry-run pour voir le résultat sans rien écrire.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkgPath = join(root, "package.json");
const changelogPath = join(root, "CHANGELOG.md");

const LEVELS = ["major", "minor", "patch"];
const LABELS = { major: "majeure", minor: "mineure", patch: "corrective" };

const args = process.argv.slice(2).filter((a) => a !== "--");
const dryRun = args.includes("--dry-run");
const [level, ...rest] = args.filter((a) => a !== "--dry-run");
const summary = rest.join(" ").trim();

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function git(...gitArgs) {
  return execFileSync("git", gitArgs, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

if (!LEVELS.includes(level)) {
  fail(`Niveau attendu : ${LEVELS.join(", ")}. Exemple : pnpm release:patch "Correction du footer"`);
}
if (!summary) {
  fail("Ajoute une phrase qui résume la version. Exemple : pnpm release:minor \"Page aquaversaire en anglais\"");
}

const dirty = git("status", "--porcelain");
if (dirty && !dryRun) {
  fail("Des modifications ne sont pas commitées. Commite ton travail avant de sortir une version.");
}

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const current = pkg.version.split(".").map(Number);
if (current.length !== 3 || current.some(Number.isNaN)) {
  fail(`Version actuelle illisible dans package.json : ${pkg.version}`);
}

let [major, minor, patch] = current;
if (level === "major") [major, minor, patch] = [major + 1, 0, 0];
if (level === "minor") [minor, patch] = [minor + 1, 0];
if (level === "patch") patch += 1;
const next = `${major}.${minor}.${patch}`;
const tag = `v${next}`;

if (git("tag", "--list", tag)) {
  fail(`Le tag ${tag} existe déjà.`);
}

// Commits depuis le dernier tag de version, pour le détail du changelog.
let lastTag = "";
try {
  lastTag = git("describe", "--tags", "--abbrev=0", "--match", "v[0-9]*");
} catch {
  // Aucun tag : on ne liste pas tout l'historique.
}
const commits = lastTag
  ? git("log", `${lastTag}..HEAD`, "--no-merges", "--format=%s")
      .split("\n")
      .filter(Boolean)
  : [];

const date = new Date().toISOString().slice(0, 10);
const entry = [
  `## [${next}] - ${date}`,
  "",
  `Version ${LABELS[level]} : ${summary}`,
  ...(commits.length ? ["", ...commits.map((c) => `- ${c}`)] : []),
  "",
].join("\n");

const header = "# Changelog\n\nToutes les versions du site Maître-Baigneur.\n\n";
const previous = existsSync(changelogPath)
  ? readFileSync(changelogPath, "utf8").replace(/^# Changelog\n[\s\S]*?(?=## \[|$)/, "")
  : "";
const changelog = header + entry + (previous ? "\n" + previous : "");

if (dryRun) {
  console.log(`\n${pkg.version} → ${next} (${LABELS[level]})\n\n${entry}`);
  process.exit(0);
}

pkg.version = next;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
writeFileSync(changelogPath, changelog);

git("add", "package.json", "CHANGELOG.md");
git("commit", "-m", `Version ${next} : ${summary}`);
git("tag", "-a", tag, "-m", `Version ${next} : ${summary}`);

console.log(`\n✔ Version ${next} (${LABELS[level]}) commitée et taguée ${tag}.`);
console.log("  Pour publier : git push && git push --tags\n");
