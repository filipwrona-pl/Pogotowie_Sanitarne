import type { ReactNode } from "react";
import s from "./style.module.css";

// Rysunki rzeczy do skrzyni. Jednostka siatki to 20, każda rzecz zaczyna się w punkcie 0,0.
export const J = 20;

const Karton = ({ w, h }: { w: number; h: number }) => (
  <>
    <rect className={s.f1} x="1.5" y="1.5" width={w - 3} height={h - 3} rx="2" />
    <path className={s.f0} d={`M${w / 2 - 7} 1.5h14v${h * 0.36}h-14z`} />
    <path className={s.cienka} d={`M${w - 22} ${h - 12}h12M${w - 22} ${h - 18}h12`} />
  </>
);

const Sloiki = ({ y, ile, pelne }: { y: number; ile: number; pelne: number[] }) =>
  Array.from({ length: ile }, (_, i) => (
    <g key={i}>
      <rect className={pelne.includes(i) ? s.f3 : s.f0} x={11 + i * 21} y={y - 23} width="15" height="22" rx="3.5" />
      <path className={s.gruba} d={`M${13 + i * 21} ${y - 25.5}h11`} />
    </g>
  ));

const Kolo = ({ x }: { x: number }) => (
  <>
    <circle className={s.pusta} cx={x} cy="53" r="24" />
    <path className={s.cienka} d={`M${x - 24} 53h48M${x} 29v48M${x - 17} 36l34 34M${x + 17} 36l-34 34`} />
  </>
);

const rysunki = {
  szafa: (
    <>
      <path className={s.f4} d="M8 190h12v8H8zM80 190h12v8H80z" />
      <rect className={s.f2} x="4" y="8" width="92" height="183" rx="2" />
      <rect className={s.f4} x="1.5" y="1.5" width="97" height="9" rx="2" />
      <path d="M50 11v146M4 157h92M50 157v34" />
      <rect className={s.pustaCienka} x="12" y="20" width="30" height="128" rx="2" />
      <rect className={s.pustaCienka} x="58" y="20" width="30" height="128" rx="2" />
      <path className={s.gruba} d="M46 80v16M54 80v16M22 174h10M68 174h10" />
    </>
  ),
  kanapa: (
    <>
      <path className={s.f4} d="M16 70h10v8H16zM154 70h10v8h-10z" />
      <rect className={s.f3} x="16" y="3" width="148" height="56" rx="11" />
      <path className={s.jasna} d="M90 9v30" />
      <rect className={s.f2} x="24" y="38" width="66" height="20" rx="6" />
      <rect className={s.f2} x="90" y="38" width="66" height="20" rx="6" />
      <rect className={s.f3} x="10" y="56" width="160" height="16" rx="3" />
      <rect className={s.f3} x="2" y="24" width="25" height="48" rx="9" />
      <rect className={s.f3} x="153" y="24" width="25" height="48" rx="9" />
    </>
  ),
  lodowka: (
    <>
      <path className={s.gruba} d="M14 117h8M58 117h8" />
      <rect className={s.f0} x="3" y="2" width="74" height="113" rx="7" />
      <path d="M3 40h74" />
      <path className={s.gruba} d="M66 16v14M66 50v24" />
    </>
  ),
  karton5x3: <Karton w={100} h={60} />,
  karton3x4: <Karton w={60} h={80} />,
  karton3x3: <Karton w={60} h={60} />,
  pralka: (
    <>
      <rect className={s.f0} x="2" y="2" width="56" height="76" rx="4" />
      <path d="M2 19h56" />
      <path className={s.gruba} d="M9 11h12" />
      <circle className={s.f3} cx="47" cy="10.5" r="3.5" />
      <circle className={s.f2} cx="30" cy="48" r="20" />
      <circle className={s.f0} cx="30" cy="48" r="12.5" />
    </>
  ),
  skrzynka: (
    <>
      <path className={s.f1} d="M2 6h56v13H2zM2 24h56v13H2zM2 42h56v13H2zM2 60h56v13H2z" />
      <path className={s.f2} d="M4 2h9v76H4zM47 2h9v76h-9z" />
    </>
  ),
  regal: (
    <>
      <rect className={s.f0} x="6" y="4" width="108" height="112" />
      <Sloiki y={39} ile={5} pelne={[0, 1, 3]} />
      <Sloiki y={77} ile={5} pelne={[2, 4]} />
      <Sloiki y={115} ile={5} pelne={[0, 2, 3]} />
      <path className={s.gruba} d="M4 2v116M116 2v116M4 4h112M4 40h112M4 78h112M4 116h112" />
    </>
  ),
  kufer: (
    <>
      <path className={s.f4} d="M2 78V26Q2 3 24 3h72q22 0 22 23v52z" />
      <path className={s.jasna} d="M2 34h116M26 4v74M94 4v74" />
      <rect className={s.f1} x="52" y="28" width="16" height="15" rx="2" />
    </>
  ),
  dywan: (
    <>
      <rect className={s.f3} x="18" y="2" width="100" height="36" rx="4" />
      <path className={s.jasna} d="M50 3v34M58 3v34M98 3v34M106 3v34" />
      <circle className={s.f1} cx="20" cy="20" r="18" />
      <path className={s.pusta} d="M20 20q4-5 7 0t-6 8q-11 0-11-9t12-10q13 1 13 13" />
    </>
  ),
  obraz: (
    <>
      <rect className={s.f4} x="2" y="2" width="56" height="76" rx="2" />
      <rect className={s.f0} x="10" y="10" width="40" height="60" />
      <circle className={s.f2} cx="38" cy="26" r="5" />
      <path className={s.f3} d="M10 70V54l13-15 10 11 6-6 11 12v14z" />
    </>
  ),
  stol: (
    <>
      <path className={s.f2} d="M9 15h13v63H9zM98 15h13v63H98z" />
      <path className={s.f1} d="M22 58h76v8H22z" />
      <rect className={s.f0} x="58" y="15" width="40" height="17" />
      <path className={s.gruba} d="M73 23.5h10" />
      <rect className={s.f4} x="2" y="6" width="116" height="10" rx="2" />
    </>
  ),
  narzedzia: (
    <>
      <path className={s.pusta} d="M20 13V4h20v9" />
      <rect className={s.f3} x="2" y="13" width="56" height="25" rx="3" />
      <path className={s.jasna} d="M3 23h54" />
      <rect className={s.f0} x="25" y="19" width="10" height="9" rx="1.5" />
    </>
  ),
  rower: (
    <>
      <Kolo x={27} />
      <Kolo x={93} />
      <path className={s.rama} d="M27 53l15-29h39L55 53zM55 53L39 17M93 53L78 13h11M32 16h14" />
      <circle className={s.f0} cx="55" cy="53" r="5.5" />
    </>
  ),
  narty: (
    <>
      <path className={s.f3} d="M2 198V16q0-9 3.5-14Q9 7 9 16v182z" />
      <path className={s.f2} d="M11 198V16q0-9 3.5-14Q18 7 18 16v182z" />
      <path className={s.gruba} d="M2 112h16" />
    </>
  ),
  walizka: (
    <>
      <path className={s.pusta} d="M21 12V3h18v9" />
      <rect className={s.f3} x="2" y="12" width="56" height="62" rx="6" />
      <path className={s.jasna} d="M15 13v60M45 13v60" />
      <path className={s.gruba} d="M11 77h6M43 77h6" />
    </>
  ),
  lozko: (
    <>
      <rect className={s.f0} x="12" y="32" width="138" height="22" rx="6" />
      <rect className={s.f1} x="16" y="21" width="38" height="16" rx="7" />
      <path className={s.f3} d="M62 29h82q7 0 7 7v20H62z" />
      <path className={s.f4} d="M8 54h144v10H8z" />
      <rect className={s.f2} x="2" y="3" width="10" height="75" rx="3" />
      <rect className={s.f2} x="148" y="24" width="10" height="54" rx="3" />
    </>
  ),
  szafka: (
    <>
      <path className={s.f4} d="M8 109h64v9H8z" />
      <rect className={s.f1} x="4" y="11" width="72" height="99" />
      <rect className={s.f4} x="1.5" y="2" width="77" height="9" rx="2" />
      <path d="M4 36h72M40 36v74" />
      <path className={s.gruba} d="M34 24h12M34 48v12M46 48v12" />
    </>
  ),
  krzeslo: (
    <>
      <path className={s.f2} d="M12 72h9v46h-9zM59 72h9v46h-9z" />
      <path className={s.pusta} d="M21 96h38" />
      <path className={s.f2} d="M12 4h9v60h-9zM59 4h9v60h-9z" />
      <path className={s.f3} d="M21 9h38v14H21zM21 31h38v11H21z" />
      <rect className={s.f3} x="6" y="62" width="68" height="13" rx="4" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type Rysunek = keyof typeof rysunki;
export const Rzecz = ({ co }: { co: Rysunek }) => rysunki[co];
