/** A number as the lab shows it, with its unit. */
export interface Readout {
  value: string;
  unit: string;
}

/** A charge, stored in coulombs, as the lab shows it: in microcoulombs, like its slider. */
export function chargeReadout(chargeCoulombs: number): Readout {
  return { value: (chargeCoulombs * 1e6).toFixed(2), unit: "µC" };
}

/** The force on one charge, stored as its signed x component in newtons, as the lab shows it. */
export function forceReadout(forceNewtons: number): Readout {
  return { value: forceNewtons.toFixed(2), unit: "N" };
}
