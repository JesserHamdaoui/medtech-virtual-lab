import ReadoutDock from "../shared/ui/ReadoutDock";
import { Ke } from "./constants";
import { Interaction } from "./interaction";
import InteractionChip from "./InteractionChip";
import { Readout, chargeReadout, distanceReadout, forceReadout } from "./readouts";

interface ForceDockProps {
  q1: number;
  q2: number;
  /** The force on q1, as its signed x component, N. */
  forceOnQ1: number;
  distance: number;
  interaction: Interaction;
}

const text = ({ value, unit }: Readout) => `${value} ${unit}`;

/**
 * The strip below the bench: the force, which is the same size on both
 * charges, the values it comes from, and whether they attract or repel.
 */
export default function ForceDock({ q1, q2, forceOnQ1, distance, interaction }: ForceDockProps) {
  return (
    <ReadoutDock
      primary={{ label: "Force on each charge", ...forceReadout(forceOnQ1) }}
      stats={[
        { label: "q1", value: text(chargeReadout(q1)) },
        { label: "q2", value: text(chargeReadout(q2)) },
        { label: "Distance r", value: text(distanceReadout(distance)) },
        { label: "k", value: `${(Ke / 1e9).toFixed(2)} × 10⁹ N·m²/C²` },
      ]}
    >
      <InteractionChip interaction={interaction} />
    </ReadoutDock>
  );
}
