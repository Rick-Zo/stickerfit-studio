import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

if (process.env.NEXT_PUBLIC_SITE_URL !== "https://sticker-fit.com") throw new Error("Production releases require NEXT_PUBLIC_SITE_URL=https://sticker-fit.com.");
const checkout = process.env.NEXT_PUBLIC_CREEM_STARTER_PACK_URL;
if (!checkout || new URL(checkout).hostname !== "creem.io" || !new URL(checkout).pathname.endsWith("prod_4WT3FeNU0QTSD1HoqC0LJO")) throw new Error("Verify the existing Starter Pack checkout URL before releasing.");
const hash = crypto.createHash("sha256");
async function add(target) {
  const stat = await fs.stat(target);
  if (stat.isDirectory()) { for (const name of (await fs.readdir(target)).sort()) await add(path.join(target, name)); }
  else { hash.update(target); hash.update(await fs.readFile(target)); }
}
for (const target of ["src", "functions", "public", "next.config.ts", "wrangler.jsonc", "package.json"]) await add(target);
const manifest = { version: "2026-12-30-offer-metrics-1", built_at: new Date().toISOString(), source_sha256: hash.digest("hex"),
  site: "https://sticker-fit.com" };
await fs.writeFile("out/release.json", `${JSON.stringify(manifest, null, 2)}\n`);
console.log(JSON.stringify({ version: manifest.version, source_sha256: manifest.source_sha256 }));
