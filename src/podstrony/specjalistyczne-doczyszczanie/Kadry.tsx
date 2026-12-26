import s from "./style.module.css";

// Dwa ujęcia tej samej łazienki: całe pomieszczenie od progu i zbliżenie plamy z monetą.
const PLAMA = "M0 24C-4 8 18-6 40 2s26 4 44 12 14 34-6 42-30-2-48 2S4 44 0 24Z";

export function Kadry() {
  return (
    <div className={s.kadry} role="img" aria-label="Rysunek: łazienka widziana od progu i plama na podłodze z bliska, obok niej moneta">
      <svg viewBox="0 0 660 560" fill="none" stroke="#bfe3cb" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <defs>
          <clipPath id="kadr-a">
            <rect x="1" y="1" width="560" height="420" rx="12" />
          </clipPath>
          <clipPath id="kadr-b">
            <rect x="330" y="250" width="329" height="309" rx="12" />
          </clipPath>
        </defs>
        <g clipPath="url(#kadr-a)">
          <rect width="562" height="422" fill="#003d19" stroke="none" />
          {/* ściany i podłoga w perspektywie */}
          <path d="M150 60H420V270H150ZM150 60L0-30M420 60L562-34M150 270L0 420M420 270L562 412" />
          <path d="M204 270L110 422M258 270L226 422M312 270L342 422M366 270L458 422M126 294H446M92 328H480M44 376H528" opacity=".55" />
          <path d="M150 165H420M150 218H420M218 60V270M286 60V270M354 60V270M150 112H420" opacity=".3" />
          {/* wanna i bateria */}
          <path d="M0 262L132 226H176V250L160 318L0 398Z" fill="#004d20" />
          <path d="M0 290L138 250H176M0 398L160 318" />
          <path d="M150 196h22a10 10 0 0 1 10 10v10M156 196v-14M168 196v-14" />
          {/* umywalka z lustrem */}
          <path d="M312 192h92v14a26 26 0 0 1-26 26h-40a26 26 0 0 1-26-26ZM350 232v38M366 232v38M358 192v-16h-12" fill="#004d20" />
          <rect x="322" y="84" width="72" height="78" rx="6" fill="#004d20" />
          <path d="M336 122l24-24M340 142l40-40" opacity=".55" />
          <path d={PLAMA} transform="translate(238 314) scale(.62 .36)" fill="#bfe3cb" stroke="none" opacity=".9" />
        </g>
        <rect x="1" y="1" width="560" height="420" rx="12" />
        <path d="M222 304v-12h14M294 292h14v12M222 334v12h14M294 346h14v-12" stroke="#fff" strokeWidth="3" />
        {/* zbliżenie */}
        <rect x="318" y="238" width="342" height="322" rx="18" fill="#004d20" stroke="none" />
        <g clipPath="url(#kadr-b)">
          <rect x="330" y="250" width="330" height="310" fill="#fafaf7" stroke="none" />
          <path d="M452 240V570M330 372H670M584 240V570M330 504H670" stroke="#c5ccc4" strokeWidth="8" />
          <path d={PLAMA} transform="translate(382 330) scale(1.9)" fill="#6f7a60" stroke="none" opacity=".42" />
          <path d={PLAMA} transform="translate(404 344) scale(1.4)" fill="#4c573f" stroke="none" opacity=".5" />
          <circle cx="602" cy="410" r="27" fill="#d6dcd5" stroke="#4a524d" />
          <circle cx="602" cy="410" r="20" stroke="#4a524d" strokeDasharray="1 5" />
          <path d="M597 402l7-4v24" stroke="#4a524d" strokeWidth="4" />
        </g>
      </svg>
      <span aria-hidden="true" className={s.kadrA}>
        Od progu
      </span>
      <span aria-hidden="true" className={s.kadrB}>
        Z bliska
      </span>
    </div>
  );
}
