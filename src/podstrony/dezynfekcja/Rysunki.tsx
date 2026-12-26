// Rysunki cienką linią. Części z data-miejsce zapalają się razem z kółkiem (style.module.css).
type Props = { zapalone: (id: string) => boolean };

const m = (id: string, zapalone: Props["zapalone"]) => ({ "data-miejsce": id, "data-on": zapalone(id) || undefined });

const STOPNI = 8;
const schody = `M212 370${Array.from({ length: STOPNI }, () => "v-17h20").join("")}`;
const tralki = Array.from({ length: STOPNI }, (_, i) => `M${222 + i * 20} ${353 - i * 17}v-94`).join("");

export function RysunekKlatki({ zapalone }: Props) {
  return (
    <svg viewBox="0 0 720 392" fill="none" aria-hidden="true">
      {/* strop, ściana zewnętrzna i podłoga */}
      <path d="M0 40H720M0 370H720M0 378H720" />
      {/* drzwi wejściowe do budynku z szybą */}
      <path d="M64 370V122H160V370M72 370V130H152V370" />
      <path data-cienka d="M84 144H140V316H84ZM84 206L140 150M84 236L140 180" />
      <path d="M144 236V276" strokeWidth="3" />
      {/* domofon */}
      <g {...m("domofon", zapalone)}>
        <rect x="24" y="196" width="28" height="56" rx="4" />
        <path data-cienka d="M38 196V156" />
        <path d="M31 206H45M31 211H45M31 216H45M35 238H41" />
      </g>
      <g {...m("swiatlo", zapalone)}>
        <path data-cienka d="M188 230V196" />
        <rect x="178" y="230" width="20" height="20" rx="3" />
        <path d="M188 234V246" />
      </g>
      {/* schody i poręcz */}
      <path d={schody} />
      <path data-cienka d={tralki} />
      <g {...m("porecz", zapalone)}>
        <path data-cienka d="M310 184L288 154" />
        <path d="M206 273L222 259L372 131" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M372 40V370" />
      {/* winda */}
      <path d="M398 370V118H494V370M406 370V126H486V370M446 126V370" />
      <path data-cienka d="M424 96H468V108H424ZM440 105L446 99L452 105" />
      <g {...m("winda", zapalone)}>
        <path data-cienka d="M524 218V178" />
        <rect x="514" y="218" width="20" height="44" rx="4" />
        <path d="M519 233L524 228L529 233M519 247L524 252L529 247" />
      </g>
      {/* drzwi mieszkania */}
      <path d="M572 370V118H680V370M580 370V126H672V370" />
      <path data-cienka d="M594 142H658V222H594ZM594 268H658V350H594Z" />
      <circle cx="626" cy="182" r="4" />
      <g {...m("klamka", zapalone)}>
        <path data-cienka d="M662 262V300" />
        <path d="M662 236V262M662 246H642" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M719 40V370" />
    </svg>
  );
}

export function RysunekMieszkania({ zapalone }: Props) {
  return (
    <svg viewBox="0 0 720 392" fill="none" aria-hidden="true">
      <path d="M0 40H720M1 40V370M706 40V370" />
      <g {...m("podloga", zapalone)}>
        <rect data-plama x="0" y="370" width="706" height="8" stroke="none" />
        <path d="M0 370H720M0 378H720" />
      </g>
      <g {...m("listwa", zapalone)}>
        <rect data-plama x="1" y="358" width="469" height="12" stroke="none" />
        <path d="M1 358H470" />
      </g>
      <g {...m("wlacznik", zapalone)}>
        <rect x="38" y="230" width="20" height="20" rx="3" />
        <path data-cienka d="M48 230V194" />
        <path d="M48 234V246" />
      </g>
      {/* okno i zasłona */}
      <path d="M112 96H268V214H112ZM190 96V214" />
      <path data-cienka d="M120 104H182V206H120ZM198 104H260V206H198ZM128 160L166 112M206 160L244 112" />
      <path d="M92 82H288" strokeWidth="3" strokeLinecap="round" />
      <g {...m("parapet", zapalone)}>
        <path d="M100 216H280V224H100Z" />
      </g>
      {/* grzejnik */}
      <path data-cienka d="M128 266H252V326H128ZM144 266V326M160 266V326M176 266V326M192 266V326M208 266V326M224 266V326M240 266V326" />
      {/* lampa i fotel */}
      <path d="M370 40V92M346 118C346 100 356 92 370 92S394 100 394 118Z" />
      <path d="M292 354V288C292 262 302 252 316 252C330 252 336 262 336 280V312H364V354ZM336 312L330 330H292M364 326H330" />
      <path d="M300 354V370M356 354V370" />
      {/* łazienka */}
      <path d="M470 40V370M478 40V370" />
      <path data-cienka d="M478 180H706M478 218H706M478 256H706M478 294H706M478 332H706M516 180V370M592 180V370M630 180V370M668 180V370" opacity="0.55" />
      <path data-tlo d="M526 62H578V118H526Z" />
      <path data-cienka d="M536 98L556 74" />
      <path data-tlo d="M514 262H590C590 286 576 296 564 298V370H540V298C528 296 514 286 514 262Z" />
      <g {...m("bateria", zapalone)}>
        <path data-cienka d="M552 232V194" />
        <path d="M552 262V240C552 230 536 230 536 242M552 246H564" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path data-tlo d="M656 268H698V316H656Z" />
      <path data-tlo d="M612 316H698C696 340 684 348 676 350V370H640V350C624 346 612 334 612 316Z" />
      <path d="M612 316H698" strokeWidth="3" strokeLinecap="round" />
      <g {...m("spluczka", zapalone)}>
        <path data-cienka d="M676 264V224" />
        <path d="M652 266H702" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

// Przekrój powierzchni: po lewej krople środka zatrzymane na brudzie, po prawej rozlane po umytej powierzchni.
const kreski = Array.from({ length: 30 }, (_, i) => `M${i * 20 + 14} 118L${i * 20} 134`).join("");
const kropla = (x: number, y: number) =>
  `M${x} ${y - 30}C${x + 5} ${y - 18} ${x + 11} ${y - 13} ${x + 11} ${y - 6}A11 11 0 1 1 ${x - 11} ${y - 6}C${x - 11} ${y - 13} ${x - 5} ${y - 18} ${x} ${y - 30}Z`;

export function PrzekrojBrud() {
  return (
    <svg viewBox="0 0 600 140" fill="none" aria-hidden="true">
      <path
        data-brud
        d="M0 118V88C24 70 46 92 74 82C104 70 118 62 146 74C176 88 196 90 226 78C262 62 286 68 312 80C344 94 366 90 392 76C424 60 446 66 474 80C504 94 530 86 552 74C572 64 588 72 600 78V118Z"
      />
      <path data-cienka d={kreski} />
      <path d="M0 118H600" />
      <g data-krople>
        {[[60, 72], [150, 62], [256, 57], [352, 73], [438, 51], [536, 66]].map(([x, y]) => (
          <path key={x} d={kropla(x, y)} />
        ))}
      </g>
    </svg>
  );
}

export function PrzekrojCzysty() {
  return (
    <svg viewBox="0 84 600 56" fill="none" aria-hidden="true">
      <path data-cienka d={kreski} />
      <path d="M0 118H600" />
      <path data-film d="M22 118C26 104 40 104 60 104H540C560 104 574 104 578 118Z" />
    </svg>
  );
}

export function RysunekDrzwi({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 400" fill="none" aria-hidden="true" className={className}>
      <path d="M0 384H240M28 384V20H212V384M40 384V32H200V384" />
      <path data-tlo d="M40 32L150 62V398L40 384Z" />
      <path data-cienka d="M58 62L132 82V196L58 188ZM58 222L132 232V360L58 348Z" />
      <path d="M138 214V238M138 222H120" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
