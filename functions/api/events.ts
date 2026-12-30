type MetricsKV = { put(key: string, value: string, options: { expirationTtl: number; metadata: Record<string, string> }): Promise<void> };
type Context = { request: Request; env: { METRICS?: MetricsKV } };
// Cached clients can still send the original mixed offer_view event.
const names = new Set(["page_view", "calculator_used", "export_svg", "export_csv", "offer_view", "offer_impression", "offer_click", "product_view", "checkout_click"]);
const sources = new Set(["google", "bing", "pinterest", "youtube", "reddit", "facebook", "newsletter", "direct", "other"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const pagePath = /^\/(?:$|(?:calculators|guides|products)\/[a-z0-9-]*\/?$|(?:pricing|sticker-pricing-calculator|etsy-sticker-profit-calculator|about|privacy|terms|contact|refund-policy|thank-you)\/$)/;

export async function onRequest({ request, env }: Context) {
  const respond = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });
  if (request.method !== "POST") return respond(405);
  if (request.headers.get("origin") !== new URL(request.url).origin) return respond(403);
  if (request.headers.get("DNT") === "1" || request.headers.get("Sec-GPC") === "1") return respond(204);
  if (!env.METRICS) return respond(503);
  if (Number(request.headers.get("content-length")) > 2048 || !request.headers.get("content-type")?.startsWith("application/json")) return respond(400);
  let data;
  try { const raw = await request.text(); if (raw.length > 2048) return respond(400); data = JSON.parse(raw); }
  catch { return respond(400); }
  if (!data || data.consent !== true || !names.has(data.name) || !sources.has(data.source)
    || typeof data.session !== "string" || !uuid.test(data.session)
    || typeof data.page !== "string" || !pagePath.test(data.page) || data.page.length > 180
    || typeof data.landing !== "string" || !pagePath.test(data.landing) || data.landing.length > 180
    || typeof data.placement !== "string" || !/^[a-z_-]{1,40}$/.test(data.placement)) return respond(400);
  const at = new Date().toISOString();
  const metadata = { name: data.name, page: data.page, landing: data.landing, source: data.source,
    session: data.session, placement: data.placement, at,
    environment: request.headers.get("X-Stickerfit-Test") === "1" ? "verification"
      : ["sticker-fit.com", "www.sticker-fit.com"].includes(new URL(request.url).hostname) ? "production" : "preview" };
  try {
    // Raw URLs, referrers, IPs, artwork, names and calculator values are never written.
    await env.METRICS.put(`event:${at.slice(0, 10)}:${crypto.randomUUID()}`, "1", { expirationTtl: 30 * 86400, metadata });
    return respond(204);
  } catch { return respond(503); }
}
