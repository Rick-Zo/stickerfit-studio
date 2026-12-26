import fs from "node:fs/promises";

const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
if (!account || !token) throw new Error("Cloudflare credentials are required through scripts/load-env-run.sh.");
const base = `https://api.cloudflare.com/client/v4/accounts/${account}/storage/kv/namespaces`;
const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers });
  const data = await response.json();
  if (!response.ok || !data.success) throw new Error(`Cloudflare namespace request failed (${response.status}).`);
  return data.result;
}
const title = "stickerfit-usage-metrics";
const existing = await request(base);
let namespace = existing.find((item) => item.title === title);
const created = !namespace;
if (!namespace) namespace = await request(base, { method: "POST", body: JSON.stringify({ title }) });
const config = JSON.parse(await fs.readFile("wrangler.jsonc", "utf8"));
config.compatibility_date ??= "2026-05-01";
config.kv_namespaces = [...(config.kv_namespaces ?? []).filter((item) => item.binding !== "METRICS"), { binding: "METRICS", id: namespace.id }];
await fs.writeFile("wrangler.jsonc", `${JSON.stringify(config, null, 2)}\n`);
console.log(JSON.stringify({ namespace: title, created, binding: "METRICS", retention_days: 30 }));
