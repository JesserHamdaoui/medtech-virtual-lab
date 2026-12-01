/** How two charges act on each other. */
export type Interaction = "attraction" | "repulsion" | "none";

/** Opposite charges attract, like charges repel, and a neutral one feels nothing. */
export function interactionOf(q1: number, q2: number): Interaction {
  const product = q1 * q2;
  if (product === 0) return "none";
  return product < 0 ? "attraction" : "repulsion";
}
