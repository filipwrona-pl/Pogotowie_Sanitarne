import { bezSierot } from "@/lib/tekst";

// Masa 1 m³ w kg: dolna i górna granica.
export const RODZAJE = [
  { id: "swiezy", nazwa: "Świeży", opis: "dopiero spadł", od: 100, do: 200 },
  { id: "osiadly", nazwa: "Osiadły", opis: "leży od kilku dni", od: 200, do: 350 },
  { id: "mokry", nazwa: "Mokry", opis: "po odwilży", od: 400, do: 800 },
  { id: "lod", nazwa: "Lód", opis: "zamarznięta warstwa", od: 900, do: 900 },
] as const;

const OSOBA = 80;
const AUTO = 1.5;

const zaokr = (kg: number) => (kg < 100 ? Math.round(kg / 5) * 5 : Math.round(kg / 10) * 10);
export const liczba = (n: number) => {
  const [calosc, ulamek] = String(n).split(".");
  return calosc.replace(/\B(?=(\d{3})+$)/g, "\u00a0") + (ulamek ? `,${ulamek}` : "");
};
const tony = (t: number) => liczba(t < 10 ? Math.max(0.1, Math.round(t * 10) / 10) : Math.round(t));
const odmiana = (n: number, [jeden, kilka, wiele]: readonly [string, string, string]) =>
  n === 1 ? jeden : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? kilka : wiele;

function osoby(kg: number) {
  const n = Math.round(kg / OSOBA);
  if (n < 1) return "To mniej niż waży jedna dorosła osoba.";
  if (n === 1) return "Tak, jakby na każdym metrze dachu stała dorosła osoba.";
  return `Tak, jakby na każdym metrze dachu ${odmiana(n, ["stała", "stały", "stało"])} ${n}\u00a0${odmiana(n, ["dorosła osoba", "dorosłe osoby", "dorosłych osób"])}.`;
}

function auta(t: number) {
  const n = Math.round(t / AUTO);
  if (n < 1) return "To mniej niż waży samochód osobowy.";
  return `Mniej więcej tyle ${odmiana(n, ["waży", "ważą", "waży"])} ${liczba(n)}\u00a0${odmiana(n, ["samochód osobowy", "samochody osobowe", "samochodów osobowych"])}.`;
}

export const START = { rodzaj: "mokry", cm: 30, m2: 200 };

// Wszystkie napisy zależne od ustawień. Klucz to wartość atrybutu data-pole.
export function napisy({ rodzaj, cm, m2 }: typeof START) {
  const r = RODZAJE.find((x) => x.id === rodzaj)!;
  const od = zaokr((r.od * cm) / 100);
  const max = zaokr((r.do * cm) / 100);
  const tOd = tony((od * m2) / 1000);
  const tDo = tony((max * m2) / 1000);
  const okolo = od === max ? "około" : "nawet";
  return {
    max,
    okolo,
    kg: liczba(max),
    cm: `${cm} cm`,
    osoby: bezSierot(osoby(max)),
    dolna: od === max ? "" : `Dolna granica dla takiego śniegu to ${liczba(od)}\u00a0kg.`,
    tony: m2 ? `${tOd === tDo ? `około ${tDo}` : `od ${tOd} do ${tDo}`}\u00a0t` : "",
    auta: m2 ? bezSierot(auta((max * m2) / 1000)) : "Wpisz powierzchnię, a policzymy cały dach.",
    rysunek: `Wycinek dachu metr na metr, na nim ${cm} cm śniegu`,
    grubosc: `${cm} cm, ${okolo} ${max} kg na metr kwadratowy`,
  };
}
