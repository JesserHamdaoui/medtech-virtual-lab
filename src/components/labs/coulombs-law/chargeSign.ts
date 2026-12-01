export type ChargeSign = "positive" | "negative" | "neutral";

/** Which kind a charge is, which decides the colour it is drawn in. */
export function chargeSign(charge: number): ChargeSign {
  if (charge > 0) return "positive";
  if (charge < 0) return "negative";
  return "neutral";
}
