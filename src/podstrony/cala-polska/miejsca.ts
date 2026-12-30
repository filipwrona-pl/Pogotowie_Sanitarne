import { opinie } from "@/lib/dane";
import { x, y } from "@/lib/planMapy";

// Siedziba i dwa oddziały: odległość liczy się od najbliższego.
export const bazy = [
  { nazwa: "Gliwice", skad: "od Gliwic", szer: 50.294, dl: 18.668 },
  { nazwa: "Wrocław", skad: "od Wrocławia", szer: 51.108, dl: 17.038 },
  { nazwa: "Zakopane", skad: "od Zakopanego", szer: 49.299, dl: 19.949 },
];
type Baza = (typeof bazy)[number];

function odleglosc(a: Baza, szer: number, dl: number) {
  const r = Math.PI / 180;
  const h =
    Math.sin(((szer - a.szer) * r) / 2) ** 2 +
    Math.cos(szer * r) * Math.cos(a.szer * r) * Math.sin(((dl - a.dl) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

const najblizsza = (szer: number, dl: number) =>
  bazy.reduce((a, b) => (odleglosc(b, szer, dl) < odleglosc(a, szer, dl) ? b : a));

// Zaokrąglenie do 10 km, a poniżej 50 km do 5 km.
const zaokraglij = (km: number) => {
  const krok = km < 50 ? 5 : 10;
  return Math.round(km / krok) * krok;
};

// Łuk wybrzuszony na północ, żeby linie nie zlewały się z trasą po prostej.
function luk(a: Baza, szer: number, dl: number) {
  const [ax, ay, bx, by] = [x(a.dl) * 1.05, y(a.szer), x(dl) * 1.05, y(szer)];
  const [dx, dy] = [bx - ax, by - ay];
  const znak = dx >= 0 ? 1 : -1;
  const cx = (ax + bx) / 2 + dy * 0.24 * znak;
  const cy = (ay + by) / 2 - dx * 0.24 * znak;
  return `M${ax.toFixed(2)} ${ay.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${bx.toFixed(2)} ${by.toFixed(2)}`;
}

// podpis: miejsce nazwy względem kropki. „lista”: miasto tuż przy Gliwicach, nazwa stoi w słupku za granicą.
const punkty = [
  { podpis: "prawo", nazwa: "Warszawa", szer: 52.23, dl: 21.01 },
  { podpis: "pod", nazwa: "Przemyśl", szer: 49.784, dl: 22.767 },
  { podpis: "prawo", nazwa: "Piotrków Trybunalski", szer: 51.405, dl: 19.703 },
  { podpis: "lista", nazwa: "Jastrzębie-Zdrój", szer: 49.955, dl: 18.574 },
  { podpis: "lista", nazwa: "Katowice", szer: 50.264, dl: 19.024 },
  { podpis: "lista", nazwa: "Chorzów", szer: 50.298, dl: 18.954 },
  { podpis: "lista", nazwa: "Bytom", szer: 50.348, dl: 18.916 },
] as const;

export const miejsca = punkty.flatMap((p) => {
  // Z Katowic jest kilka opinii: na mapie ta o sprzątaniu.
  const z = opinie.filter((o) => o.miasto === p.nazwa);
  const opinia = z.find((o) => o.usluga === "Sprzątanie") ?? z[0];
  const baza = najblizsza(p.szer, p.dl);
  const km = zaokraglij(odleglosc(baza, p.szer, p.dl));
  return opinia ? [{ ...p, km, skad: baza.skad, luk: luk(baza, p.szer, p.dl), opinia }] : [];
});

export type Miejsce = (typeof miejsca)[number];

// Miasta dla orientacji, bez opinii.
export const orientacja = [
  { nazwa: "Gdańsk", szer: 54.35, dl: 18.65 },
  { nazwa: "Szczecin", szer: 53.43, dl: 14.55 },
  { nazwa: "Poznań", szer: 52.41, dl: 16.93 },
  { nazwa: "Białystok", szer: 53.13, dl: 23.16, lewo: true },
];

// Województwa według tego, skąd jest do ich stolicy najbliżej w linii prostej.
export const wojewodztwa = [
  { miasto: "Gliwice", adres: "/gliwice", lista: ["śląskie", "opolskie", "łódzkie", "świętokrzyskie", "mazowieckie", "podlaskie"] },
  {
    miasto: "Wrocław",
    adres: "/wroclaw",
    lista: ["dolnośląskie", "lubuskie", "wielkopolskie", "kujawsko-pomorskie", "pomorskie", "zachodniopomorskie", "warmińsko-mazurskie"],
  },
  { miasto: "Zakopane", adres: "/zakopane", lista: ["małopolskie", "podkarpackie", "lubelskie"] },
];
