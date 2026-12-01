export const ChargeProps = {
  /**
   * Drawn diameter, px (named radius for history). Under the 75.6 px that
   * the 2 cm minimum distance puts between the centres, so they never overlap.
   */
  RADIUS: 72,
};

export const SimulationProps = {
  SIMULATION_WIDTH: 1200,
  SIMULATION_HEIGHT: 360,
  Y_REFERENCE: 180,
  DISTANCE: 6e-2,
  INITIAL_CHARGE_A: -5e-6,
  INITIAL_CHARGE_B: 10e-6,
};

export const SettingsProps = {
  CHARGE_MIN: -10e-6,
  CHARGE_MAX: 10e-6,
  DISTANCE_MIN: 2e-2,
  DISTANCE_MAX: 20e-2,
};

export const Ke = 8.99e9; // Coulomb's constant in N m²/C²

/** How far below q1, and above q2, its force arrow is drawn, px. */
export const arrowYOffset = 100;
