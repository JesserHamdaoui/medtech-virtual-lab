import { ChargeSign, chargeSign } from "../chargeSign";

/**
 * Bench colours for the p5 sketch, as RGB, matching the --sim-* tokens in
 * shared/sim-tokens.css (p5 can't read CSS variables). Charges take the
 * usual physics colours: red for positive, blue for negative.
 */
export type Rgb = readonly [number, number, number];

export const BENCH: Record<"background" | "ruler" | "guide" | "outline" | "arrow" | "label" | "chargeText", Rgb> = {
  background: [244, 248, 250], // --sim-neutral-50
  ruler: [67, 88, 99], // --sim-neutral-600
  guide: [92, 116, 128], // --sim-neutral-500
  outline: [22, 35, 42], // --sim-neutral-900
  arrow: [22, 101, 127], // --sim-accent-700
  label: [22, 35, 42], // --sim-neutral-900
  chargeText: [255, 255, 255],
};

export const CHARGE_FILL: Record<ChargeSign, Rgb> = {
  positive: [220, 38, 38],
  negative: [37, 99, 235],
  neutral: [169, 186, 196], // --sim-neutral-300
};

/** The fill of a charge by its sign. */
export function chargeFill(charge: number): Rgb {
  return CHARGE_FILL[chargeSign(charge)];
}
