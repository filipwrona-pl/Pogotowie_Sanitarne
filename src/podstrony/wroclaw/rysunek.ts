// Most Grunwaldzki w perspektywie z wody, patrząc z biegiem rzeki: lewy brzeg jest po lewej.
// Wymiary w metrach: osie pylonów co 126,6, przęsło 112,5, pylon 20 nad jezdnią, między pasmami 18.
// Y = 0 to jezdnia, Z rośnie w głąb rysunku. Jednostka rysunku to 10 cm.
export const WODA = -6;
const OKO = { odleglosc: 110, wysokosc: 6 };
const OS = 63.3;
const LICO = OS - 2.7; // ściana pylonu od strony rzeki
const TYL = OS + 2.7;
const PASMO = { blisko: 2.25, daleko: 24.75 };
const POLA = 26; // pola kratownicy, w każdym węźle wieszak
const PRZESLO = 112.5;

const n = (v: number) => Number(v.toFixed(1));

function punkt(x: number, y: number, z = 0) {
  const f = OKO.odleglosc / (OKO.odleglosc + z);
  return `${n(x * f * 10)} ${n(-(OKO.wysokosc + (y - OKO.wysokosc) * f) * 10)}`;
}
const lamana = (p: string[]) => `M${p.join("L")}`;
const zakres = (ile: number) => Array.from({ length: ile + 1 }, (_, i) => i / ile);

const zwis = (x: number) => 2.3 + 14.7 * (x / LICO) ** 2;

function pasmo(z: number, przesuniecie: number) {
  return lamana(zakres(48).map((t) => {
    const x = -LICO + t * 2 * LICO;
    return punkt(x, zwis(x) - przesuniecie, z);
  }));
}

function wieszaki(z: number) {
  return zakres(POLA)
    .slice(1, -1)
    .map((t) => {
      const x = (t - 0.5) * PRZESLO;
      return lamana([punkt(x, zwis(x), z), punkt(x, 1.1, z)]);
    });
}

const wezly = zakres(POLA).map((t) => (t - 0.5) * PRZESLO);
const kratownica = wezly
  .slice(1)
  .map((x, i) => {
    const srodek = (x + wezly[i]) / 2;
    return lamana([punkt(wezly[i], 1.1, PASMO.blisko), punkt(srodek, -1.8, PASMO.blisko), punkt(x, 1.1, PASMO.blisko)]);
  })
  .concat(wezly.map((x) => lamana([punkt(x, 1.1, PASMO.blisko), punkt(x, -1.8, PASMO.blisko)])))
  .join("");
const pasy = [1.1, -1.4, -1.9]
  .map((y) => lamana([punkt(-PRZESLO / 2, y, PASMO.blisko), punkt(PRZESLO / 2, y, PASMO.blisko)]))
  .join("");

// Pylon po stronie s (-1 lewy, 1 prawy).
function pylon(s: 1 | -1) {
  const p = (x: number, y: number, z = 0) => punkt(s * x, y, z);
  const luk = (x: number) =>
    zakres(28).map((t) => {
      const k = Math.PI * t;
      return p(x, 4.5 + 8.6 * Math.sin(k), 13.5 - 9 * Math.cos(k));
    });
  const otwor = `${lamana([p(LICO, 0, 4.5), ...luk(LICO), p(LICO, 0, 22.5)])}Z`;
  const sciana =
    `${lamana([
      p(LICO, 0, 0), p(LICO, 20, 0), p(LICO, 20, 4.5), p(LICO, 18.2, 4.5), p(LICO, 18.2, 22.5), p(LICO, 20, 22.5),
      p(LICO, 20, 27), p(LICO, 13, 27), p(LICO, 7, 28.2), p(LICO, 0, 29),
    ])}Z`;
  const gzyms = lamana([p(LICO, 17.3, 4.5), p(LICO, 17.3, 22.5)]) + lamana([p(LICO, 0, 4.5), p(LICO, 20, 4.5)]) + lamana([p(LICO, 4.5, 22.5), p(LICO, 18.2, 22.5)]);
  const glebia = lamana([p(TYL, 0, 4.5), ...luk(TYL), p(TYL, 0, 22.5)]);

  // Szerokość lica od strony lądu: u dołu mur łagodnie się rozszerza.
  const lad = (y: number) => OS + 2.7 + (y > 13.5 ? 0 : 2.9 * (1 - y / 13.5) ** 1.5);
  const profil = zakres(12).map((t) => p(lad(13.5 * (1 - t)), 13.5 * (1 - t)));
  const lico =
    `${lamana([p(LICO, 0), p(LICO, 19.1), p(LICO - 0.35, 19.1), p(LICO - 0.35, 20), p(TYL + 0.35, 20), p(TYL + 0.35, 19.1), p(TYL, 19.1), ...profil])}Z`;
  const okno =
    `${lamana([p(OS - 0.85, 14.6), ...zakres(10).map((t) => p(OS - 0.85 * Math.cos(Math.PI * t), 17 + 0.85 * Math.sin(Math.PI * t))), p(OS + 0.85, 14.6)])}Z`;

  const warstwy = zakres(13).slice(1).map((t) => t * 14.3 - 0.1).filter((y) => y < 14.4);
  const fugi = [
    lamana([p(LICO, 19.1), p(TYL, 19.1)]),
    ...warstwy.map((y) => lamana([p(LICO, y), p(lad(y), y)])),
  ].join("");
  const spoiny = warstwy
    .flatMap((y, i) => {
      const dol = i ? warstwy[i - 1] : 0;
      return (i % 2 ? [1.4, 3.4, 5.6] : [2.4, 4.4, 6.6])
        .map((o) => LICO + o)
        .filter((x) => x < lad(y) - 0.5)
        .map((x) => lamana([p(x, dol), p(x, y)]));
    })
    .join("");

  const odciag = (z: number, d: number) => lamana([p(TYL, 17 - d, z), p(TYL + 22, 0.4 - d * 0.4, z)]);
  const brzeg = 57.6;
  return {
    sciana,
    otwor,
    gzyms,
    glebia,
    lico,
    okno,
    fugi,
    spoiny,
    odciagi: odciag(PASMO.blisko, 0) + odciag(PASMO.blisko, 0.9),
    odciagiDaleko: odciag(PASMO.daleko, 0) + odciag(PASMO.daleko, 0.9),
    nabrzeze: `${lamana([p(brzeg, WODA), p(brzeg, 0), p(260, 0), p(260, WODA)])}Z`,
    mur: [-1, -2.7, -4.4].map((y) => lamana([p(brzeg, y), p(260, y)])).join(""),
  };
}

export const rysunek = {
  pylony: [pylon(-1), pylon(1)],
  kratownica,
  pasy,
  poreczDaleko: lamana([punkt(-PRZESLO / 2, 1.1, PASMO.daleko), punkt(PRZESLO / 2, 1.1, PASMO.daleko)]),
  pasma: [pasmo(PASMO.blisko, 0), pasmo(PASMO.blisko, 0.9)],
  pasmaDaleko: [pasmo(PASMO.daleko, 0), pasmo(PASMO.daleko, 0.9)],
  wieszaki: wieszaki(PASMO.blisko),
  wieszakiDaleko: wieszaki(PASMO.daleko),
};

// Zmarszczki na wodzie: stały, nieregularny układ kresek, gęstszy przy moście.
export const zmarszczki = zakres(17)
  .map((_, i) => {
    const y = -WODA * 10 + 10 + i * 7;
    const x = ((i * 397) % 1010) - 505;
    const dl = 26 + ((i * 53) % 74);
    return `M${x} ${n(y)}h${dl}`;
  })
  .join("");
