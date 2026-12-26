import s from "./style.module.css";

// Uchylone drzwi mieszkania. Skrzydło obraca się w CSS (perspektywa), reszta to rysunek linią.
// Układ rysunku: 560 × 640, próg na wysokości 540.
export function Drzwi() {
  return (
    <div className={s.drzwi} role="img" aria-label="Rysunek uchylonych drzwi mieszkania, zza których pada światło">
      <div className={s.swiatlo} />
      <div className={s.otwor}>
        <svg viewBox="0 0 260 490" fill="none" aria-hidden="true" className={s.wnetrze}>
          <path d="M0 418H260" />
          <path d="M176 418V404H260" />
          <path d="M184 118H300V268H184ZM242 118V268M184 190H300" />
          <path d="M174 268H310" strokeWidth="3" />
        </svg>
        <div className={s.skrzydlo}>
          <svg viewBox="0 0 260 490" fill="none" aria-hidden="true">
            <path d="M1 1H259V489H1Z" strokeWidth="2" />
            <path d="M34 38H226V206H34ZM34 268H226V452H34Z" />
            <path d="M46 50H214V194H46ZM46 280H214V440H46Z" opacity="0.5" />
            <circle cx="130" cy="122" r="5" strokeWidth="2" />
            <path d="M234 222V262" strokeWidth="9" strokeLinecap="round" />
            <path d="M234 236H204" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <svg viewBox="0 0 560 640" fill="none" aria-hidden="true" className={s.oscieznica}>
        <path d="M124 540V24H436V540" strokeWidth="2.4" />
        <path d="M148 540V48H412V540" strokeWidth="1.6" />
        <path d="M124 24L148 48M436 24L412 48" strokeWidth="1.2" opacity="0.6" />
        <path d="M-30 540H148M412 540H1600M-30 522H124M436 522H1600" strokeWidth="1.6" opacity="0.55" />
        <path d="M148 540H412" strokeWidth="2.4" />
        <path d="M478 262H502V306H478Z" strokeWidth="1.6" opacity="0.8" />
        <circle cx="490" cy="284" r="6" strokeWidth="1.6" opacity="0.8" />
      </svg>
    </div>
  );
}
