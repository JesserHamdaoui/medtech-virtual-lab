import { describe, expect, it } from "vitest";
import { interactionOf } from "./interaction";

describe("interactionOf", () => {
  it("attracts opposite charges", () => {
    expect(interactionOf(-5e-6, 9e-6)).toBe("attraction");
    expect(interactionOf(5e-6, -9e-6)).toBe("attraction");
  });

  it("repels like charges", () => {
    expect(interactionOf(5e-6, 9e-6)).toBe("repulsion");
    expect(interactionOf(-5e-6, -9e-6)).toBe("repulsion");
  });

  it("has no force when either charge is neutral", () => {
    expect(interactionOf(0, 9e-6)).toBe("none");
    expect(interactionOf(-5e-6, 0)).toBe("none");
  });
});
