import s from "./style.module.css";

// Przekrój okapu: nawis i sople nad chodnikiem, odgrodzone miejsce pod spodem.
export function Okap() {
  return (
    <div
      role="img"
      aria-label="Rysunek okapu z nawisem śniegu i soplami. Miejsce pod nimi jest odgrodzone barierką."
      className={s.okap}
    >
      <svg viewBox="0 0 560 640" fill="none" aria-hidden="true">
        <g className={s.okapLinie}>
          <path d="M560 28L236 214V236H262L560 65" />
          <path d="M392 162V600M418 147V600" />
          <path d="M228 218C226 246 262 246 262 220" />
          <path d="M452 300H524V420H452ZM488 300V420M444 430H532" />
          <path d="M0 600H560" />
        </g>
        <path
          className={s.okapSnieg}
          d="M560 28V-20C500 14 420 62 340 106C290 134 236 152 208 178C186 198 184 226 200 240C212 248 222 238 224 226C226 216 232 215 238 212Z"
        />
        <path
          className={s.okapSnieg}
          d="M196 238C199 290 203 322 206 346C209 322 212 290 216 238ZM230 240C232 268 235 288 237 304C239 288 242 268 244 240ZM246 238C249 300 253 350 256 384C259 350 262 300 264 236Z"
        />
        <path className={s.strefa} d="M112 600H392V618H112Z" />
        <path className={s.okapLinie} d="M126 618L144 600M162 618L180 600M198 618L216 600M234 618L252 600M270 618L288 600M306 618L324 600M342 618L360 600" />
        <g className={s.barierka}>
          <path d="M30 496V600M96 496V600M18 600H42M84 600H108" />
          <path d="M18 508H108V528H18ZM18 546H108V566H18Z" />
        </g>
      </svg>
      <span className={s.podpis} style={{ left: "5%", top: "18%" }}>
        nawis śniegu
      </span>
      <span className={s.podpis} style={{ left: "13%", top: "46%" }}>
        sople
      </span>
      <span className={s.podpis} style={{ left: "24%", top: "85%" }}>
        tu nie wchodź
      </span>
    </div>
  );
}
