/** Coulomb's law itself, kept in view while the student changes its terms. */
export default function FormulaBadge() {
  return (
    <span
      title="Coulomb's law, with k = 8.99 × 10⁹ N·m²/C²"
      className="hidden sm:inline-flex items-center border-2 border-[var(--sim-border)] bg-[var(--sim-neutral-50)] px-2.5 py-1 font-mono text-sm font-semibold text-[var(--sim-neutral-900)] whitespace-nowrap"
    >
      F = k · |q₁ · q₂| / r²
    </span>
  );
}
