import ChargeCard from "./ChargeCard";
import DistanceControl from "./DistanceControl";

interface ChargeCardsProps {
  q1: number;
  q2: number;
  distance: number;
  onQ1Change: (coulombs: number) => void;
  onQ2Change: (coulombs: number) => void;
  onDistanceChange: (metres: number) => void;
}

/** The row of settings under the dock: both charges and the distance between them. */
export default function ChargeCards({ q1, q2, distance, onQ1Change, onQ2Change, onDistanceChange }: ChargeCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 border-t-2 border-[var(--sim-border)] bg-[var(--sim-neutral-0)] divide-y-2 md:divide-y-0 md:divide-x-2 divide-[var(--sim-border-subtle)]">
      <ChargeCard name="q1" charge={q1} onChange={onQ1Change} />
      <ChargeCard name="q2" charge={q2} onChange={onQ2Change} />
      <DistanceControl distance={distance} onChange={onDistanceChange} />
    </div>
  );
}
