// Spodek w rzucie równoległym, widok od południa, 1 jednostka = 0,1 m.
// Rozpiętość dachu 126 m, dach pochylony o 6 stopni, 120 lin od kopuły do obwodu,
// kopuła odsunięta o 14,6 m od środka w stronę niższej krawędzi.
const WIDOK = (12 * Math.PI) / 180;
const SKOS = Math.tan((6 * Math.PI) / 180);
const SIN = Math.sin(WIDOK);
const COS = Math.cos(WIDOK);

export const SZER = 1300;
export const WYS = 540;
const SRODEK = { x: SZER / 2, y: 400 };

type P = [number, number];
const n = (v: number) => v.toFixed(1);
// x na wschód, y na północ, z w górę (metry)
const rzut = (x: number, y: number, z: number): P => [SRODEK.x + x * 10, SRODEK.y - (y * SIN + z * COS) * 10];
const rad = (st: number) => (st * Math.PI) / 180;

// Punkty na okręgu poziomym i na pochylonym dachu; kąt 0 to wschód, 90 to północ.
const poziom = (r: number, z: number, st: number) => rzut(r * Math.cos(rad(st)), r * Math.sin(rad(st)), z);
const dach = (r: number, dz: number, st: number) => {
  const x = r * Math.cos(rad(st));
  return rzut(x, r * Math.sin(rad(st)), 25.5 + dz + x * SKOS);
};
const KOPULA = { x: -10.3, y: 10.3, r: 11, z: 28.6 - 10.3 * SKOS };
const kopula = (r: number, dz: number, st: number) =>
  rzut(KOPULA.x + r * Math.cos(rad(st)), KOPULA.y + r * Math.sin(rad(st)), KOPULA.z + dz);

const zakres = (od: number, doo: number, krok: number) =>
  Array.from({ length: Math.round((doo - od) / krok) + 1 }, (_, i) => od + i * krok);
const luk = (f: (st: number) => P, od: number, doo: number, krok = 3) => zakres(od, doo, krok).map(f);
const sciezka = (p: P[], zamknij = false) =>
  p.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join("") + (zamknij ? "Z" : "");
const kreska = (a: P, b: P) => sciezka([a, b]);

// Otoczka wypukła: zarys bryły, który zasłania to, co za nią.
const zarys = (punkty: P[]) => {
  const s = [...punkty].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const polowa = (lista: P[]) => {
    const w: P[] = [];
    for (const p of lista) {
      while (w.length > 1) {
        const [a, b] = [w[w.length - 2], w[w.length - 1]];
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        w.pop();
      }
      w.push(p);
    }
    return w.slice(0, -1);
  };
  return sciezka([...polowa(s), ...polowa(s.reverse())], true);
};
const walec = (r: number, z1: number, z2: number) =>
  zarys([...luk((st) => poziom(r, z1, st), 0, 357), ...luk((st) => poziom(r, z2, st), 0, 357)]);

// Taras i przeszklony hol pod misą
export const TARAS = walec(64, 0, 5.2);
export const TARAS_LINIE =
  sciezka(luk((st) => poziom(64, 3.6, st), 180, 360)) + sciezka(luk((st) => poziom(64, 5.2, st), 180, 360));
export const SLUPY = zakres(189, 351, 9)
  .map((st) => kreska(poziom(64, 0, st), poziom(64, 3.6, st)))
  .join("");
export const HOL = walec(58, 5.2, 10.6);
export const HOL_LINIE =
  sciezka(luk((st) => poziom(58, 8.6, st), 180, 360)) + sciezka(luk((st) => poziom(58, 10.6, st), 180, 360));
export const SZYBY = zakres(183, 357, 3)
  .map((st) => kreska(poziom(58, 5.2, st), poziom(58, 8.6, st)))
  .join("");

// Misa: od poziomego kręgu przy holu do pochylonej krawędzi pod dachem
const misa = (t: number, st: number): P => {
  const r = 45 + 11 * t ** 0.72;
  const z = 10.6 + (20.5 + 56 * Math.cos(rad(st)) * SKOS - 10.6) * t;
  return rzut(r * Math.cos(rad(st)), r * Math.sin(rad(st)), z);
};
const POZIOMY = [0, 0.2, 0.4, 0.6, 0.8, 1];
export const MISA = zarys(POZIOMY.flatMap((t) => luk((st) => misa(t, st), 0, 357)));
// Okładzina z łusek ułożonych w karo
const ukosne = (skret: number) =>
  zakres(180, 360, 5)
    .map((st) =>
      sciezka(
        POZIOMY.map((t) => [t, st + skret * t] as const)
          .filter(([, k]) => k >= 178 && k <= 362)
          .map(([t, k]) => misa(t, k)),
      ),
    )
    .join("");
export const LUSKI = [ukosne(20), ukosne(-20)];
export const MISA_GORA = sciezka(luk((st) => misa(1, st), 180, 360));

// Okap z żebrami, metalowy pas na krawędzi i dach
const R = 63;
export const OKAP = zarys([...luk((st) => misa(1, st), 0, 357), ...luk((st) => dach(R, 0, st), 0, 357)]);
export const ZEBRA = zakres(183, 357, 6)
  .map((st) => kreska(misa(1, st), dach(R, 0, st)))
  .join("");
export const KRAWEDZ = sciezka(luk((st) => dach(R, 0, st), 0, 357), true);
export const PAS = sciezka(luk((st) => dach(54.5, 1.6, st), 0, 357), true);
const lina = (st: number, od: number) => {
  const a = kopula(KOPULA.r, 0, st);
  const b = dach(54.5, 1.6, st);
  return kreska([a[0] + (b[0] - a[0]) * od, a[1] + (b[1] - a[1]) * od], b);
};
export const LINY = [
  zakres(0, 354, 6).map((st) => lina(st, 0)).join(""),
  zakres(3, 357, 6).map((st) => lina(st, 0.12)).join(""),
];

// Kopuła: pas okien i czasza
const czasza = (k: number, st: number) => kopula(KOPULA.r * Math.cos(rad(k)), 3 + 8 * Math.sin(rad(k)), st);
export const KOPULA_ZARYS = zarys([
  ...luk((st) => kopula(KOPULA.r, 0, st), 0, 350, 10),
  ...zakres(0, 90, 10).flatMap((k) => luk((st) => czasza(k, st), 0, 350, 10)),
]);
export const KOPULA_OKNA =
  sciezka(luk((st) => kopula(KOPULA.r, 3, st), 180, 360, 6)) +
  zakres(180, 360, 12)
    .map((st) => kreska(kopula(KOPULA.r, 0, st), kopula(KOPULA.r, 3, st)))
    .join("");
export const KOPULA_ZEBRA = zakres(180, 360, 18)
  .map((st) => sciezka(zakres(0, 66, 6).map((k) => czasza(k, st))))
  .join("") + sciezka(luk((st) => czasza(66, st), 0, 360, 10));

// Ćwiartki dachu między kopułą a obwodem
const wycinek = (od: number) =>
  sciezka([...luk((st) => kopula(KOPULA.r, 0, st), od, od + 90), ...luk((st) => dach(R, 0, st), od, od + 90).reverse()], true);
export const WYCINKI = { polnoc: wycinek(45), zachod: wycinek(135), poludnie: wycinek(225), wschod: wycinek(315) };

// Światła na obwodzie, kolejno od północy zgodnie z ruchem wskazówek zegara
const NA_CWIARTKE = 22;
const KROK = 90 / NA_CWIARTKE;
export const SWIATLA = zakres(0, NA_CWIARTKE * 4 - 1, 1).map((i) => {
  const st = 90 - KROK / 2 - i * KROK;
  const kat = (st + 360) % 360;
  const czesc = kat >= 45 && kat < 135 ? "polnoc" : kat >= 135 && kat < 225 ? "zachod" : kat >= 225 && kat < 315 ? "poludnie" : "wschod";
  const [x, y] = dach(R, 0, kat);
  return { i, czesc, d: `M${n(x)} ${n(y)}h.01` } as const;
});
