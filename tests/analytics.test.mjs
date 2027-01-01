import assert from "node:assert/strict";
import test from "node:test";
import { acceptedBooking, syncAnalytics, trackTattooEvent } from "../src/lib/analytics.ts";

test("consent gates GTM and reusing a Next.js path does not duplicate page views", () => {
  const page = "https://www.amaxtattoo.com/";
  const scripts = [];
  globalThis.window = {};
  globalThis.document = {
    getElementById: (id) => scripts.find((s) => s.id === id),
    createElement: () => ({}),
    head: { appendChild: (el) => scripts.push(el) },
  };
  try {
    syncAnalytics(false, page);
    trackTattooEvent("phone_click");
    assert.equal(window.dataLayer, undefined);
    assert.equal(scripts.length, 0);

    syncAnalytics(true, page);
    syncAnalytics(true, page);
    trackTattooEvent("phone_click");
    syncAnalytics(true, `${page}contact`);
    trackTattooEvent("email_click");
    syncAnalytics(false, page);
    trackTattooEvent("form_start");
    syncAnalytics(true, `${page}contact`);
    assert.equal(scripts.length, 1);
    const events = window.dataLayer.filter((v) => v.event && v.event !== "gtm.js");
    assert.deepEqual(events.map(({ event }) => event), [
      "page_view", "phone_click", "page_view", "email_click", "page_view",
    ]);
    assert.equal(events[2].page_referrer, page);
    assert.equal(events.at(-1).page_referrer, "");
    assert.ok(events.every((v) => Object.keys(v).every((k) => ["event", "page_location", "page_referrer"].includes(k))));
  } finally {
    syncAnalytics(false, page);
    delete globalThis.document;
    delete globalThis.window;
  }
});

test("late receipt survives navigation and a temporary error, never resubmits and counts once", async (t) => {
  const id = crypto.randomUUID();
  const callbacks = [];
  const storage = {
    getItem(key) { return this[key] ?? null; },
    setItem(key, value) { this[key] = value; },
    removeItem(key) { delete this[key]; },
  };
  globalThis.window = { localStorage: storage };
  globalThis.document = { getElementById: () => ({}) };
  t.mock.method(globalThis, "setTimeout", (fn) => {
    callbacks.push(fn);
    return callbacks.length;
  });
  const calls = [];
  const results = [new Response(null, { status: 503 }), Response.json({ received: false }), Response.json({ received: true })];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push([url, options.method, options.headers["Idempotency-Key"]]);
    return results.shift();
  });
  const leads = () => window.dataLayer.filter((event) => event.event === "generate_lead");
  try {
    syncAnalytics(true, "https://www.amaxtattoo.com/");
    acceptedBooking(id, false);
    syncAnalytics(true, "https://www.amaxtattoo.com/thank-you");
    await callbacks[0]();
    await callbacks[1]();
    assert.equal(leads().length, 0);
    await callbacks[2]();
    await callbacks[2]();
    acceptedBooking(id, true);
    syncAnalytics(true, "https://www.amaxtattoo.com/contact");
    assert.equal(leads().length, 1);
    assert.deepEqual(calls.map(([, ...rest]) => rest), Array(3).fill(["GET", id]));
    assert.ok(calls.every(([url]) => /^\/api\/booking\?check=[0-9a-f-]{36}$/.test(url)));
    assert.equal(new Set(calls.map(([url]) => url)).size, 3);
    assert.equal(JSON.stringify(window.dataLayer).includes(id), false);
    assert.equal(Object.keys(storage).some((key) => key.includes(id)), false);
    acceptedBooking(crypto.randomUUID(), false);
    syncAnalytics(false, null);
    await callbacks[3]();
    assert.equal(calls.length, 3);
    assert.equal(leads().length, 1);
  } finally {
    syncAnalytics(false, null);
    delete globalThis.window;
    delete globalThis.document;
  }
});
