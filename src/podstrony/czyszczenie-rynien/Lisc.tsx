// Liść brzozy: obrys, nerw i ogonek. Środek liścia w punkcie (0, 0).
export const LISC = "M0 -17C8 -13 12 -5 11 2C10 9 5 13 0 14C-5 13 -10 9 -11 2C-12 -5 -8 -13 0 -17Z";
export const NERW = "M0 -10V22M0 -2L6 -6M0 -2L-6 -6M0 6L6 2M0 6L-6 2";

export function Lisc({ x, y, kat, skala = 1, pelny = false }: { x: number; y: number; kat: number; skala?: number; pelny?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${kat}) scale(${skala})`}>
      <path d={LISC} fill={pelny ? "var(--lisc)" : "var(--lisc-tlo)"} stroke="var(--lisc)" strokeWidth={1.6 / skala} strokeLinejoin="round" />
      <path d={NERW} fill="none" stroke={pelny ? "var(--lisc-tlo)" : "var(--lisc)"} strokeWidth={1.2 / skala} strokeLinecap="round" />
    </g>
  );
}
