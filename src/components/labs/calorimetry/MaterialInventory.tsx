"use client";

import { useState } from "react";
import { MaterialInfo } from "./types";

/**
 * Drag data type of a sample being carried off its station, back to its case.
 * Kept apart from text/plain, which carries a sample out of its case, so the
 * station and the cases can tell the two drags apart while they are held.
 */
export const RETURN_DRAG_TYPE = "application/x-calorimetry-return";

interface MaterialInventoryProps {
  materials: MaterialInfo[];
  /** Materials out on a station, whose cases show empty. */
  inUseIds?: string[];
  /** The sample, out on the open station, that can be dragged back to its case. */
  returnableId?: string | null;
  /** The sample was dropped back on its own empty case. */
  onReturn?: (materialId: string) => void;
}

/**
 * Bench inventory, a rail down the left side of the 3D bench, listing
 * the materials available for the active section as draggable cases — each
 * one a picture of the sample rendered from its Unity model, dragged onto a
 * station to use it. Drop handling lives on the station that wants it.
 *
 * A sample that is on a station has left its case, so that case shows an
 * empty slot and can't be dragged until it is removed from that station.
 */
export default function MaterialInventory({
  materials,
  inUseIds = [],
  returnableId = null,
  onReturn,
}: MaterialInventoryProps) {
  const [returnOver, setReturnOver] = useState<string | null>(null);

  return (
    <div className="absolute left-3 top-3 bottom-3 flex flex-col justify-center gap-2 pointer-events-none">
      {materials.map((material) => {
        const inUse = inUseIds.includes(material.id);
        // Only the sample on the open station can be carried back, and only
        // to its own case. The drag's data can't be read until the drop, so
        // the case goes by which sample that is.
        const takesReturn = inUse && material.id === returnableId;
        const isReturnTarget = returnOver === material.id;

        return (
          <div
            key={material.id}
            draggable={!inUse}
            onDragOver={(e) => {
              if (!takesReturn || !e.dataTransfer.types.includes(RETURN_DRAG_TYPE)) return;
              e.preventDefault();
              e.stopPropagation();
              e.dataTransfer.dropEffect = "move";
              setReturnOver(material.id);
            }}
            onDragLeave={(e) => {
              if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
              setReturnOver(null);
            }}
            onDrop={(e) => {
              if (!takesReturn || !e.dataTransfer.types.includes(RETURN_DRAG_TYPE)) return;
              e.preventDefault();
              e.stopPropagation();
              setReturnOver(null);
              if (e.dataTransfer.getData(RETURN_DRAG_TYPE) === material.id) onReturn?.(material.id);
            }}
            onDragStart={(e) => {
              e.dataTransfer.effectAllowed = "copy";
              e.dataTransfer.setData("text/plain", material.id);
              // Only the sample is carried, not its white case: the browser
              // snapshots the drag image, so it gets a bare copy of the
              // transparent picture, parked off-screen for the snapshot.
              // Cloned from the case's own img, which has already loaded, so
              // the copy is ready the moment the browser snapshots it.
              const image = e.currentTarget.querySelector("img");
              if (!image) return;
              const ghost = image.cloneNode() as HTMLImageElement;
              ghost.removeAttribute("class");
              ghost.width = 56;
              ghost.height = 56;
              ghost.style.cssText = "position:fixed;top:-1000px;left:-1000px;background:transparent;pointer-events:none";
              document.body.appendChild(ghost);
              e.dataTransfer.setDragImage(ghost, 28, 28);
              window.setTimeout(() => ghost.remove(), 0);
            }}
            title={
              takesReturn
                ? `${material.label} (drag it back here from the station)`
                : inUse
                  ? `${material.label} (on a station)`
                  : material.label
            }
            className={`pointer-events-auto w-24 flex flex-col items-center gap-1 border-2 shadow-md px-2 py-2 select-none transition-colors duration-100 ${
              isReturnTarget
                ? "border-dashed border-[var(--sim-accent-700)] bg-[var(--sim-neutral-0)] outline outline-2 outline-dashed outline-[var(--sim-accent-900)] outline-offset-[-5px]"
                : inUse
                  ? "border-dashed border-[var(--sim-neutral-300)] bg-[var(--sim-neutral-50)] cursor-default"
                  : "border-[var(--sim-border)] bg-[var(--sim-neutral-0)] cursor-grab active:cursor-grabbing hover:border-[var(--sim-accent-700)]"
            }`}
          >
            {inUse ? (
              <div aria-hidden className="w-14 h-14" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- a native img is what setDragImage needs
              <img
                src={material.icon}
                alt={material.label}
                width={56}
                height={56}
                draggable={false}
                className="w-14 h-14 object-contain"
              />
            )}
            <span
              className={`text-[10px] font-semibold text-center leading-tight ${
                inUse ? "text-[var(--sim-neutral-500)]" : "text-[var(--sim-neutral-900)]"
              }`}
            >
              {material.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
