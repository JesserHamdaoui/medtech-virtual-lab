import { describe, expect, it } from "vitest";
import { ARROW_MAX_PX, ARROW_MIN_PX, MAX_FORCE_N, arrowLength } from "./forceArrow";

describe("arrowLength", () => {
  it("draws no arrow when there is no force", () => {
    expect(arrowLength(0)).toBe(0);
  });

  it("keeps the strongest allowed force on the bench", () => {
    expect(arrowLength(MAX_FORCE_N)).toBeCloseTo(ARROW_MAX_PX);
    expect(arrowLength(-MAX_FORCE_N)).toBeCloseTo(ARROW_MAX_PX);
  });

  it("keeps a weak force visible", () => {
    expect(arrowLength(0.5)).toBeGreaterThan(ARROW_MIN_PX);
  });

  it("grows with the force, whichever way it points", () => {
    expect(arrowLength(112.38)).toBeGreaterThan(arrowLength(62.43));
    expect(arrowLength(-62.43)).toBe(arrowLength(62.43));
  });
});
