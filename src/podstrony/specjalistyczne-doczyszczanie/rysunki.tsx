import s from "./style.module.css";

// Rysunki materiałów na polu 800 × 600. „Brud” leży tylko na zabrudzonej połowie pasa.

const siatka = (ile: number) => Array.from({ length: ile }, (_, i) => i);

export function Plytki() {
  return (
    <>
      <rect width="800" height="600" fill="#cbcac5" />
      {siatka(7).flatMap((w) =>
        siatka(9).map((k) => {
          const ciemniejsza = (w * 5 + k * 3) % 7 === 0;
          return (
            <g key={`${w}-${k}`} transform={`translate(${k * 94 - 3} ${w * 94 - 3})`}>
              <rect width="87" height="87" rx="3" fill={ciemniejsza ? "#c5c4bd" : (w + k) % 2 ? "#fbfbf8" : "#f2f3ee"} />
              <path d="M9 34V12a3 3 0 0 1 3-3h30" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
              <path d="M84 6v78H6" fill="none" stroke="#0d100e" strokeOpacity=".07" strokeWidth="3" />
            </g>
          );
        }),
      )}
    </>
  );
}

export function PlytkiBrud() {
  const linie = siatka(9).map((k) => `M${k * 94 - 6.5} 0V600M0 ${k * 94 - 6.5}H800`).join("");
  return (
    <>
      <path d={linie} stroke="#3a3022" strokeWidth="11" opacity=".82" />
      <path d={linie} stroke="#6b5a3c" strokeWidth="24" opacity=".22" />
    </>
  );
}

const DESKI = ["#d69a45", "#c88a37", "#dda552", "#cf9340", "#c3842f", "#d89f4b", "#ca8d3a"];

export function Deski() {
  return (
    <>
      <rect width="800" height="600" fill="#5d3a12" />
      {DESKI.map((kolor, w) => {
        const styk = [250, 60, 420, 160, 330, 90, 380][w];
        const y = w * 87 - 4;
        return (
          <g key={kolor}>
            <rect x="-4" y={y} width={styk} height="83" rx="2" fill={kolor} />
            <rect x={styk + 1} y={y} width={810 - styk} height="83" rx="2" fill={DESKI[(w + 3) % 7]} />
            <g fill="none" stroke="#7d4c12" strokeLinecap="round" opacity=".38">
              <path d={`M0 ${y + 18}C120 ${y + 10} 210 ${y + 26} 340 ${y + 16}S620 ${y + 24} 800 ${y + 14}`} strokeWidth="1.6" />
              <path d={`M0 ${y + 40}C90 ${y + 46} ${styk - 90} ${y + 30} ${styk - 40} ${y + 42}`} strokeWidth="2" />
              <path d={`M${styk + 30} ${y + 34}C${styk + 90} ${y + 20} ${styk + 150} ${y + 20} ${styk + 210} ${y + 38}S${styk + 90} ${y + 58} ${styk + 30} ${y + 46}`} strokeWidth="1.6" />
              <path d={`M0 ${y + 66}C160 ${y + 58} 300 ${y + 74} 470 ${y + 64}S700 ${y + 60} 800 ${y + 68}`} strokeWidth="1.6" />
            </g>
            <g fill="#4a2c0b" opacity=".7">
              <circle cx={styk - 14} cy={y + 20} r="2.6" />
              <circle cx={styk - 14} cy={y + 62} r="2.6" />
              <circle cx={styk + 15} cy={y + 20} r="2.6" />
              <circle cx={styk + 15} cy={y + 62} r="2.6" />
            </g>
          </g>
        );
      })}
    </>
  );
}

export function DeskiBrud() {
  return (
    <>
      <path d={siatka(8).map((w) => `M0 ${w * 87 - 6}H800`).join("")} stroke="#1f150a" strokeWidth="9" opacity=".85" />
      <path d="M150 60c40-34 130-22 150 18s-20 96-88 92-106-72-62-110Z" fill="#3b2a18" opacity=".42" className={s.plama} />
      <path d="M30 210c26-18 74-6 78 22s-34 44-62 34-38-42-16-56Z" fill="#3b2a18" opacity=".36" className={s.plama} />
      <path d="M430 150c50-20 120 4 116 50s-92 60-132 28-24-62 16-78Z" fill="#3b2a18" opacity=".34" className={s.plama} />
    </>
  );
}

const METAL = "#b6b5ae";

export function Kabina() {
  return (
    <>
      <rect width="800" height="600" fill="#e8e7e0" />
      <path d={`${siatka(7).map((w) => `M0 ${w * 100}H800`).join("")}${siatka(6).map((k) => `M${k * 150} 0V600`).join("")}`} stroke="#fff" strokeWidth="4" />
      {/* drążek, słuchawka i wąż */}
      <rect x="166" y="40" width="14" height="380" rx="7" fill={METAL} />
      <rect x="169" y="44" width="3" height="372" rx="1.5" fill="#fff" opacity=".8" />
      <rect x="154" y="58" width="38" height="16" rx="8" fill="#898881" />
      <rect x="154" y="386" width="38" height="16" rx="8" fill="#898881" />
      <path d="M200 156C300 220 290 420 214 470" fill="none" stroke="#989790" strokeWidth="11" strokeLinecap="round" />
      <path d="M200 156C300 220 290 420 214 470" fill="none" stroke="#e4e3de" strokeWidth="11" strokeDasharray="3 7" />
      <rect x="158" y="124" width="34" height="34" rx="8" fill="#898881" />
      <path d="M186 148l58-46" stroke={METAL} strokeWidth="16" strokeLinecap="round" />
      <path d="M214 62l66 62c-20 22-52 24-72 6s-18-48 6-68Z" fill={METAL} />
      <path d="M212 64l66 62" stroke="#6f6e67" strokeWidth="7" strokeLinecap="round" />
      {/* bateria */}
      <rect x="86" y="462" width="176" height="42" rx="21" fill={METAL} />
      <rect x="100" y="470" width="148" height="7" rx="3.5" fill="#fff" opacity=".8" />
      <rect x="66" y="454" width="40" height="58" rx="10" fill="#898881" />
      <rect x="242" y="454" width="40" height="58" rx="10" fill="#898881" />
      <path d="M174 504v26a12 12 0 0 1-12 12h-14" fill="none" stroke={METAL} strokeWidth="16" strokeLinecap="round" />
      {/* szyba */}
      <rect x="340" y="0" width="470" height="600" fill="#fff" opacity=".34" />
      <path d="M380 0L340 90V190L430 0ZM700 0L380 600H450L770 0Z" fill="#fff" opacity=".45" />
      <rect x="332" width="12" height="600" fill="#898881" />
      <rect x="354" y="230" width="12" height="150" rx="6" fill={METAL} />
    </>
  );
}

export function KabinaBrud() {
  return (
    <>
      <g fill="none" stroke="#f3efe2" strokeWidth="7" strokeLinecap="round" opacity=".75">
        <path d="M382 0v196M420 0v262M462 0v150M508 0v240M556 0v186M610 0v250M668 0v140M724 0v220" />
      </g>
      <g fill="#f3efe2" opacity=".85">
        <circle cx="228" cy="86" r="6" />
        <circle cx="246" cy="104" r="8" />
        <circle cx="262" cy="118" r="5" />
        <circle cx="173" cy="214" r="6" />
        <circle cx="173" cy="262" r="8" />
        <circle cx="173" cy="292" r="5" />
      </g>
      <path d={siatka(5).map((w) => `M0 ${w * 100}H332`).join("")} stroke="#3c3527" strokeWidth="7" opacity=".55" />
    </>
  );
}

export function Kuchnia() {
  return (
    <>
      <rect width="800" height="600" fill="#f0efea" />
      {siatka(5).flatMap((w) =>
        siatka(8).map((k) => (
          <rect key={`${w}-${k}`} x={k * 112 - (w % 2 ? 56 : 0) + 3} y={168 + w * 46 + 3} width="106" height="40" rx="3" fill={(w + k) % 4 ? "#fbfbf8" : "#e4e3dc"} />
        )),
      )}
      {/* okap */}
      <rect x="150" y="-4" width="120" height="104" fill="#afaea7" />
      <path d="M150 96h120l92 70H58Z" fill="#c4c3bc" />
      <path d="M150 96h120l10 8H140Z" fill="#fff" opacity=".7" />
      <rect x="52" y="164" width="316" height="26" rx="4" fill="#93928b" />
      <circle cx="320" cy="177" r="5" fill="#f0efea" />
      <circle cx="340" cy="177" r="5" fill="#f0efea" />
      {/* garnek i płyta */}
      <rect x="132" y="312" width="156" height="78" rx="10" fill="#004d20" />
      <path d="M124 312h172" stroke="#003d19" strokeWidth="10" strokeLinecap="round" />
      <path d="M210 304v-12" stroke="#003d19" strokeWidth="14" strokeLinecap="round" />
      <path d="M126 338h-20M294 338h20" stroke="#003d19" strokeWidth="10" strokeLinecap="round" />
      <path d="M96 400v-8h228v8" fill="none" stroke="#22272a" strokeWidth="8" />
      {/* blat i piekarnik */}
      <rect y="400" width="800" height="22" fill="#3a403c" />
      <rect y="422" width="800" height="178" fill="#e2e1dc" />
      <rect x="60" y="422" width="300" height="178" fill="#b2b1aa" />
      {[104, 156, 264, 316].map((x) => (
        <g key={x}>
          <circle cx={x} cy="452" r="15" fill="#f5f6f2" />
          <path d={`M${x} 452v-11`} stroke="#22272a" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <rect x="84" y="484" width="252" height="130" rx="8" fill="#22272a" />
      <rect x="92" y="500" width="236" height="11" rx="5.5" fill="#e4e3de" />
      <path d="M420 422v178M610 422v178" stroke="#bfbeb7" strokeWidth="4" />
      <path d="M560 446v46M640 446v46" stroke="#898881" strokeWidth="8" strokeLinecap="round" />
    </>
  );
}

export function KuchniaBrud() {
  return (
    <>
      <path d="M58 164h310v30c-8 0-6 34-15 34s-6-26-16-26-8 70-18 70-7-58-18-58-9 22-19 22-8-34-20-34-8 92-18 92-8-80-20-80-9 34-18 34-8-34-20-34-6 58-16 58-9-62-20-62-8 20-16 20-7-28-16-28Z" fill="#8a5a14" opacity=".62" />
      <path d="M150 96h120l92 70H58Z" fill="#7a4d10" opacity=".4" />
      <path d={siatka(5).map((w) => `M0 ${168 + w * 46}H800`).join("")} stroke="#4a3716" strokeWidth="7" opacity=".5" />
    </>
  );
}

export function Sciana() {
  return (
    <>
      <rect width="800" height="600" fill="#eae9e2" />
      <rect y="548" width="800" height="52" fill="#fbfbf8" />
      <path d="M0 548h800" stroke="#c1c0b9" strokeWidth="3" />
      {/* futryna i drzwi */}
      <rect x="120" y="22" width="300" height="600" fill="#fbfbf8" />
      <path d="M120 600V22h300v578" fill="none" stroke="#c1c0b9" strokeWidth="3" />
      <rect x="146" y="48" width="248" height="600" fill="#f4f3ec" stroke="#c1c0b9" strokeWidth="3" />
      {[
        [84, 176],
        [296, 60],
        [392, 230],
      ].map(([y, h]) => (
        <g key={y}>
          <rect x="196" y={y} width="164" height={h} rx="3" fill="#ebeae1" />
          <path d={`M196 ${y + h}V${y}h164`} fill="none" stroke="#b6b5ae" strokeWidth="4" />
          <path d={`M196 ${y + h}h164V${y}`} fill="none" stroke="#fff" strokeWidth="4" />
        </g>
      ))}
      <rect x="160" y="300" width="22" height="92" rx="6" fill="#898881" />
      <path d="M171 324h50" stroke="#4f5a54" strokeWidth="13" strokeLinecap="round" />
      <circle cx="171" cy="368" r="5" fill="#22272a" />
      {/* włącznik */}
      <rect x="40" y="250" width="58" height="58" rx="8" fill="#fff" stroke="#c1c0b9" strokeWidth="3" />
      <path d="M69 254v50" stroke="#c1c0b9" strokeWidth="3" />
    </>
  );
}

export function ScianaBrud() {
  return (
    <>
      <path d="M22 238c18-30 78-34 96-6s10 84-20 100-74 4-84-26 0-54 8-68Z" fill="#6a5128" opacity=".42" className={s.plama} />
      <path d="M150 262c22-24 66-20 84 10s8 78-24 92-58-6-66-38-6-50 6-64Z" fill="#6a5128" opacity=".4" className={s.plama} />
      <path d="M0 0h800v40C640 74 560 30 420 62S160 40 0 84Z" fill="#8a6a2c" opacity=".34" className={s.plama} />
      <path d="M470 60c4 60-8 90 0 150M560 40c-6 70 8 120 2 190M660 50c6 60-6 80 0 130" fill="none" stroke="#8a6a2c" strokeWidth="9" strokeLinecap="round" opacity=".35" />
    </>
  );
}
