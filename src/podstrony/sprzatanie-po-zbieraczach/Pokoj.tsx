import { Fragment, type CSSProperties } from "react";
import { bezSierot } from "@/lib/tekst";
import { Przedmiot, Stosy, goraStosu, type Rzecz, type Stos } from "./Rzeczy";
import { SameEtapy } from "./SameEtapy";
import s from "./style.module.css";

// Pokój opróżnia się etapami. Stan trzyma wybrane pole radio, a rysunkiem steruje CSS (:has). SameEtapy tylko przełącza kolejne pola.
const ETAPY = [
  { nazwa: "Przed", tekst: "Rzeczy stoją od podłogi po sufit. Do okna i kaloryfera nie da się dojść." },
  { nazwa: "Przejście", tekst: "Najpierw robimy bezpieczną drogę od drzwi w głąb mieszkania. Zdejmujemy to, co może spaść." },
  { nazwa: "Wybór", tekst: "Dokumenty, zdjęcia i cenne rzeczy odkładamy w jedno miejsce. Zostają tam do końca." },
  { nazwa: "Pusto", tekst: "Resztę wynosimy i wywozimy, także stare meble. Widać podłogę i to, co trzeba umyć." },
  { nazwa: "Czysto", tekst: "Myjemy okna, ściany i podłogi, a potem usuwamy zapach. Odłożone rzeczy czekają na Ciebie." },
];

// Znika pierwsze: droga od drzwi do okna.
const DROGA_TYL: Stos[] = [
  { x: 610, y: 512, rzeczy: [["pudlo", 86, 70], ["gazety", 82, 44, 3], ["pudlo", 80, 66, 4], ["walizka", 84, 50, 1], ["otwarte", 70, 62, 6], ["ksiazki", 62, 48, 10], ["pudlo", 70, 60, 6], ["gazety", 64, 40, 8]] },
  { x: 704, y: 512, rzeczy: [["komoda", 92, 150], ["pudlo", 82, 60, 4], ["gazety", 78, 46, 6], ["telewizor", 92, 70, 0], ["walizka", 84, 52, 2], ["pudlo", 74, 58, 8], ["gazety", 66, 34, 10]] },
];
const DROGA_PRZOD: Stos[] = [
  { x: 560, y: 574, rzeczy: [["pudlo", 116, 86], ["ksiazki", 98, 58, 8], ["walizka", 106, 60, 4], ["pudlo", 96, 72, 10], ["gazety", 84, 44, 14], ["worek", 84, 66, 14]] },
  { x: 716, y: 574, rzeczy: [["worek", 124, 118], ["pudlo", 100, 70, 10], ["gazety", 92, 50, 14], ["pudlo", 88, 66, 16], ["krzeslo", 76, 120, 20, 180]] },
];
// Znika przy odkładaniu: na tym miejscu staje stół z rzeczami, które zostają.
const WYBOR: Stos[] = [
  { x: 892, y: 628, rzeczy: [["pudlo", 124, 88], ["gazety", 112, 50, 6], ["pudlo", 100, 66, 10]] },
  { x: 1046, y: 628, rzeczy: [["walizka", 140, 80], ["ksiazki", 112, 62, 14]] },
];
// Wyjeżdża na końcu.
const RESZTA_TYL: Stos[] = [
  { x: 196, y: 508, rzeczy: [["komoda", 118, 236], ["walizka", 104, 56, 6], ["pudlo", 92, 68, 10], ["gazety", 84, 40, 14], ["pudlo", 74, 50, 18]] },
  { x: 328, y: 508, rzeczy: [["pudlo", 108, 82], ["telewizor", 112, 98, 0], ["gazety", 96, 48, 6], ["pudlo", 92, 66, 8], ["walizka", 90, 54, 8], ["ksiazki", 74, 48, 14], ["otwarte", 72, 62, 16]] },
  { x: 452, y: 508, rzeczy: [["komoda", 104, 172], ["pudlo", 88, 66, 8], ["walizka", 90, 54, 6], ["ksiazki", 78, 50, 10], ["gazety", 76, 40, 12], ["worek", 78, 62, 10]] },
  { x: 812, y: 508, rzeczy: [["pudlo", 100, 76], ["walizka", 98, 58, 2], ["gazety", 86, 44, 6], ["pudlo", 86, 66, 6], ["ksiazki", 72, 46, 12], ["walizka", 80, 48, 8], ["pudlo", 68, 52, 14], ["gazety", 60, 28, 16]] },
  { x: 930, y: 508, rzeczy: [["komoda", 122, 240], ["pudlo", 100, 72, 10], ["gazety", 90, 44, 14], ["otwarte", 82, 74, 18]] },
  { x: 1070, y: 508, rzeczy: [["pudlo", 116, 90], ["ksiazki", 100, 60, 8], ["pudlo", 104, 80, 4], ["walizka", 98, 56, 8], ["pudlo", 88, 66, 12], ["gazety", 80, 40, 14], ["ksiazki", 70, 44, 18]] },
];
const RESZTA_PRZOD: Stos[] = [
  { x: 60, y: 580, rzeczy: [["pudlo", 130, 100], ["walizka", 122, 68, 4], ["pudlo", 110, 80, 10], ["gazety", 96, 50, 16], ["otwarte", 92, 76, 16]] },
  { x: 224, y: 584, rzeczy: [["worek", 140, 130], ["pudlo", 112, 78, 12], ["ksiazki", 94, 56, 20]] },
  { x: 1206, y: 580, rzeczy: [["pudlo", 140, 104], ["gazety", 124, 62, 8], ["walizka", 126, 70, 6], ["pudlo", 108, 78, 14], ["ksiazki", 92, 52, 20]] },
];
const RESZTA_BLISKO: Stos[] = [
  { x: -40, y: 652, rzeczy: [["walizka", 170, 100], ["gazety", 140, 64, 14], ["pudlo", 120, 84, 22]] },
  { x: 152, y: 650, rzeczy: [["pudlo", 140, 96], ["garnki", 96, 78, 20]] },
  { x: 330, y: 646, rzeczy: [["ksiazki", 128, 78], ["gazety", 108, 40, 10]] },
  { x: 1262, y: 654, rzeczy: [["worek", 168, 164]] },
];

// Na stole i wcześniej, na wierzchu stosów, z których rzeczy są zdejmowane.
const BLAT = 540;
const ZOSTAJE: { r: Rzecz; x: number; z: { x: number; y: number } }[] = [
  { r: ["ramka", 52, 66], x: 906, z: { x: 940, y: goraStosu(WYBOR[0]) } },
  { r: ["teczka", 70, 50], x: 968, z: { x: 1080, y: goraStosu(WYBOR[1]) } },
  { r: ["zegar", 48, 52], x: 1048, z: { x: 278, y: goraStosu(RESZTA_PRZOD[1]) } },
  { r: ["szkatulka", 62, 40], x: 1106, z: { x: 1246, y: goraStosu(RESZTA_PRZOD[2]) } },
  { r: ["album", 74, 26], x: 968, z: { x: 360, y: goraStosu(RESZTA_BLISKO[2]) } },
];

const O = { x: 560, y: 88, w: 280, h: 262 }; // okno
// Deski podłogi zbiegają się w jednym punkcie za oknem.
const DESKI = Array.from({ length: 17 }, (_, i) => 190 + i * 63.75)
  .map((x) => `M${x} 490L${(700 + (x - 700) * 1.727).toFixed(1)} 650`)
  .join("");

function Rysunek() {
  return (
    <svg viewBox="0 0 1400 640" className={s.rysunek} aria-hidden="true">
      <path d="M190 490V40H1210V490M190 40L0 -46M1210 40L1400 -46M190 490L0 572M1210 490L1400 572" fill="none" />
      <path d="M190 478H1210M190 490H1210" fill="none" />
      <path d={DESKI} fill="none" opacity="0.45" />
      <path d="M700 0V46M672 76Q676 46 700 46T728 76Z" />

      <polygon className={s.swiatlo} points="566,494 834,494 956,640 444,640" />
      <g className={s.brud} fill="none">
        <path d="M190 78Q232 74 246 40M190 108Q256 98 276 40M190 40L262 104" />
        <path d="M322 140v150M330 140v118M338 146v170M1066 120v136M1074 120v176M1082 128v110M960 170v90M968 176v132" opacity="0.6" />
        <path d="M300 560q40 -16 90 -4t78 16q-60 20 -112 12t-56 -24M1000 526q36 -10 70 0t18 16q-50 8 -80 0t-8 -16M640 584q30 -10 64 0t10 14q-40 8 -66 0t-8 -14" opacity="0.7" />
      </g>

      <rect x={O.x - 12} y={O.y - 12} width={O.w + 24} height={O.h + 24} rx="2" />
      <rect className={s.szyba} x={O.x} y={O.y} width={O.w} height={O.h} />
      <path className={s.widok} d="M560 292q40 -22 74 -6t60 -12q46 -28 84 -4t62 0M604 280v-44M604 262q-24 -6 -20 -30t20 -28q18 4 20 28t-20 30M782 262v-38M782 246q-17 -4 -14 -22t14 -20q14 2 14 20t-14 22" fill="none" />
      <g className={s.zamkniete} fill="none">
        <path d={`M700 ${O.y}V${O.y + O.h}M700 158H560M700 158H840M570 98h120v242h-120zM710 98h120v242h-120z`} />
        <path d="M584 300l60 -74M600 320l74 -92M728 214l60 -76M736 236l74 -92" opacity="0.5" />
      </g>
      <g className={s.otwarte}>
        <path d={`M560 ${O.y}L486 66V372L560 350ZM550 104L498 88V350L550 336ZM840 ${O.y}L914 66V372L840 350ZM850 104L902 88V350L850 336Z`} fillRule="evenodd" />
      </g>
      <path d="M540 362H860V372H540Z" />
      <path d="M588 392H812V470H588ZM612 392V470M636 392V470M660 392V470M684 392V470M708 392V470M732 392V470M756 392V470M780 392V470M812 456h16v34" />

      <Stosy stosy={RESZTA_TYL} className={s.reszta} />
      <Stosy stosy={DROGA_TYL} className={s.droga} />
      <Stosy stosy={RESZTA_PRZOD} className={s.reszta} />
      <Przedmiot r={["lampa", 78, 400]} x={414} y={584} i={2} className={s.reszta} />
      <Przedmiot r={["dywan", 46, 380]} x={1150} y={590} i={3} className={s.reszta} />
      <Stosy stosy={DROGA_PRZOD} className={s.droga} />
      <Stosy stosy={RESZTA_BLISKO} className={s.reszta} />

      <g className={s.stol}>
        <ellipse cx="1040" cy="620" rx="196" ry="18" className={s.miejsce} />
        <path d={`M902 ${BLAT + 10}l-8 88h10l12 -88zM1178 ${BLAT + 10}l8 88h-10l-12 -88z`} />
        <rect x="884" y={BLAT} width="312" height="11" rx="3" />
      </g>
      <Stosy stosy={WYBOR} className={s.wybor} />
      <Przedmiot r={["rower", 258, 164]} x={584} y={632} i={0} className={s.droga} />

      <g className={s.zostaje}>
        {ZOSTAJE.map(({ r, x, z }, i) => {
          const y = r[0] === "album" ? BLAT - 50 : BLAT;
          return (
            <g key={r[0]} className={s.przenies} style={{ "--x": `${z.x - x}px`, "--y": `${z.y - y}px`, "--i": i } as CSSProperties}>
              <Przedmiot r={r} x={x} y={y} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function Pokoj() {
  return (
    <SameEtapy ile={ETAPY.length} className={s.etapy}>
      <legend className="sr-only">Etapy sprzątania pokoju</legend>
      <div data-scena="" className={s.scena}>
        <Rysunek />
        <span className={s.podpis}>Zostaje dla&nbsp;Ciebie</span>
      </div>
      <div className={s.wybierak}>
        {ETAPY.map((e, i) => (
          <Fragment key={e.nazwa}>
            <label className={s.etap}>
              <input id={`wybierz-${i}`} type="radio" name="etap" aria-label={e.nazwa} value={i} defaultChecked={i === 0} aria-describedby={`etap-${i}`} />
              <span>{e.nazwa}</span>
            </label>
            <p id={`etap-${i}`} data-etap={i} className={s.opis}>
              <label htmlFor={`wybierz-${i}`}>{bezSierot(e.tekst)}</label>
            </p>
          </Fragment>
        ))}
      </div>
    </SameEtapy>
  );
}
