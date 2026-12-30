import Image from "@/components/Zdjecie";
import { getImageProps, type StaticImageData } from "next/image";
import podnosnik from "@/zdjecia/podnosnik-przy-bloku.jpg";
import ciagnik from "@/zdjecia/ciagnik-na-lawecie.jpg";
import siatka from "@/zdjecia/montaz-siatki-na-balkonie.jpg";
import wiezowiec from "@/zdjecia/wiezowiec-z-gory.jpg";
import { RuchPasa } from "@/components/klient/RuchPasa";
import { zestawy } from "@/lib/zestawy";
import { rozmiarSerii, seria } from "@/lib/seria";

// Pas zdjęć pod hero.
// 1) Na komputerze raz po wczytaniu w środkowej ramce szybko przeskakuje kilka zdjęć (każde wjeżdża
//    od dolnego lewego rogu), kończąc na sprzęcie na zleceniu (zdjęcie 2048 px, ostre na całej szerokości). Reszta strony działa od początku.
// 2) Na komputerze przy przewijaniu środkowe zdjęcie rozrasta się na całą szerokość, a boczne
//    odjeżdżają na boki. Na telefonie, tablecie
//    i przy ograniczonym ruchu zdjęcia stoją.
// Tablet dostaje tylko jedno zdjęcie, telefon żadnego, żeby „Co się stało?” było wyżej.
// Zdjęcia są wczytywane leniwie, więc przeglądarka nie pobiera tych z ukrytego układu;
// główne ma osobny preload od 768 px.

type Zdjecie = { src: StaticImageData; alt: string; kadr?: string };

const boczne: { z: Zdjecie; slot: number }[] = [
  {
    z: {
      src: podnosnik,
      alt: "Podnośnik przy bloku podczas prac na wysokości",
    },
    slot: 0,
  },
  {
    z: {
      src: ciagnik,
      alt: "Ciągnik do odśnieżania na lawecie",
    },
    slot: 1,
  },
  {
    z: {
      src: wiezowiec,
      alt: "Dwóch pracowników montuje siatkę na wieżowcu",
      kadr: "50% 76%",
    },
    slot: 3,
  },
  {
    z: { src: siatka, alt: "Montaż siatki przeciw ptakom na balkonie" },
    slot: 4,
  },
];

// Pięć miejsc w rzędzie: szerokość 23%, odstęp 1,2%; skrajne wystają poza ekran.
const SZER = 23;
const ODST = 1.2;
const lewo = (slot: number) => 50 - SZER / 2 + (slot - 2) * (SZER + ODST);

const sprzet = seria[seria.length - 1];
const { props: sprzetPreload } = getImageProps({
  src: sprzet.src,
  alt: "",
  quality: 85,
  sizes: "100vw",
});
const sprzetZestawy = zestawy(sprzetPreload.srcSet, sprzet.src.width, "100vw");

function Seria() {
  return (
    <>
      {seria.map((z, i) => (
        <div
          key={z.alt}
          className="absolute inset-0 animate-wjazd-rog"
          style={{ animationDelay: `${300 + i * 240}ms`, zIndex: i }}
          aria-hidden={i < seria.length - 1 ? true : undefined}
        >
          <Image
            src={z.src}
            alt={i === seria.length - 1 ? z.alt : ""}
            fill
            quality={85}
            sizes={rozmiarSerii(i)}
            className="object-cover"
          />
        </div>
      ))}
    </>
  );
}

export function PasZdjec() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        type={sprzetZestawy.avif && "image/avif"}
        imageSrcSet={sprzetZestawy.avif ?? sprzetZestawy.webp}
        imageSizes="100vw"
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      {/* Tablet: tylko środkowe zdjęcie. */}
      <div className="wrap mt-10 hidden md:block lg:hidden">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src={sprzet.src}
            alt={sprzet.alt}
            fill
            quality={85}
            sizes="100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </div>

      {/* Komputer: rząd pięciu zdjęć; przy przewijaniu środkowe rośnie na całą szerokość. */}
      <RuchPasa
        szerokosc={SZER}
        className="pointer-events-none relative mt-[calc(-100svh+100px+300px+3rem)] hidden lg:block motion-safe:h-[calc(100svh-100px+75vh)]"
      >
        <div
          className="top-[92px] h-[calc(100svh-100px)] overflow-hidden px-4 motion-safe:sticky"
        >
          <div className="relative h-full">
            {boczne.map(({ z, slot }) => {
              const kierunek = slot < 2 ? -1 : 1;
              const daleko = slot === 0 || slot === 4 ? 1.6 : 1.15;
              return (
                <div
                  key={z.alt}
                  data-bok={Math.abs(slot - 2) === 2 ? 70 : 0}
                  className="pointer-events-auto absolute bottom-0 h-[300px] animate-opadanie-zdjecie overflow-hidden rounded-xl will-change-transform"
                  style={{
                    left: `${lewo(slot)}%`,
                    width: `${SZER}%`,
                    animationDelay: `${200 + Math.abs(slot - 2) * 90}ms`,
                    // Po preloaderze: start spod środkowego zdjęcia (globals.css, rozsun).
                    ["--od" as string]: `${((2 - slot) * (SZER + ODST) * 100) / SZER}%`,
                    translate: `calc(var(--p) * ${kierunek * daleko * 100}%) 0`,
                    opacity: `calc(1 - var(--p) * 1.4)`,
                  }}
                >
                  <Image
                    src={z.src}
                    alt={z.alt}
                    fill
                    quality={85}
                    sizes="25vw"
                    placeholder="blur"
                    className="object-cover"
                    style={{ objectPosition: z.kadr }}
                  />
                </div>
              );
            })}

            {/* Miejsce, w które ląduje ramka z preloadera (Wstep.tsx). */}
            <div
              data-cel-wstepu="pas"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 h-[300px]"
              style={{ left: `${lewo(2)}%`, width: `${SZER}%` }}
            />
            <div
              className="pointer-events-auto absolute inset-0 z-10 overflow-hidden will-change-[clip-path]"
              style={{
                clipPath: `inset(calc((100% - 300px) * (1 - var(--p))) calc(${50 - SZER / 2}% * (1 - var(--p))) 0 calc(${50 - SZER / 2}% * (1 - var(--p))) round calc(12px + 4px * var(--p)))`,
              }}
            >
              <div
                data-srodek
                className="absolute inset-0 animate-opadanie-zdjecie"
                style={{ animationDelay: "160ms" }}
              >
                <div
                  className="absolute inset-0 origin-bottom will-change-transform"
                  style={{
                    scale:
                      "calc(var(--s0, 0.375) + (1 - var(--s0, 0.375)) * var(--p))",
                  }}
                >
                  <Seria />
                </div>
              </div>
            </div>
          </div>
        </div>
      </RuchPasa>
    </>
  );
}
