// Every sentence on the site must stand word for word in the approved copy. docs/ is private, so a fresh clone skips this.
import { existsSync, readFileSync } from "node:fs";

if (!existsSync("docs/COPY.md")) { console.log("copy: docs/COPY.md is not here, skipped"); process.exit(0); }
const plain = (s) => s.replace(/[*|]/g, " ").replace(/’/g, "'").replace(/‑/g, "-").replace(/\s+/g, " ").toLowerCase();
const approved = plain(readFileSync("docs/COPY.md", "utf8"));
const source = readFileSync("content/copy.ts", "utf8").replace(/^import.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
const lines = [...source.matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((s) => s.includes(" "));
const odd = lines.filter((s) => !approved.includes(plain(s)));
if (odd.length) { console.error("Not in the approved copy:\n- " + odd.join("\n- ")); process.exit(1); }
console.log(`copy: ${lines.length} lines match docs/COPY.md`);
