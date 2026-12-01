import { describe, expect, it } from "vitest";
import { SimulationModel } from "./SimulationModel";

describe("SimulationModel.reset", () => {
  it("puts back the opening charges, distance and forces", () => {
    const sim = new SimulationModel();
    const opening = sim.chargeModelA.exercisedForce;
    expect(sim.atStart).toBe(true);

    sim.updateChargeA(3e-6);
    sim.updateChargeB(-7e-6);
    sim.updateDistance(0.15);
    expect(sim.atStart).toBe(false);

    sim.reset();
    expect(sim.atStart).toBe(true);
    expect(sim.chargeModelA.exercisedForce).toBe(opening);
    expect(sim.chargeModelB.exercisedForce).toBe(-opening);
  });
});
