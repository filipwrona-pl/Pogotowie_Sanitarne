import { opinie } from "@/lib/dane";

// Plan mapy: ten sam prostokąt i ten sam obraz terenu co w sekcji „Gdzie działamy”. Jednostki: 105 x 100.
const ZACHOD = 14.1;
const WSCHOD = 24.2;
const POLNOC = 54.9;
const POLUDNIE = 48.95;
export const OBRAZ = { zachod: 9, wschod: 27, polnoc: 56, poludnie: 47.5 };

export const x = (dl: number) => ((dl - ZACHOD) / (WSCHOD - ZACHOD)) * 100;
export const y = (szer: number) => ((POLNOC - szer) / (POLNOC - POLUDNIE)) * 100;

export const GLIWICE = { szer: 50.294, dl: 18.668 };

// Odległość w linii prostej, zaokrąglona do 10 km, a poniżej 50 km do 5 km.
function kilometry(szer: number, dl: number) {
  const r = Math.PI / 180;
  const h =
    Math.sin(((szer - GLIWICE.szer) * r) / 2) ** 2 +
    Math.cos(szer * r) * Math.cos(GLIWICE.szer * r) * Math.sin(((dl - GLIWICE.dl) * r) / 2) ** 2;
  const km = 12742 * Math.asin(Math.sqrt(h));
  const krok = km < 50 ? 5 : 10;
  return Math.round(km / krok) * krok;
}

// Łuk wybrzuszony na północ, żeby linie nie zlewały się z trasą po prostej.
function luk(szer: number, dl: number) {
  const [ax, ay, bx, by] = [x(GLIWICE.dl) * 1.05, y(GLIWICE.szer), x(dl) * 1.05, y(szer)];
  const [dx, dy] = [bx - ax, by - ay];
  const znak = dx >= 0 ? 1 : -1;
  const cx = (ax + bx) / 2 + dy * 0.24 * znak;
  const cy = (ay + by) / 2 - dx * 0.24 * znak;
  return `M${ax.toFixed(2)} ${ay.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${bx.toFixed(2)} ${by.toFixed(2)}`;
}

// podpis: miejsce nazwy względem kropki. „lista”: miasto tuż przy Gliwicach, nazwa stoi w słupku za granicą.
const punkty = [
  { podpis: "pod", nazwa: "Przemyśl", szer: 49.784, dl: 22.767 },
  { podpis: "prawo", nazwa: "Warszawa", szer: 52.23, dl: 21.01 },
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
  return opinia ? [{ ...p, km: kilometry(p.szer, p.dl), luk: luk(p.szer, p.dl), opinia }] : [];
});

export type Miejsce = (typeof miejsca)[number];

// Miasta dla orientacji, bez opinii.
export const orientacja = [
  { nazwa: "Gdańsk", szer: 54.35, dl: 18.65 },
  { nazwa: "Szczecin", szer: 53.43, dl: 14.55 },
  { nazwa: "Poznań", szer: 52.41, dl: 16.93 },
  { nazwa: "Wrocław", szer: 51.108, dl: 17.038 },
  { nazwa: "Białystok", szer: 53.13, dl: 23.16, lewo: true },
  { nazwa: "Zakopane", szer: 49.299, dl: 19.949 },
];
