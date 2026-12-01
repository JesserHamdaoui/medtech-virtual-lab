import { ReactNode } from "react";
import { Readout } from "./readouts";

interface ControlFieldProps {
  label: string;
  readout: Readout;
  /** Drawn before the label. */
  marker?: ReactNode;
  /** The control that sets the value. */
  children: ReactNode;
}

/** One setting under the bench: its name and current value over its control. */
export default function ControlField({ label, readout, marker, children }: ControlFieldProps) {
  return (
    <div className="flex flex-col gap-2 px-4 py-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[var(--sim-label)]">
          {marker}
          {label}
        </span>
        <span className="flex items-baseline gap-1 whitespace-nowrap">
          <span className="font-mono text-lg font-semibold tabular-nums text-[var(--sim-neutral-900)]">
            {readout.value}
          </span>
          <span className="text-xs font-semibold text-[var(--sim-neutral-600)]">{readout.unit}</span>
        </span>
      </div>
      {children}
    </div>
  );
}
