import assert from "node:assert/strict";
import test from "node:test";
import { seasonalTheme } from "../src/lib/season.ts";

const at = (iso) => seasonalTheme(new Date(iso));

test("seasons and holidays follow the Toronto calendar, not UTC", () => {
  // 02:30 UTC on Dec 21 is still Dec 20 in Toronto.
  assert.deepEqual(at("2026-12-21T02:30:00Z"), { season: "autumn", holiday: "christmas" });
  assert.deepEqual(at("2026-12-21T05:30:00Z"), { season: "winter", holiday: "christmas" });
  assert.deepEqual(at("2027-01-07T03:00:00Z"), { season: "winter", holiday: "newyear" });
  assert.deepEqual(at("2027-01-07T06:00:00Z"), { season: "winter", holiday: null });
  // DST switch day keeps the local date.
  assert.deepEqual(at("2027-03-14T12:00:00Z"), { season: "winter", holiday: null });
});

test("each holiday window is limited and reverts to the plain season", () => {
  const cases = [
    ["2026-03-19T16:00:00Z", "winter", null],
    ["2026-03-20T16:00:00Z", "spring", null],
    ["2026-06-20T16:00:00Z", "spring", null],
    ["2026-06-21T16:00:00Z", "summer", null],
    ["2026-09-21T16:00:00Z", "summer", null],
    ["2026-09-22T16:00:00Z", "autumn", null],
    ["2026-10-16T16:00:00Z", "autumn", null],
    ["2026-10-17T16:00:00Z", "autumn", "halloween"],
    ["2026-10-31T16:00:00Z", "autumn", "halloween"],
    ["2026-11-01T16:00:00Z", "autumn", null],
    ["2026-11-14T16:00:00Z", "autumn", null],
    ["2026-11-15T16:00:00Z", "autumn", "christmas"],
    ["2026-12-24T16:00:00Z", "winter", "christmas"],
    ["2026-12-25T16:00:00Z", "winter", "newyear"],
    ["2027-01-06T16:00:00Z", "winter", "newyear"],
  ];
  for (const [iso, season, holiday] of cases) assert.deepEqual(at(iso), { season, holiday }, iso);
});
