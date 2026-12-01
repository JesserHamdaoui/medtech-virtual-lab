import P5 from "p5";
import { ChargeModel } from "../ChargeModel";
import { arrowYOffset } from "../constants";
import { arrowLength } from "../forceArrow";
import { forceReadout } from "../readouts";
import { CANVAS_MONO_FONT, CANVAS_LABEL_SIZE } from "@/lib/sims/core/canvasFont";
import { BENCH } from "./benchPalette";

const HEAD_PX = 12;

/**
 * The force on a charge, drawn as an arrow off a dashed guide: below the
 * ruler for q1, above it for q2, so the two never overlap. It points the
 * way the force pulls, and its length grows with the force.
 */
export default function drawForceArrow(p5: P5, charge: ChargeModel) {
  const length = arrowLength(charge.exercisedForce);
  if (length === 0) return;

  const { x, y } = charge.position;
  const below = charge.name === "q1";
  const arrowY = y + (below ? arrowYOffset : -arrowYOffset);
  const edgeY = y + (below ? charge.radius / 2 : -charge.radius / 2);
  const direction = charge.exercisedForce > 0 ? 1 : -1;
  const tipX = x + direction * length;

  p5.push();
  const guide = BENCH.guide;
  p5.stroke(...guide);
  p5.strokeWeight(2);
  p5.drawingContext.setLineDash([5, 5]);
  p5.line(x, edgeY, x, arrowY);
  p5.drawingContext.setLineDash([]);

  const arrow = BENCH.arrow;
  p5.stroke(...arrow);
  p5.strokeWeight(6);
  p5.strokeCap(p5.SQUARE);
  p5.line(x, arrowY, tipX - direction * HEAD_PX, arrowY);
  p5.noStroke();
  p5.fill(...arrow);
  p5.triangle(tipX, arrowY, tipX - direction * HEAD_PX, arrowY - HEAD_PX / 1.5, tipX - direction * HEAD_PX, arrowY + HEAD_PX / 1.5);

  const force = forceReadout(charge.exercisedForce);
  p5.fill(...BENCH.label);
  p5.textFont(CANVAS_MONO_FONT);
  p5.textSize(CANVAS_LABEL_SIZE);
  p5.textAlign(direction > 0 ? p5.LEFT : p5.RIGHT, p5.BOTTOM);
  p5.text(`F on ${charge.name} = ${force.value} ${force.unit}`, x + direction * 4, arrowY - 8);
  p5.pop();
}
