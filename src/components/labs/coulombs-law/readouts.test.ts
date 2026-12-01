import { describe, expect, it } from "vitest";
import { SimulationModel } from "./SimulationModel";
import { chargeReadout, distanceReadout, forceReadout } from "./readouts";

/** The lab as a student leaves it: both charges and the distance set on the sliders. */
function labWith(q1MicroC: number, q2MicroC: number, distanceM: number) {
  const sim = new SimulationModel();
  sim.updateDistance(distanceM);
  sim.updateChargeA(q1MicroC * 1e-6);
  sim.updateChargeB(q2MicroC * 1e-6);
  return sim;
}

describe("charge readout", () => {
  it("shows the slider's microcoulombs with a µC unit", () => {
    const sim = labWith(-5, 9, 0.06);
    expect(chargeReadout(sim.chargeModelA.charge)).toEqual({ value: "-5.00", unit: "µC" });
    expect(chargeReadout(sim.chargeModelB.charge)).toEqual({ value: "9.00", unit: "µC" });
  });
});

describe("force readout", () => {
  it("shows the same positive magnitude on both charges when they attract", () => {
    const sim = labWith(-5, 9, 0.06);
    expect(forceReadout(sim.chargeModelA.exercisedForce)).toEqual({ value: "112.38", unit: "N" });
    expect(forceReadout(sim.chargeModelB.exercisedForce)).toEqual({ value: "112.38", unit: "N" });
  });

  it("shows the same positive magnitude on both charges when they repel", () => {
    const sim = labWith(-5, -5, 0.06);
    expect(forceReadout(sim.chargeModelA.exercisedForce)).toEqual({ value: "62.43", unit: "N" });
    expect(forceReadout(sim.chargeModelB.exercisedForce)).toEqual({ value: "62.43", unit: "N" });
  });
});

describe("distance readout", () => {
  it("shows the distance in centimetres, like the ruler", () => {
    expect(distanceReadout(labWith(-5, 9, 0.06).distance)).toEqual({ value: "6.0", unit: "cm" });
  });
});
