import Image from "@/components/Zdjecie";
import type { Owad } from "./gatunki";
import s from "./style.module.css";

// Sylwetka owada na podziałce w milimetrach. Długość ciała jest liczona w tej samej skali co kreski.
export function Podzialka({ owad, dlugosc, className = "" }: { owad: Owad; dlugosc: number; className?: string }) {
  // Owad leży wzdłuż podziałki, głową w stronę zera.
  const dl = owad.mm / owad.cialo;
  const szer = owad.zBoku ? dl : (dl * 400) / 430;
  const wys = owad.zBoku ? (dl * 430) / 400 : dl;
  const pionowo = owad.zBoku ? wys : szer;
  return (
    <div className={`${s.podzialka} ${className}`} style={{ width: `${dlugosc}mm` }} aria-hidden="true">
      <div className={s.lezy} style={{ height: `${pionowo}mm` }}>
        <Image
          src={owad.sylwetka}
          alt=""
          loading="eager"
          className={s.sylwetka}
          style={{
            width: `${szer}mm`,
            height: `${wys}mm`,
            left: `${dl / 2 - owad.poczatek * dl}mm`,
            transform: `translate(-50%, -50%)${owad.zBoku ? "" : " rotate(-90deg)"}`,
          }}
        />
      </div>
      <svg viewBox={`0 0 ${dlugosc} 5`} fill="none" className="block w-full overflow-visible">
        {Array.from({ length: dlugosc + 1 }, (_, i) => (
          <path key={i} d={`M${i} 0V${i % 10 ? (i % 5 ? 1.6 : 2.6) : 4}`} stroke="currentColor" strokeWidth={i % 10 ? 0.18 : 0.32} />
        ))}
        <path d={`M0 0H${dlugosc}`} stroke="currentColor" strokeWidth="0.32" />
      </svg>
      <div className="liczby relative h-6 text-sm">
        {Array.from({ length: dlugosc / 10 + 1 }, (_, i) => (
          <span key={i} className="absolute -translate-x-1/2" style={{ left: `${i * 10}mm` }}>
            {i * 10}
          </span>
        ))}
      </div>
    </div>
  );
}
