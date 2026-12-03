// News Image — 3 December 2026 — make.fun entry.
// The entry image is stored as base64 text parts (entry-part-N.b64) beside
// this file, because the hand-in travels as text. At run time the parts are
// joined in numeric order, decoded, verified against a pinned SHA-256, and
// written to /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png).
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const PART_COUNT = 4;
const EXPECTED_SHA256 = "876b3f4fa923f6d0786ef7deeabbfb97aa73483246e6d5ed8480745bd9363cf9";

let b64 = "";
for (let i = 1; i <= PART_COUNT; i++) {
  b64 += readFileSync(join(HERE, `entry-part-${i}.b64`), "utf8").trim();
}
const bytes = Buffer.from(b64, "base64");
const digest = createHash("sha256").update(bytes).digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`entry.png sha256 mismatch: got ${digest}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), bytes);
