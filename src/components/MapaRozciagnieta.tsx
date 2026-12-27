import type { CSSProperties } from "react";
import Image from "@/components/Zdjecie";
import { OBRAZ, x, y } from "@/lib/planMapy";
import { naStart } from "@/lib/wybor";
import teren from "@/zdjecia/mapa-teren.webp";

// Mapa do sekcji „Gdzie działamy” i do menu „Miasta” (wMenu).
// W spoczynku widać cały kraj. Miasto wskazuje stan „mapa:adres” elementu wyżej (lib/wybor.ts):
// mapa łagodnie się do niego przybliża.
// „Cała Polska”: granica świeci i wolno biegnie po niej światło.
// Zwykłe kropki, bez pinezek: biura nie przyjmują klientów.
//
// Tło to prawdziwa rzeźba terenu, granice i rzeki (mapa-teren.webp).

// Kształt Polski (Natural Earth, uproszczony) w układzie planu 105 x 100, do rozjaśnienia kraju.
const KONTUR =
  "M49.2 90.6L48.7 87.9L48.1 87.9L47.0 87.2L46.4 85.6L46.7 84.8L46.4 84.7L46.4 83.9L45.5 84.1L44.4 83.5L43.6 83.9L43.2 83.3L41.6 82.5L41.5 82.1L40.6 81.6L40.9 82.3L39.2 82.9L38.9 82.8L38.1 81.9L37.6 81.0L37.8 80.8L36.7 80.6L36.2 79.9L36.3 79.6L37.2 79.4L37.9 78.7L37.6 78.1L37.8 77.5L37.5 77.1L37.3 77.1L36.7 78.0L35.0 77.9L34.6 78.3L34.2 77.8L33.7 78.0L33.5 77.2L33.7 77.1L32.3 76.7L32.1 76.0L31.5 76.0L31.0 75.7L29.0 75.1L28.8 75.5L29.4 77.0L30.0 77.6L30.3 78.7L29.7 78.5L29.7 78.8L29.3 78.7L28.9 79.1L28.2 79.2L27.0 80.8L26.6 80.8L25.6 80.0L25.3 78.9L24.3 77.3L23.4 76.8L23.3 76.1L22.5 76.2L22.2 75.6L21.8 75.5L21.9 74.8L22.7 74.1L23.4 74.1L23.8 73.6L23.9 73.0L24.2 72.8L23.2 71.5L22.2 71.2L21.6 71.9L20.6 71.5L20.0 72.1L19.6 72.2L19.7 71.7L19.5 71.0L19.1 70.8L18.2 71.0L17.6 69.9L16.5 70.1L16.0 69.7L13.9 68.9L13.1 69.3L12.9 68.4L12.3 68.0L12.0 67.2L12.2 66.3L11.7 65.9L11.1 65.9L10.9 65.3L10.5 65.9L9.4 65.2L8.9 65.7L9.3 66.2L9.2 67.9L7.4 67.9L8.9 64.5L9.6 61.0L9.0 60.0L8.8 58.0L6.3 56.6L6.7 55.4L6.6 54.5L5.7 53.5L5.5 52.6L5.0 52.0L5.2 51.4L6.1 50.2L6.2 48.9L6.9 47.5L6.1 46.7L6.4 44.8L5.0 43.8L4.6 42.3L4.6 41.6L5.5 40.4L5.3 40.0L5.7 39.0L3.5 37.2L2.9 36.3L0.2 34.4L0.7 33.7L0.5 32.6L2.5 31.1L3.0 29.7L2.9 28.7L3.5 27.7L3.1 27.2L2.7 24.5L2.1 23.4L1.7 20.2L2.1 20.0L2.0 19.3L3.3 20.5L4.5 20.9L5.1 21.9L5.5 21.0L5.0 20.9L4.6 20.1L5.0 19.0L5.5 19.0L5.5 17.6L5.1 18.3L5.0 17.6L3.5 17.3L3.5 16.7L2.7 17.1L3.3 17.4L3.2 17.7L2.3 18.2L1.8 18.0L0.8 16.7L1.1 16.2L1.8 16.4L3.2 16.4L7.1 14.5L9.5 13.9L12.3 12.8L16.3 11.8L18.3 10.9L21.1 10.4L20.5 10.7L21.6 10.7L21.5 10.5L22.0 10.5L22.0 10.1L21.2 10.2L22.6 9.1L22.2 9.7L23.1 9.2L23.1 8.9L22.7 9.1L23.1 8.4L24.3 6.9L24.4 7.2L24.7 7.0L24.7 6.7L24.4 6.9L24.6 6.5L25.7 5.8L27.9 5.5L29.5 4.9L30.5 3.9L33.7 2.5L37.6 1.8L39.4 1.3L43.8 1.0L48.4 3.5L49.1 4.5L49.2 5.0L49.0 5.1L47.9 3.3L45.3 1.9L45.0 2.0L44.8 2.8L45.5 3.6L45.5 4.4L45.8 4.5L46.0 4.3L46.5 5.9L46.7 7.8L47.8 8.3L48.0 8.7L49.8 9.2L50.5 9.1L51.0 9.3L54.9 8.8L56.5 8.2L57.3 7.5L58.0 7.8L89.4 9.4L90.1 9.1L90.8 8.4L92.1 8.7L92.4 9.2L93.0 9.4L93.0 10.2L93.7 10.0L95.8 11.2L97.2 12.5L97.7 14.4L97.3 15.4L97.6 16.0L98.0 18.8L98.4 19.5L98.7 21.7L100.8 27.9L101.8 29.4L101.5 30.8L102.0 31.9L102.0 37.0L100.2 38.4L98.4 38.9L96.6 40.2L94.2 43.9L94.5 44.2L94.5 44.7L96.6 45.4L96.6 45.7L97.1 45.8L97.2 45.6L97.4 45.9L97.6 45.7L97.8 46.6L98.5 46.7L99.2 47.3L99.6 48.8L99.1 49.6L99.0 50.8L98.7 51.4L99.1 51.9L98.3 52.9L98.3 54.2L98.1 54.5L98.3 56.2L98.8 56.6L98.9 57.2L99.4 57.5L99.3 57.9L99.8 58.8L99.6 59.3L99.1 59.8L99.1 60.4L99.7 60.6L100.2 61.9L101.5 63.0L101.4 63.5L101.9 64.5L102.0 65.4L102.5 65.8L102.7 66.6L104.4 68.0L104.3 68.2L102.8 68.3L102.5 68.8L102.7 69.3L103.2 69.5L103.2 70.1L103.8 70.4L104.0 71.8L103.8 72.2L104.0 73.3L103.0 74.1L102.7 75.5L102.2 75.8L100.3 75.8L99.6 76.2L99.2 77.1L97.1 79.1L93.6 83.1L90.7 87.4L90.1 87.8L89.0 89.6L88.8 90.3L89.2 92.1L89.6 92.7L89.8 94.5L89.2 96.5L89.5 96.3L91.0 97.7L91.0 99.3L90.0 98.4L88.8 98.4L88.0 97.7L87.7 98.0L86.2 97.6L85.7 97.0L84.4 96.8L84.2 96.3L82.5 95.8L82.3 95.6L82.1 94.5L81.4 93.6L80.2 92.8L79.6 93.3L78.9 92.4L78.0 92.0L76.2 92.3L74.4 91.6L73.8 92.4L73.0 92.0L72.5 92.1L72.1 92.4L72.5 93.2L71.9 93.2L70.9 94.3L70.2 93.8L69.6 93.7L68.5 92.4L67.6 92.4L67.0 92.9L65.9 92.4L65.7 92.7L64.6 92.6L64.3 93.5L63.5 93.5L63.0 94.0L62.8 94.0L61.9 96.2L60.7 95.4L59.6 96.0L58.9 95.9L58.8 95.5L59.4 94.6L59.0 94.2L58.9 92.5L58.3 92.7L57.5 92.4L57.5 91.7L56.7 91.5L56.2 89.7L55.7 89.1L55.5 89.1L54.5 90.3L53.4 90.6L53.1 91.7L52.7 92.4L52.4 92.5L51.6 92.3L50.5 92.6L50.5 90.9Z";

// Cztery kluczowe miasta, pokazane jednakowo.
const glowne = [
  { slug: "wroclaw", nazwa: "Wrocław", szer: 51.108, dl: 17.038, podpis: "prawo" },
  { slug: "gliwice", nazwa: "Gliwice", szer: 50.294, dl: 18.668, podpis: "lewo" },
  { slug: "katowice", nazwa: "Katowice", szer: 50.264, dl: 19.024, podpis: "prawo" },
  { slug: "zakopane", nazwa: "Zakopane", szer: 49.299, dl: 19.949, podpis: "lewo" },
] as const;

// Miasta dla orientacji. `szerokie`: tylko od 1024 px, na mniejszych mapach byłoby za ciasno.
const tlo: { nazwa: string; szer: number; dl: number; lewo?: true; szerokie?: true }[] = [
  { nazwa: "Warszawa", szer: 52.23, dl: 21.01 },
  { nazwa: "Gdańsk", szer: 54.35, dl: 18.65 },
  { nazwa: "Poznań", szer: 52.41, dl: 16.93 },
  { nazwa: "Szczecin", szer: 53.43, dl: 14.55 },
  { nazwa: "Łódź", szer: 51.76, dl: 19.46 },
  { nazwa: "Lublin", szer: 51.25, dl: 22.57, lewo: true },
  { nazwa: "Białystok", szer: 53.13, dl: 23.16, lewo: true },
  { nazwa: "Rzeszów", szer: 50.04, dl: 22, szerokie: true },
  { nazwa: "Olsztyn", szer: 53.78, dl: 20.48, szerokie: true },
  { nazwa: "Bydgoszcz", szer: 53.12, dl: 18, szerokie: true },
];

const miejsce = (m: { szer: number; dl: number }) => ({
  left: `${x(m.dl)}%`,
  top: `${y(m.szer)}%`,
});

// Przybliżenie: miasto przesuwa się w stronę punktu skupienia, ale tylko w połowie drogi,
// żeby było czuć, w której części kraju leży. Procenty liczą się od rozmiaru planu.
const ZBLIZENIE = 1.7;
const SKUPIENIE = { x: 66, y: 33 };
const SKUPIENIE_MENU = { x: 50, y: 24 };

// Skala i przesunięcie dla każdego miasta w zmiennych --adres-tx i --adres-ty. Wybiera je .mapa-plan w globals.css.
function przesuniecia(skupienie: typeof SKUPIENIE) {
  const os = (c: number, cel: number) => `${((c + cel) / 2 - c * ZBLIZENIE - 50).toFixed(2)}%`;
  return Object.fromEntries([
    ["--zblizenie", ZBLIZENIE],
    ...glowne.flatMap((m) => [
      [`--${m.slug}-tx`, os(x(m.dl), skupienie.x)],
      [`--${m.slug}-ty`, os(y(m.szer), skupienie.y)],
    ]),
  ]) as CSSProperties;
}

const wybor = naStart("mapa:");
const KRAJ = "mapa:cala-polska";
// Główne miasta, przy których `m` leży tak daleko na wschód, że wypadałoby na krawędzi i byłoby ucięte.
const zaDaleko = (m: { dl: number }, stopnie: number) =>
  glowne.filter((g) => m.dl - g.dl > stopnie).map((g) => `mapa:${g.slug}`).join(" ");

export function MapaRozciagnieta({ wMenu = false }: { wMenu?: boolean }) {
  return (
    <div
      role="img"
      aria-label="Mapa Polski z zaznaczonymi miastami: Gliwice, Katowice, Wrocław i Zakopane. Zlecenia przyjmujemy z całego kraju."
      className={`mapa-plan ${wMenu ? "mapa-plan-menu" : ""}`}
      style={przesuniecia(wMenu ? SKUPIENIE_MENU : SKUPIENIE)}
    >
      <div
        className="absolute"
        style={{
          left: `${x(OBRAZ.zachod)}%`,
          top: `${y(OBRAZ.polnoc)}%`,
          width: `${x(OBRAZ.wschod) - x(OBRAZ.zachod)}%`,
          height: `${y(OBRAZ.poludnie) - y(OBRAZ.polnoc)}%`,
        }}
      >
        <Image
          src={teren}
          alt=""
          fill
          quality={85}
          sizes={wMenu ? "1120px" : "(min-width: 1280px) 1580px, (min-width: 1024px) 1460px, (min-width: 640px) 750px, 590px"}
          className="max-w-none"
        />
      </div>
      <div aria-hidden="true" {...wybor.dla(KRAJ)} className="granica">
        <svg viewBox="0 0 105 100" className="granica-poswiata">
          <path d={KONTUR} />
        </svg>
        <svg viewBox="0 0 105 100" className="granica-linia">
          <path d={KONTUR} />
        </svg>
        <svg viewBox="0 0 105 100" className="granica-swiatlo">
          <path d={KONTUR} pathLength={100} />
        </svg>
      </div>
      {tlo.map((m) => (
        <span
          key={m.nazwa}
          aria-hidden="true"
          {...wybor.dla(zaDaleko(m, wMenu ? -Infinity : 4.8))}
          className={`absolute size-0 transition-opacity duration-500 ease-[var(--ease-miekki)] data-jest:opacity-0 ${m.szerokie ? "max-lg:hidden" : ""}`}
          style={miejsce(m)}
        >
          <span
            {...wybor.dla(zaDaleko(m, 2))}
            className="transition-opacity duration-500 ease-[var(--ease-miekki)] max-xl:data-jest:opacity-0"
          >
            <span className="mapa-stale">
              <span
                {...wybor.dla(KRAJ)}
                className="group text-white/90 transition-colors duration-500 ease-[var(--ease-miekki)] data-jest:text-white"
              >
                <span className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full bg-current transition-[scale] duration-500 ease-[var(--ease-miekki)] group-data-jest:scale-150" />
                <span
                  className={`absolute top-0 -translate-y-1/2 text-[14px] whitespace-nowrap lg:text-sm ${
                    m.lewo ? "right-2" : "left-2"
                  }`}
                >
                  {m.nazwa}
                </span>
              </span>
            </span>
          </span>
        </span>
      ))}
      {glowne.map((m) => (
        <span
          key={m.nazwa}
          aria-hidden="true"
          {...wybor.dla(`mapa:${m.slug}`)}
          className="group absolute size-0 data-jest:z-10"
          style={miejsce(m)}
        >
          <span className="mapa-stale">
            <span className="absolute -top-7 -left-7 size-14 scale-50 rounded-full border border-white/50 bg-white/10 opacity-0 transition-[scale,opacity] duration-500 ease-[var(--ease-miekki)] group-data-jest:scale-100 group-data-jest:opacity-100" />
            <span className="absolute -top-1 -left-1 size-2 rounded-full bg-white lg:-top-1.5 lg:-left-1.5 lg:size-3" />
            <span
              className={`absolute top-0 -translate-y-1/2 rounded-md px-2 py-0.5 text-[16px] font-semibold whitespace-nowrap text-white transition-colors duration-500 ease-[var(--ease-miekki)] group-data-jest:bg-white group-data-jest:text-zielony-ciemny lg:text-lg ${
                m.podpis === "lewo" ? "right-1.5 lg:right-2.5" : "left-1.5 lg:left-2.5"
              }`}
            >
              {m.nazwa}
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
