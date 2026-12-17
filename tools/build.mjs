// Regenera la portada, los filtros y la galería de index.html desde data/obras.json.
// Uso: node tools/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { applyToIndex, validate } from "../shared/obras-render.js";
const data = JSON.parse(readFileSync("data/obras.json", "utf8"));
const errors = validate(data);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
const html = readFileSync("index.html", "utf8");
const out = applyToIndex(html, data);
if (out !== html) writeFileSync("index.html", out);
console.log(out === html ? "index.html ya estaba al día." : `index.html actualizado (${data.obras.length} obras).`);
