import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = process.cwd();
const distDir = join(root, "dist");
const releaseDir = join(root, "release");
const packageDir = join(releaseDir, "sga-scheme-matching-tool-v1.0.0");
const htmlOut = join(packageDir, "SGA Scheme-Matching Tool.html");
const readmeOut = join(packageDir, "README-FIRST.txt");
const zipOut = join(releaseDir, "sga-scheme-matching-tool-v1.0.0.zip");

function assetPath(assetRef) {
  const normalized = assetRef.replace(/^\.\//, "").replace(/^\//, "");
  return join(distDir, normalized);
}

if (!existsSync(join(distDir, "index.html"))) {
  throw new Error("dist/index.html not found. Run npm run build first.");
}

rmSync(packageDir, { force: true, recursive: true });
mkdirSync(packageDir, { recursive: true });

let html = readFileSync(join(distDir, "index.html"), "utf8");

html = html.replace(
  /<link rel="stylesheet" crossorigin href="([^"]+)">/g,
  (_match, href) => `<style>\n${readFileSync(assetPath(href), "utf8")}\n</style>`,
);

html = html.replace(
  /<script type="module" crossorigin src="([^"]+)"><\/script>/g,
  (_match, src) => `<script type="module">\n${readFileSync(assetPath(src), "utf8")}\n</script>`,
);

html = html.replace(
  "</head>",
  "  <!-- Single-file offline release: all JavaScript and CSS are embedded. -->\n  </head>",
);

writeFileSync(htmlOut, html);

writeFileSync(
  readmeOut,
  [
    "SGA Scheme-Matching Decision Support Tool",
    "",
    "How to open:",
    "1. Unzip this folder.",
    "2. Double-click \"SGA Scheme-Matching Tool.html\".",
    "3. It will open in your normal web browser.",
    "",
    "No installation, terminal commands, login, backend, database, or internet connection is required.",
    "",
    "Privacy:",
    "Do not enter NRIC, full name, exact address, biometric data, or unnecessary identifiers.",
    "This MVP keeps senior profile data in the browser page only and does not store or transmit it.",
    "",
    "Important:",
    "This MVP is a decision-support prototype. It does not make final eligibility decisions.",
    "",
  ].join("\n"),
);

rmSync(zipOut, { force: true });
mkdirSync(dirname(zipOut), { recursive: true });
execFileSync("zip", ["-j", "-q", zipOut, htmlOut, readmeOut]);

console.log(`Wrote ${resolve(htmlOut)}`);
console.log(`Wrote ${resolve(zipOut)}`);
