import { ChargeSign, chargeSign } from "./chargeSign";

const FILL: Record<ChargeSign, string> = {
  positive: "bg-red-600",
  negative: "bg-blue-600",
  neutral: "bg-[var(--sim-neutral-300)]",
};

/** A small disc in the charge's bench colour: red positive, blue negative, grey neutral. */
export default function ChargeSwatch({ charge }: { charge: number }) {
  // Inline radius: the host app zeroes the rounded-* scale.
  return (
    <span
      aria-hidden
      style={{ borderRadius: "50%" }}
      className={`h-3 w-3 border-2 border-[var(--sim-border)] ${FILL[chargeSign(charge)]}`}
    />
  );
}
