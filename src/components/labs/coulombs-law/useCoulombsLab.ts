"use client";

import { useState } from "react";
import { useProperty } from "@/lib/sims/core/useProperty";
import { Interaction, interactionOf } from "./interaction";
import { SimulationModel } from "./SimulationModel";

/** Everything the lab's panels read, and what they can change. */
export interface CoulombsLab {
  simulation: SimulationModel;
  q1: number;
  q2: number;
  /** The force on q1, as its signed x component, N. */
  forceOnQ1: number;
  distance: number;
  interaction: Interaction;
  atStart: boolean;
  /** Changes on every reset, so uncontrolled sliders can start over. */
  resetCount: number;
  setQ1: (coulombs: number) => void;
  setQ2: (coulombs: number) => void;
  setDistance: (metres: number) => void;
  reset: () => void;
}

/** One simulation for the lab's lifetime, read through its properties. */
export function useCoulombsLab(): CoulombsLab {
  const [simulation] = useState(() => new SimulationModel());
  const [resetCount, setResetCount] = useState(0);

  const q1 = useProperty(simulation.chargeModelA.getChargeProperty());
  const q2 = useProperty(simulation.chargeModelB.getChargeProperty());
  const forceOnQ1 = useProperty(simulation.chargeModelA.getExercisedForceProperty());
  const distance = useProperty(simulation.getDistanceProperty());

  return {
    simulation,
    q1,
    q2,
    forceOnQ1,
    distance,
    interaction: interactionOf(q1, q2),
    // Read after the properties above, so it follows the values just rendered.
    atStart: simulation.atStart,
    resetCount,
    setQ1: (coulombs) => simulation.updateChargeA(coulombs),
    setQ2: (coulombs) => simulation.updateChargeB(coulombs),
    setDistance: (metres) => simulation.updateDistance(metres),
    reset: () => {
      simulation.reset();
      setResetCount((count) => count + 1);
    },
  };
}
