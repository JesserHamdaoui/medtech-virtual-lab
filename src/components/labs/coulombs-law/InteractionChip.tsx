import { Interaction } from "./interaction";
import { INTERACTION_LABEL } from "./interactionText";

/** Arrows for how the two charges move relative to each other. */
const GLYPH: Record<Interaction, string> = {
  attraction: "→ ←",
  repulsion: "← →",
  none: "·",
};

/** How the charges act on each other, as a word and a pair of arrows. */
export default function InteractionChip({ interaction }: { interaction: Interaction }) {
  return (
    <span className="flex items-center gap-2 border-2 border-[var(--sim-border)] bg-[var(--sim-neutral-50)] px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase text-[var(--sim-neutral-900)] whitespace-nowrap">
      <span aria-hidden className="font-mono text-sm tracking-normal text-[var(--sim-accent-700)]">
        {GLYPH[interaction]}
      </span>
      {INTERACTION_LABEL[interaction]}
    </span>
  );
}
