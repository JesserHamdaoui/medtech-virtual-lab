import { faRotateLeft } from "@fortawesome/free-solid-svg-icons";
import DockButton from "../shared/ui/DockButton";
import SimHeader from "../shared/ui/SimHeader";
import FormulaBadge from "./FormulaBadge";
import { Interaction } from "./interaction";
import { INTERACTION_INSTRUCTION } from "./interactionText";

interface LabHeaderProps {
  interaction: Interaction;
  onReset: () => void;
  resetDisabled: boolean;
}

/** The bar above the bench: what the charges are doing, the law, and Reset. */
export default function LabHeader({ interaction, onReset, resetDisabled }: LabHeaderProps) {
  return (
    <SimHeader label="Coulomb's law" instruction={INTERACTION_INSTRUCTION[interaction]}>
      <FormulaBadge />
      <DockButton icon={faRotateLeft} onClick={onReset} disabled={resetDisabled}>
        Reset
      </DockButton>
    </SimHeader>
  );
}
