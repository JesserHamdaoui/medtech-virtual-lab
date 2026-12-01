import Slider from "../shared/ui/Slider";
import { SettingsProps } from "./constants";
import ControlField from "./ControlField";
import { distanceReadout } from "./readouts";

interface DistanceControlProps {
  /** m */
  distance: number;
  onChange: (metres: number) => void;
}

const CM_PER_M = 100;

/** The setting for the distance between the charges, in centimetres like the ruler. */
export default function DistanceControl({ distance, onChange }: DistanceControlProps) {
  const min = SettingsProps.DISTANCE_MIN * CM_PER_M;
  const max = SettingsProps.DISTANCE_MAX * CM_PER_M;

  return (
    <ControlField label="Distance r" readout={distanceReadout(distance)}>
      <Slider
        min={min}
        max={max}
        minIndicator={`${min} cm`}
        maxIndicator={`${max} cm`}
        step={0.5}
        initialValue={distance * CM_PER_M}
        onChange={(centimetres) => onChange(centimetres / CM_PER_M)}
      />
    </ControlField>
  );
}
