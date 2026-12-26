import s from "./style.module.css";

const PISMO = "M4 14c5-9 8-9 7-2s4 6 8-2 6-5 5 1 5 5 9-2 7-6 7 0 6 4 11-2 7-3 8 1 6 3 12-3";

// Rysunek papierowej teczki z tym, co warto mieć przed sprzątaniem.
export function Teczka() {
  return (
    <div
      className={s.teczka}
      role="img"
      aria-label="Rysunek teczki, z której wystają trzy kartki: zdjęcia, numer szkody i zgoda na sprzątanie"
    >
      <div aria-hidden="true" className={s.teczkaSrodek}>
        <div className={s.teczkaTyl} />
        <div className={`${s.kartka} ${s.kartka1}`}>
          <b>Zdjęcia</b>
          <svg viewBox="0 0 160 150" fill="none">
            <g transform="rotate(4 100 90)">
              <rect x="50" y="52" width="104" height="80" rx="4" className={s.odbitka} />
              <path d="M58 76h40a8 8 0 0 1 8 8v8M58 86h30a8 8 0 0 1 8 8v-2M92 92h18" />
              <path d="M101 100c-5 7-7 9-7 13a7 7 0 0 0 14 0c0-4-2-6-7-13Z" className={s.woda} />
            </g>
            <g transform="rotate(-3 60 50)">
              <rect x="4" y="6" width="112" height="84" rx="4" className={s.odbitka} />
              <path d="M12 66h96v16H12z" className={s.woda} stroke="none" />
              <path d="M34 14v46M34 60 12 76M34 60h74M56 22h30v22H56zM71 22v22M12 66c8-4 16 4 24 0s16 4 24 0 16 4 24 0 16 4 24 0" />
            </g>
          </svg>
        </div>
        <div className={`${s.kartka} ${s.kartka2}`}>
          <b>Numer szkody</b>
          <svg viewBox="0 0 160 150" fill="none">
            <path d="M8 44h144M8 78h144M8 112h144" className={s.linijka} />
            <path d={PISMO} transform="translate(8 14) scale(1.6)" strokeWidth="1.6" />
            <path d="M12 58c30-4 78-4 126-1" strokeWidth="3" className={s.dlugopis} />
          </svg>
        </div>
        <div className={`${s.kartka} ${s.kartka3}`}>
          <b>Zgoda na sprzątanie</b>
          <svg viewBox="0 0 160 150" fill="none">
            <path d="M30 52c12 10 20 20 28 34C76 50 98 26 132 8" strokeWidth="9" className={s.dlugopis} />
            <path d="M8 122h144" className={s.linijka} />
          </svg>
        </div>
        <div className={s.teczkaPrzod}>
          <span>Zanim zaczniemy sprzątać</span>
        </div>
      </div>
    </div>
  );
}
