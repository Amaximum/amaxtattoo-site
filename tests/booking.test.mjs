import assert from "node:assert/strict";
import test from "node:test";
import { validateBooking } from "../src/lib/booking-validation.ts";
import { portfolio } from "../src/content/portfolio.ts";
import { checkBookingReceipt, deliverBooking } from "../src/lib/booking-delivery.ts";
import { ImapFlow } from "imapflow";
import nodemailer from "nodemailer";

const now = new Date("2026-07-02T02:00:00Z");
const request = {
  name: "Sample Client",
  email: "example@example.test",
  city: "Aurora",
  serviceType: "cover-up-tattoos",
  details: "A small flower on my arm",
};

test("an enquiry needs neither a street address nor a reserved time", () => {
  const result = validateBooking(request, now);
  assert.ok(result.ok);
  assert.equal(result.data.mobileRequested, false);
  assert.equal(result.data.preferredDate, "");
});

test("preferred days are real, non-past dates in Toronto, not UTC", () => {
  const dated = (preferredDate) => validateBooking({ ...request, preferredDate }, now).ok;
  assert.equal(dated("2026-07-01"), true);
  assert.equal(dated("2026-06-30"), false);
  assert.equal(dated("2027-02-29"), false);
  assert.equal(dated("2028-02-29"), true);
});

test("a selected reference uses the studio photo number, not the local gallery index", () => {
  const selected = portfolio[14];
  const withReference = { ...request, photoNumber: String(selected.number) };
  for (const works of [[selected], portfolio]) {
    const result = validateBooking(withReference, now, works);
    assert.ok(result.ok);
    assert.equal(result.data.photoNumber, selected.number);
  }
  assert.ok(validateBooking({ ...request, photoNumber: "" }, now).ok);
});

test("unknown, malformed or substituted photo references cannot reach the mailer", () => {
  for (const photoNumber of ["0", "01", "1.0", "1\n", "999", "../image.jpg", 1, ["1"], null]) {
    assert.equal(validateBooking({ ...request, photoNumber }, now, portfolio).ok, false);
  }
  assert.equal(validateBooking({ ...request, photoNumber: "1" }, now, [portfolio[14]]).ok, false);
});

test("a delayed Inbox match needs a sync and is counted only once across concurrent submits and retries", async (t) => {
  const id = crypto.randomUUID();
  const address = "studio@example.test";
  const config = { host: "smtp.gmail.com", port: 587, secure: false, user: address, pass: "test", to: address };
  let sent = false;
  let synced = false;
  t.mock.method(ImapFlow.prototype, "connect", async () => {});
  t.mock.method(ImapFlow.prototype, "close", () => {});
  t.mock.method(ImapFlow.prototype, "mailboxOpen", async (name, options) => {
    assert.equal(name, "INBOX");
    assert.equal(options.readOnly, true);
    return { readOnly: true };
  });
  t.mock.method(ImapFlow.prototype, "noop", async () => { synced = sent; });
  t.mock.method(ImapFlow.prototype, "search", async (query) => {
    assert.equal(query.header["message-id"], `<booking-${id}@amaxtattoo.com>`);
    return synced ? [1] : [];
  });
  const send = t.mock.fn(async () => {
    sent = true;
    return { accepted: [address], rejected: [] };
  });
  t.mock.method(nodemailer, "createTransport", () => ({ sendMail: send }));
  const first = deliverBooking(id, config, {});
  assert.equal((await deliverBooking(id, config, {})).status, "pending");
  assert.equal((await first).status, "received");
  assert.equal((await deliverBooking(id, config, {})).status, "duplicate");
  assert.equal(send.mock.callCount(), 1);
});

test("SMTP acceptance without mailbox evidence does not count as a receipt", async (t) => {
  const config = { host: "localhost", port: 465, secure: true, user: "studio@example.test", pass: "test", to: "inbox@example.test" };
  t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async () => ({ accepted: [config.to], rejected: [] }),
  }));
  assert.equal((await deliverBooking(crypto.randomUUID(), config, {})).status, "accepted");
});

test("a read-only receipt recheck finds a late message without creating an SMTP transport", async (t) => {
  const old = process.env;
  process.env = { ...old, SMTP_HOST: "smtp.gmail.com", SMTP_USER: "qa@example.test", SMTP_PASS: "mock", BOOKING_TO_EMAIL: "qa@example.test" };
  const id = crypto.randomUUID();
  const smtp = t.mock.method(nodemailer, "createTransport", () => assert.fail("No resends"));
  t.mock.method(ImapFlow.prototype, "connect", async () => {});
  t.mock.method(ImapFlow.prototype, "close", () => {});
  t.mock.method(ImapFlow.prototype, "noop", async () => {});
  t.mock.method(ImapFlow.prototype, "mailboxOpen", async (name, options) => {
    assert.equal(name, "INBOX");
    assert.equal(options.readOnly, true);
    return { readOnly: true };
  });
  let arrived = false;
  t.mock.method(ImapFlow.prototype, "search", async (query) => {
    assert.equal(query.header["message-id"], `<booking-${id}@amaxtattoo.com>`);
    return arrived ? [2] : [];
  });
  try {
    assert.equal(await checkBookingReceipt(id), false);
    arrived = true;
    assert.equal(await checkBookingReceipt(id), true);
    assert.equal(smtp.mock.callCount(), 0);
  } finally {
    process.env = old;
  }
});

test("invalid payloads and filled bot fields fail before delivery", () => {
  for (const fields of [
    { details: "   " }, { phone: "not a phone" }, { email: "other@example.test,another@example.test" },
    { city: [] }, { name: "One\nTwo" }, { serviceType: "other" }, { preferredTime: "now" },
    { mobileRequested: "maybe" }, { website: "unexpected" },
  ]) {
    assert.equal(validateBooking({ ...request, ...fields }, now).ok, false);
  }
});
