import { Interaction } from "./interaction";

/** The word the dock shows for how the charges act on each other. */
export const INTERACTION_LABEL: Record<Interaction, string> = {
  attraction: "Attraction",
  repulsion: "Repulsion",
  none: "No force",
};

/** What the header tells the student about what they see. */
export const INTERACTION_INSTRUCTION: Record<Interaction, string> = {
  attraction: "Opposite charges attract: each one is pulled toward the other. Change a sign to see them repel.",
  repulsion: "Like charges repel: each one is pushed away from the other. Change a sign to see them attract.",
  none: "A neutral charge feels no force. Give both charges a value to see them interact.",
};
