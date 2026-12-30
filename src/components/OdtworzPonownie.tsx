import { RotateCcw } from "lucide-react";

export function OdtworzPonownie({ onClick, className = "" }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-12 items-center gap-2.5 rounded-lg border border-current/40 px-4.5 font-semibold transition-colors duration-200 hover:border-current ${className}`}
    >
      <RotateCcw aria-hidden="true" className="size-5 shrink-0" strokeWidth={2.2} />
      Odtwórz jeszcze raz
    </button>
  );
}
