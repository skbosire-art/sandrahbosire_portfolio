import { describe, expect, test } from "bun:test";
import { PROJECTS } from "./projects";
import { isMessageWithinLimit } from "./messageLimits";

test("visitor questions stay limited to 500 characters", () => {
  expect(isMessageWithinLimit({ role: "user", content: "a".repeat(500) })).toBe(true);
  expect(isMessageWithinLimit({ role: "user", content: "a".repeat(501) })).toBe(false);
});

test("longer assistant replies remain usable for follow-up questions", () => {
  expect(isMessageWithinLimit({ role: "assistant", content: "a".repeat(12000) })).toBe(true);
  expect(isMessageWithinLimit({ role: "assistant", content: "a".repeat(12001) })).toBe(false);
});

describe("Brownie's portfolio coverage", () => {
  for (const path of [
    "/case-studies/sportx",
    "/case-studies/cda-petroglyph",
    "/case-studies/dpn",
    "/case-studies/lasercraft",
    "/case-studies/shambatech",
    "/case-studies/shambatech-iot",
    "/case-studies/design-through-decades",
    "/case-studies/de-jure",
    "/case-studies/e-masomo",
    "/case-studies/water-pumping",
  ]) {
    test(`contains case study facts for ${path}`, () => {
      const project = PROJECTS.find((entry) => entry.path === path);
      expect(project).toBeDefined();
      expect(project?.text.length).toBeGreaterThan(1000);
    });
  }
});