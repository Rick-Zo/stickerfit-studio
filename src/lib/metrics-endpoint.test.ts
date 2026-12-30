import { expect, it, vi } from "vitest";
import { onRequest } from "../../functions/api/events";

const payload = { name: "calculator_used", page: "/", landing: "/sticker-pricing-calculator/", source: "google",
  session: "00000000-0000-4000-8000-000000000001", placement: "planner", consent: true };
function request(body: unknown = payload, origin = "https://sticker-fit.com", extra = {}) {
  return new Request("https://sticker-fit.com/api/events", { method: "POST", headers: { Origin: origin, "Content-Type": "application/json", ...extra }, body: JSON.stringify(body) });
}

it("stores only allowlisted event metadata with a thirty-day expiry", async () => {
  const put = vi.fn().mockResolvedValue(undefined);
  const response = await onRequest({ request: request({ ...payload, email: "must-not-store@example.com", costs: 999 }), env: { METRICS: { put } } });
  expect(response.status).toBe(204);
  const [key, value, options] = put.mock.calls[0];
  expect(key).toMatch(/^event:\d{4}-\d{2}-\d{2}:/);
  expect(value).toBe("1");
  expect(options.expirationTtl).toBe(2592000);
  expect(options.metadata).not.toHaveProperty("email");
  expect(options.metadata).not.toHaveProperty("costs");
});

it("accepts separate workbook events and keeps legacy clients compatible", async () => {
  const put = vi.fn().mockResolvedValue(undefined);
  for (const name of ["offer_impression", "offer_click", "offer_view"]) {
    const event = { ...payload, name, page: "/sticker-pricing-calculator/", placement: "pricing_result" };
    const response = await onRequest({ request: request(event), env: { METRICS: { put } } });
    expect(response.status).toBe(204);
    expect(put.mock.lastCall?.[2].metadata).toMatchObject({ name, page: event.page, placement: event.placement });
  }
  expect(put).toHaveBeenCalledTimes(3);
});

it("keeps marked workbook events out of production even on the live hostname", async () => {
  const put = vi.fn().mockResolvedValue(undefined);
  for (const name of ["offer_impression", "offer_click"]) {
    const event = { ...payload, name, page: "/sticker-pricing-calculator/", placement: "pricing_result" };
    const marked = request(event, "https://sticker-fit.com", { "X-Stickerfit-Test": "1" });
    const response = await onRequest({ request: marked, env: { METRICS: { put } } });
    expect(response.status).toBe(204);
    expect(put.mock.lastCall?.[2].metadata).toMatchObject({ name, environment: "verification" });
  }
  expect(put).toHaveBeenCalledTimes(2);
});

it("rejects cross-origin, missing-consent and query-bearing submissions", async () => {
  const put = vi.fn();
  const env = { METRICS: { put } };
  expect((await onRequest({ request: request(payload, "https://other.example"), env })).status).toBe(403);
  expect((await onRequest({ request: request({ ...payload, consent: false }), env })).status).toBe(400);
  expect((await onRequest({ request: request({ ...payload, page: "/?email=private" }), env })).status).toBe(400);
  expect((await onRequest({ request: request({ ...payload, name: "purchase" }), env })).status).toBe(400);
  expect(put).not.toHaveBeenCalled();
});

it("honors privacy signals and fails safely when metrics storage is unavailable", async () => {
  const put = vi.fn();
  for (const signal of ["DNT", "Sec-GPC"]) {
    const blocked = request({ ...payload, name: "offer_click" }, "https://sticker-fit.com", { [signal]: "1" });
    expect((await onRequest({ request: blocked, env: { METRICS: { put } } })).status).toBe(204);
  }
  expect(put).not.toHaveBeenCalled();
  expect((await onRequest({ request: request(), env: {} })).status).toBe(503);
  expect((await onRequest({ request: request(), env: { METRICS: { put: vi.fn().mockRejectedValue(new Error("quota")) } } })).status).toBe(503);
});
