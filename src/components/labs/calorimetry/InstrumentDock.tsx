import { ReactNode } from "react";
import ReadoutDock from "../shared/ui/ReadoutDock";
import StatusChip from "./StatusChip";
import { StationStatus } from "./stationStatus";

interface InstrumentDockProps {
  status: StationStatus;
  /** The station's buttons, shown at the right end. */
  children?: ReactNode;
}

/**
 * The one strip below the 3D bench: the station's main reading,
 * the smaller values beside it, where it is at, and what can be done. It
 * keeps one height on every station so nothing moves when the tab changes.
 */
export default function InstrumentDock({ status, children }: InstrumentDockProps) {
  return (
    <ReadoutDock primary={status.primary} stats={status.stats}>
      <StatusChip {...status.status} />
      <div className="flex items-center gap-2">{children}</div>
    </ReadoutDock>
  );
}
