import { ReactNode } from "react";
import PrimaryReadout from "./PrimaryReadout";
import StatReadout from "./StatReadout";

export interface DockStat {
  label: string;
  value: string;
}

interface ReadoutDockProps {
  /** The one big number. */
  primary: { label: string; value: string; unit: string };
  /** Smaller values beside it. */
  stats: DockStat[];
  /** Status and buttons, at the right end. */
  children?: ReactNode;
}

/**
 * The strip below a lab's bench: the main reading, the smaller values beside
 * it, then its status and actions. It keeps one height, so nothing moves as
 * the values change.
 */
export default function ReadoutDock({ primary, stats, children }: ReadoutDockProps) {
  return (
    <div className="min-h-20 flex flex-wrap items-center gap-x-6 gap-y-2 border-t-2 border-[var(--sim-border)] bg-[var(--sim-neutral-0)] px-4 py-2">
      <PrimaryReadout {...primary} />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 flex-1 min-w-0 border-l-2 border-[var(--sim-border-subtle)] pl-5">
        {stats.map((stat) => (
          <StatReadout key={stat.label} {...stat} />
        ))}
      </div>
      {children}
    </div>
  );
}
