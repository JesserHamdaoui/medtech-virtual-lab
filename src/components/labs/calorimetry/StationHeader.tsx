import { faRotateLeft } from "@fortawesome/free-solid-svg-icons";
import { ReactNode } from "react";
import DockButton from "../shared/ui/DockButton";
import SimHeader from "../shared/ui/SimHeader";

interface StationHeaderProps {
  label: string;
  /** What to do next, in one line. */
  instruction: string;
  /** Zero-based position of the station among its section's stations. */
  stepIndex: number;
  stepCount: number;
  onReset: () => void;
  resetDisabled: boolean;
  /** Extra controls, shown before Reset. */
  children?: ReactNode;
}

/** The slim bar above the 3D bench: where the student is and what to do next. */
export default function StationHeader({
  label,
  instruction,
  stepIndex,
  stepCount,
  onReset,
  resetDisabled,
  children,
}: StationHeaderProps) {
  return (
    <SimHeader label={label} instruction={instruction}>
      <span className="text-[10px] font-bold tracking-widest uppercase text-[var(--sim-label)] whitespace-nowrap">
        Step {stepIndex + 1} of {stepCount}
      </span>
      {children}
      <DockButton icon={faRotateLeft} onClick={onReset} disabled={resetDisabled}>
        Reset bench
      </DockButton>
    </SimHeader>
  );
}
