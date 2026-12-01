import P5 from "p5";
import { ChargeModel } from "../ChargeModel";
import { chargeReadout } from "../readouts";
import { CANVAS_MONO_FONT, CANVAS_LABEL_SIZE } from "@/lib/sims/core/canvasFont";
import { BENCH, chargeFill } from "./benchPalette";

/** A charge on the ruler: a disc coloured by its sign, with its name and value. */
export default function drawCharge(p5: P5, charge: ChargeModel) {
  const { x, y } = charge.position;
  const diameter = charge.radius;
  const reading = chargeReadout(charge.charge);

  p5.push();
  p5.fill(...chargeFill(charge.charge));
  p5.stroke(...BENCH.outline);
  p5.strokeWeight(2);
  p5.circle(x, y, diameter);

  p5.noStroke();
  p5.fill(...BENCH.chargeText);
  p5.textFont(CANVAS_MONO_FONT);
  p5.textAlign(p5.CENTER, p5.CENTER);
  p5.textStyle(p5.BOLD);
  p5.textSize(22);
  p5.text(charge.name, x, y - 7);
  p5.textStyle(p5.NORMAL);
  p5.textSize(CANVAS_LABEL_SIZE);
  p5.text(`${reading.value} ${reading.unit}`, x, y + 14);
  p5.pop();
}
