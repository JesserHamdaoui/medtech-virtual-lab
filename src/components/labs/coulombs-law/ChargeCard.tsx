import Slider from "../shared/ui/Slider";
import ChargeSwatch from "./ChargeSwatch";
import { SettingsProps } from "./constants";
import ControlField from "./ControlField";
import { chargeReadout } from "./readouts";

interface ChargeCardProps {
  name: string;
  /** C */
  charge: number;
  onChange: (coulombs: number) => void;
}

const MICRO = 1e6;

/** The setting for one charge, in microcoulombs. */
export default function ChargeCard({ name, charge, onChange }: ChargeCardProps) {
  const min = SettingsProps.CHARGE_MIN * MICRO;
  const max = SettingsProps.CHARGE_MAX * MICRO;

  return (
    <ControlField label={`Charge ${name}`} readout={chargeReadout(charge)} marker={<ChargeSwatch charge={charge} />}>
      <Slider
        min={min}
        max={max}
        minIndicator={`${min} µC`}
        maxIndicator={`${max} µC`}
        step={1}
        initialValue={charge * MICRO}
        // Divided, not multiplied by 1e-6, so -5 lands exactly on -5e-6.
        onChange={(microcoulombs) => onChange(microcoulombs / MICRO)}
      />
    </ControlField>
  );
}
