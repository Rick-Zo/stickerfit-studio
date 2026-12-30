import fs from "node:fs/promises";

const days = Number(process.argv[2] ?? 28);
if (!Number.isInteger(days) || days < 1 || days > 30) throw new Error("Choose a reporting window from 1 to 30 days.");
const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token, CREEM_API_KEY: creemKey } = process.env;
if (!account || !token) throw new Error("Run this command through scripts/load-env-run.sh with Cloudflare credentials.");
const config = JSON.parse(await fs.readFile("wrangler.jsonc", "utf8"));
const namespace = config.kv_namespaces?.find((item) => item.binding === "METRICS")?.id;
if (!namespace) throw new Error("METRICS namespace is not configured.");
const end = new Date();
const start = new Date(end.getTime() - days * 86400000);
const records = [];
let cursor = "";
do {
  const params = new URLSearchParams({ limit: "1000", prefix: "event:" });
  if (cursor) params.set("cursor", cursor);
  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/storage/kv/namespaces/${namespace}/keys?${params}`, { headers: { Authorization: `Bearer ${token}` } });
  const data = await response.json();
  if (!response.ok || !data.success) throw new Error(`Metrics read failed (${response.status}).`);
  for (const key of data.result) {
    const event = key.metadata;
    if (event?.environment === "production" && new Date(event.at) >= start && new Date(event.at) <= end) records.push(event);
  }
  cursor = data.result_info?.cursor ?? "";
} while (cursor);

const names = ["page_view", "calculator_used", "export_svg", "export_csv", "offer_view", "offer_impression", "offer_click", "product_view", "checkout_click"];
function summary(events) {
  return Object.fromEntries(names.map((name) => [name, new Set(events.filter((event) => event.name === name).map((event) => event.session)).size]));
}
const sources = [...new Set(records.map((event) => event.source))].sort();
const pages = [...new Set(records.map((event) => event.page))].sort();
const landings = [...new Set(records.map((event) => event.landing))].sort();
const report = { window_start_utc: start.toISOString(), window_end_utc: end.toISOString(),
  consented_sessions_by_event: summary(records),
  by_source: Object.fromEntries(sources.map((source) => [source, summary(records.filter((event) => event.source === source))])),
  by_page: Object.fromEntries(pages.map((page) => [page, summary(records.filter((event) => event.page === page))])),
  by_landing_page: Object.fromEntries(landings.map((page) => [page, summary(records.filter((event) => event.landing === page))])),
  limitations: [
    "Only consented production events are counted. Preview and verification events are excluded.",
    "A session is one browser tab. by_page uses the event page. by_landing_page uses the first consented page.",
    "Legacy offer_view mixes exposure and clicks. Keep it separate from offer_impression (30% visible) and offer_click (preview link).",
    "Checkout clicks are separate from payments. Paid transactions are not attributed to individual browsing sessions.",
  ] };

if (creemKey) {
  const totals = { matching_transactions: 0, distinct_paid_orders: 0, refunded_transactions: 0, disputed_transactions: 0, currencies: {} };
  const orderIds = new Set();
  let page = 1;
  let next = true;
  while (next && page <= 100) {
    const params = new URLSearchParams({ product_id: "prod_4WT3FeNU0QTSD1HoqC0LJO", page_number: String(page), page_size: "100" });
    const response = await fetch(`https://api.creem.io/v1/transactions/search?${params}`, { headers: { "x-api-key": creemKey } });
    if (!response.ok) { report.creem = { available: false, status: response.status }; break; }
    const data = await response.json();
    if (!Array.isArray(data.items)) throw new Error("Unrecognized Creem transaction response; do not infer zero sales.");
    for (const transaction of data.items) {
      const at = new Date(transaction.created_at);
      if (!Number.isFinite(at.getTime()) || at < start || at > end || transaction.mode !== "prod") continue;
      totals.matching_transactions++;
      if (["paid", "partially_refunded"].includes(transaction.status)) orderIds.add(typeof transaction.order === "string" ? transaction.order : transaction.order?.id ?? transaction.id);
      if (["refunded", "partially_refunded"].includes(transaction.status)) totals.refunded_transactions++;
      if (transaction.status === "chargeback") totals.disputed_transactions++;
      const currency = transaction.currency;
      const bucket = totals.currencies[currency] ??= { buyer_paid: 0, refunds: 0 };
      bucket.buyer_paid += (Number(transaction.amount_paid) || 0) / 100;
      bucket.refunds += (Number(transaction.refunded_amount) || 0) / 100;
    }
    const nextPage = data.pagination?.next_page;
    next = nextPage !== undefined ? nextPage !== null : page < (data.pagination?.total_pages ?? page);
    page = typeof nextPage === "number" ? nextPage : page + 1;
    if (!next) { totals.distinct_paid_orders = orderIds.size; report.creem = { available: true, ...totals, note: "Buyer-paid amounts can include tax and exclude neither processing costs nor other business costs. No customer details are printed." }; }
  }
  if (next && page > 100) throw new Error("Creem pagination exceeded the report bound; report is incomplete.");
} else report.creem = { available: false, reason: "CREEM_API_KEY is not configured." };
console.log(JSON.stringify(report, null, 2));
