/** A number as the lab shows it, with its unit. */
export interface Readout {
  value: string;
  unit: string;
}

/** A charge, stored in coulombs, as the lab shows it: in microcoulombs, like its slider. */
export function chargeReadout(chargeCoulombs: number): Readout {
  return { value: (chargeCoulombs * 1e6).toFixed(2), unit: "µC" };
}

/**
 * The force on one charge, stored as its signed x component in newtons, as
 * the lab shows it: its magnitude, which is the same on both charges. Which
 * way it pulls is shown by the arrow on the bench, not by a sign.
 */
export function forceReadout(forceNewtons: number): Readout {
  return { value: Math.abs(forceNewtons).toFixed(2), unit: "N" };
}

/** The distance between the charges, stored in metres, in centimetres like the bench's ruler. */
export function distanceReadout(distanceMetres: number): Readout {
  return { value: (distanceMetres * 100).toFixed(1), unit: "cm" };
}
