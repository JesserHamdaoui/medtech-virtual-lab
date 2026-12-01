"use client";

import BenchCanvas from "./BenchCanvas";
import ChargeCards from "./ChargeCards";
import ForceDock from "./ForceDock";
import LabHeader from "./LabHeader";
import { useCoulombsLab } from "./useCoulombsLab";

export default function CoulombsLawSim() {
  const lab = useCoulombsLab();

  return (
    <div className="w-full border-2 border-[var(--sim-border)] bg-[var(--sim-neutral-50)]">
      <LabHeader interaction={lab.interaction} onReset={lab.reset} resetDisabled={lab.atStart} />
      <BenchCanvas simulation={lab.simulation} />
      <ForceDock
        q1={lab.q1}
        q2={lab.q2}
        forceOnQ1={lab.forceOnQ1}
        distance={lab.distance}
        interaction={lab.interaction}
      />
      {/* The sliders keep their own position, so a reset remounts them at the opening values. */}
      <ChargeCards
        key={lab.resetCount}
        q1={lab.q1}
        q2={lab.q2}
        distance={lab.distance}
        onQ1Change={lab.setQ1}
        onQ2Change={lab.setQ2}
        onDistanceChange={lab.setDistance}
      />
    </div>
  );
}
