import s from "./style.module.css";

// Pokój w dniu zabiegu. Stan 0–3 ustawia okno, drzwi, roślinę, kota i ozonator (style.module.css).
const FALE = Array.from({ length: 9 }, (_, i) => {
  const y = 150 + i * 32;
  return `M-20 ${y}q60 -14 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0`;
}).join("");

const PRZECIAG = Array.from({ length: 9 }, (_, i) => {
  const y = 190 + i * 30;
  const cel = 168 + i * 17;
  return `M810 ${y}C760 ${y - 14} 720 ${cel + 16} 660 ${cel}S560 ${cel - 14} 500 ${cel - 4}`;
}).join("");

function Roslina({ className }: { className: string }) {
  return (
    <g className={className}>
      <path d="M0 -36C-6 -62 -30 -74 -44 -70C-40 -48 -22 -34 0 -34Z" fill="#004d20" />
      <path d="M0 -36C6 -70 28 -84 44 -80C42 -54 24 -36 0 -34Z" fill="#003d19" />
      <path d="M0 -34C-14 -64 -8 -92 4 -104C18 -88 16 -56 2 -34Z" fill="#004d20" />
      <path d="M-22 -36H22L16 0H-16Z" fill="#fff" />
      <path d="M-24 -40H24V-30H-24Z" fill="#fff" />
    </g>
  );
}

function Kot({ className }: { className: string }) {
  return (
    <g className={className} fill="#fff" stroke="#004d20" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M27 -5C50 -2 58 -22 48 -40" fill="none" />
      <path d="M-30 0C-34 -28 -20 -42 -16 -56H16C20 -42 34 -28 30 0Z" />
      <path d="M-22 -94L-13 -83Q0 -88 13 -83L22 -94Q28 -70 18 -60Q0 -48 -18 -60Q-28 -70 -22 -94Z" />
      <path d="M-8 -72V-69M8 -72V-69M-3 -62Q0 -59 3 -62M-10 0V-16M10 0V-16" fill="none" strokeWidth="3" />
    </g>
  );
}

export function Pokoj() {
  return (
    <svg
      viewBox="326 0 748 560"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={s.pokoj}
    >
      <rect width="1400" height="560" fill="#e9e8e0" />
      <rect y="470" width="1400" height="90" fill="#c5c4bd" />
      <rect y="456" width="1400" height="14" fill="#fff" />

      {/* Okno: widok, dwa skrzydła na zawiasach po bokach */}
      <rect x="440" y="96" width="290" height="244" fill="#fff" />
      <rect x="452" y="108" width="266" height="220" fill="#f9f8f3" />
      <path d="M452 268C500 236 540 250 580 264S670 236 718 252V328H452Z" fill="#c5c4bd" />
      <path d="M452 296C520 276 560 300 610 292S690 280 718 290V328H452Z" fill="#a7a69f" />
      <path d={PRZECIAG} className={s.przeciag} />
      <g className={`${s.skrzydlo} ${s.lewe}`}>
        <path d="M452 108H585V328H452ZM466 122V314H571V122Z" fill="#fff" fillRule="evenodd" stroke="#c5c4bd" strokeWidth="2" />
        <rect x="466" y="122" width="105" height="192" fill="#fff" fillOpacity="0.35" />
      </g>
      <g className={`${s.skrzydlo} ${s.prawe}`}>
        <path d="M585 108H718V328H585ZM599 122V314H704V122Z" fill="#fff" fillRule="evenodd" stroke="#c5c4bd" strokeWidth="2" />
        <rect x="599" y="122" width="105" height="192" fill="#fff" fillOpacity="0.35" />
        <path className={s.klamka} d="M592 206V232" stroke="#004d20" strokeWidth="6" strokeLinecap="round" />
      </g>
      <rect x="424" y="338" width="322" height="14" rx="3" fill="#fff" />
      <path d="M404 78H766" stroke="#004d20" strokeWidth="6" strokeLinecap="round" />
      <path d="M414 80H470C474 180 458 300 464 420H408C402 300 418 190 414 80Z" fill="#fafaf7" className={s.zaslona} />

      {/* Drzwi: za nimi klatka schodowa */}
      <path d="M816 470V132H996V470Z" fill="#fff" />
      <rect x="830" y="146" width="152" height="324" fill="#f9f8f3" />
      <rect x="830" y="430" width="152" height="40" fill="#dbdad3" />
      <g transform="translate(910 462) scale(0.86)">
        <Kot className={s.zaDrzwiami} />
      </g>
      <g transform="translate(860 466) scale(0.62)">
        <Roslina className={s.zaDrzwiami} />
      </g>
      <g className={s.drzwi}>
        <rect x="830" y="146" width="152" height="324" fill="#004d20" />
        <path d="M850 168H962V288H850ZM850 312H962V448H850Z" fill="none" stroke="#004d20" strokeWidth="3" />
        <path d="M842 306H862" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <g className={s.kartka}>
          <rect x="872" y="192" width="68" height="78" rx="3" fill="#fff" />
          <circle cx="906" cy="231" r="22" fill="#0d100e" />
          <path d="M893 231H919" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        </g>
      </g>

      <g transform="translate(652 338)">
        <Roslina className={s.wPokoju} />
      </g>
      <g transform="translate(606 506)">
        <Kot className={s.wPokoju} />
      </g>

      {/* Zabieg: ozonator i równe fale w całym pokoju */}
      <g className={s.zabieg}>
        <rect width="1400" height="560" fill="#004d20" opacity="0.16" />
        <path d={FALE} fill="none" stroke="#fff" strokeWidth="2" />
        <path d="M552 500V520M656 500V520" stroke="#0d100e" strokeWidth="8" strokeLinecap="round" />
        <path d="M580 412Q604 392 628 412" fill="none" stroke="#0d100e" strokeWidth="7" />
        <rect x="536" y="410" width="136" height="94" rx="10" fill="#0d100e" />
        <circle cx="580" cy="457" r="30" fill="none" stroke="#fafaf7" strokeWidth="3" />
        <circle cx="580" cy="457" r="19" fill="none" stroke="#fafaf7" strokeWidth="3" />
        <circle cx="580" cy="457" r="7" fill="#fafaf7" />
        <path d="M628 440H654M628 456H654M628 472H654" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
