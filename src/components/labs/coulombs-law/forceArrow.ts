import { Ke, SettingsProps } from "./constants";

/** The shortest arrow drawn for a force that isn't zero, px. */
export const ARROW_MIN_PX = 24;
/** The arrow drawn for the strongest force the sliders allow, px. */
export const ARROW_MAX_PX = 180;

/** Both charges at their largest, as close as they can get, N. */
export const MAX_FORCE_N =
  (Ke * SettingsProps.CHARGE_MAX * SettingsProps.CHARGE_MAX) /
  (SettingsProps.DISTANCE_MIN * SettingsProps.DISTANCE_MIN);

/**
 * How long the arrow for a force is drawn, px. Forces span from a fraction
 * of a newton to thousands of newtons, so the length grows with the log of
 * the force: small forces stay visible and the largest still fits the bench.
 */
export function arrowLength(forceNewtons: number): number {
  const magnitude = Math.abs(forceNewtons);
  if (magnitude === 0) return 0;
  const share = Math.min(1, Math.log1p(magnitude) / Math.log1p(MAX_FORCE_N));
  return ARROW_MIN_PX + share * (ARROW_MAX_PX - ARROW_MIN_PX);
}
