import { ReactNode } from "react";

interface SimHeaderProps {
  label: string;
  /** What to do next, or what the student is looking at, in one line. */
  instruction: string;
  /** Controls at the right end. */
  children?: ReactNode;
}

/** The slim bar above a lab's bench: where the student is and what to do next. */
export default function SimHeader({ label, instruction, children }: SimHeaderProps) {
  return (
    <div className="flex items-center gap-4 border-b-2 border-[var(--sim-border)] bg-[var(--sim-neutral-0)] px-4 py-2 text-left">
      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-xs font-bold tracking-widest uppercase text-[var(--sim-label)]">
          {label}
        </span>
        <p className="text-sm text-[var(--sim-neutral-900)]">{instruction}</p>
      </div>
      {children}
    </div>
  );
}
