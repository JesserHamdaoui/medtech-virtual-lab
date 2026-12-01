"use client";

import { useP5Sketch } from "@/lib/sims/core/useP5Sketch";
import SimLoader from "../shared/SimLoader";
import { SimulationProps } from "./constants";
import drawCharge from "./sketch/drawCharge";
import drawForceArrow from "./sketch/drawForceArrow";
import drawRuler from "./sketch/drawRuler";
import { BENCH } from "./sketch/benchPalette";
import { SimulationModel } from "./SimulationModel";

/** The bench: a centimetre ruler with both charges on it and the force on each. */
export default function BenchCanvas({ simulation }: { simulation: SimulationModel }) {
  const { containerRef, ready } = useP5Sketch({
    setup: (p5, container) => {
      p5.createCanvas(container.clientWidth, SimulationProps.SIMULATION_HEIGHT).parent(container);
      p5.frameRate(60);
      simulation.updatePositions(container.clientWidth);
    },
    draw: (p5) => {
      p5.background(...BENCH.background);
      drawRuler(p5);
      for (const charge of [simulation.chargeModelA, simulation.chargeModelB]) {
        drawForceArrow(p5, charge);
        drawCharge(p5, charge);
      }
    },
    containerResized: (p5, width) => {
      p5.resizeCanvas(width, SimulationProps.SIMULATION_HEIGHT);
      simulation.updatePositions(width);
    },
  });

  return (
    <div className="relative bg-[var(--sim-neutral-50)]" style={{ height: SimulationProps.SIMULATION_HEIGHT }}>
      {!ready && (
        <div className="absolute inset-0 z-10">
          <SimLoader />
        </div>
      )}
      <div ref={containerRef} className="block" />
    </div>
  );
}
