import { describe, expect, it } from "vitest";
import { SimulationModel } from "./SimulationModel";
import { chargeReadout } from "./readouts";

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
