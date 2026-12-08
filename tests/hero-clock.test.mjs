import { test } from "node:test";
import assert from "node:assert/strict";
import { modeAtHour } from "../src/hero-clock.mjs";

test("daytime starts at 07:00 and ends at 19:00", () => {
  assert.equal(modeAtHour(6), "night");
  assert.equal(modeAtHour(7), "day");
  assert.equal(modeAtHour(18), "day");
  assert.equal(modeAtHour(19), "night");
});

test("nighttime spans midnight", () => {
  assert.equal(modeAtHour(23), "night");
  assert.equal(modeAtHour(0), "night");
  assert.equal(modeAtHour(12), "day");
});
