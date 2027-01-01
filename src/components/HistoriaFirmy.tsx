import type { ReactNode } from "react";
import Image from "@/components/Zdjecie";
import type { StaticImageData } from "next/image";
import { naMiejsce } from "@/lib/naKadr";
import { Okruszki } from "@/podstrony/Czesci";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma } from "@/lib/dane";
import { PraceUslugi, type TrescPrac } from "@/podstrony/CzesciGrup";
import { bezSierot } from "@/lib/tekst";
import ciagnik from "@/zdjecia/ciagnik-na-lawecie.jpg";
import ekipa from "@/zdjecia/ekipa-przy-aucie.jpg";
import elewacja from "@/zdjecia/praca-z-podnosnika.jpg";
import korytarz from "@/zdjecia/pracownik-z-opryskiwaczem.jpg";
import podnosnik from "@/zdjecia/podnosnik-przy-bloku.jpg";
import siatka from "@/zdjecia/montaz-siatki-na-balkonie.jpg";
import szkolenie from "@/zdjecia/hero-szkolenie.jpg";
import { DwieCzesci } from "./DwieCzesci";
import { Opowiesc } from "./Opowiesc";
import { ZdjecieNagle } from "./ZdjecieNagle";

// Początek podstrony „O nas” i historia firmy pod nim. Układ zdjęć: .poczatek w globals.css.

type Rozdzial = {
  tytul: string;
  tekst: string;
  src: StaticImageData;
  alt: string;
  kat: number;
  kadr?: string;
  szkic?: boolean; // treść niepotwierdzona, rozdziału nie ma na stronie
};

const wszystkie: Rozdzial[] = [
  {
    tytul: "Szkolenia",
    tekst: "Dezynfekcji uczymy się na szkoleniach, w kombinezonach i\u00a0z\u00a0zamgławiaczem w rękach.",
    src: szkolenie,
    alt: "Szkolenie z dezynfekcji: pracownik w kombinezonie obsługuje zamgławiacz",
    kat: -3,
    kadr: "50% 40%",
    szkic: true,
  },
  {
    tytul: "Auta i sprzęt",
    tekst:
      "Na dach i elewację przywozimy podnośnik, a zniszczone rzeczy zabieramy wywrotką.",
    src: podnosnik,
    alt: "Podnośnik koszowy przy bloku mieszkalnym",
    kat: 3,
  },
  {
    tytul: "2024",
    tekst:
      "W listopadzie podpisaliśmy roczną umowę na dezynfekcję w budynkach komunalnych, także po zgonach i po zalaniach.",
    src: korytarz,
    alt: "Pracownik z opryskiwaczem idzie korytarzem w piwnicy budynku",
    kat: -3,
    kadr: "50% 35%",
  },
  {
    tytul: "2026",
    tekst:
      "Od lipca do grudnia podpisaliśmy **19 umów z 10 instytucjami publicznymi**. Umowa ze szpitalem jest na trzy lata.",
    src: ciagnik,
    alt: "Zielony ciągnik z ładowarką na przyczepie, zimą przed budynkiem",
    kat: 3,
    kadr: "50% 60%",
  },
];

const PRACE: TrescPrac = {
  naglowek: "W czym pomagamy",
  uklad: "kolumny",
  prace: [
    { nazwa: "Sprzątanie po zgonach", opis: "Sprzątamy, dezynfekujemy i usuwamy zapach.", slug: "sprzatanie-po-zgonie" },
    { nazwa: "Sprzątanie po zalaniach", opis: "Zbieramy wodę i muł, myjemy i dezynfekujemy.", slug: "sprzatanie-po-zalaniu" },
    { nazwa: "Sprzątanie po pożarach", opis: "Usuwamy sadzę i zapach spalenizny.", slug: "sprzatanie-po-pozarze" },
    { nazwa: "Dezynfekcja, dezynsekcja, deratyzacja", opis: "W mieszkaniach, firmach i całych budynkach.", slug: "uslugi-ddd" },
    { nazwa: "Opróżnianie mieszkań i nieruchomości", opis: "Także piwnice, strychy, garaże i pustostany.", slug: "oproznianie-mieszkan-i-pustostanow" },
    { nazwa: "Budynki i wspólnoty", opis: "Gołębie, rynny, okna, śnieg i graffiti.", slug: "budynki-i-wspolnoty" },
  ],
};

const rozdzialy = wszystkie.filter((r) => !r.szkic);

function Odnosnik({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="font-semibold text-zielony-ciemny underline decoration-1 underline-offset-4 hover:decoration-2">
      {children}
    </a>
  );
}

export function HistoriaFirmy() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="poczatek">
        <div className="poczatek-tytul">
          <Okruszki nazwa="O nas" className="mb-2 animate-opadanie text-na-czarnym sm:mb-4" />
          <h1 id="h1" className="animate-opadanie">
            O&nbsp;nas: Pogotowie <br className="max-sm:hidden" />
            Sanitarne z&nbsp;Gliwic
          </h1>
          <p className="mt-5 max-w-[600px] animate-opadanie text-lg text-balance text-na-czarnym lg:mt-6">
            Działamy od {firma.odRoku}&nbsp;roku. Pracujemy w&nbsp;Gliwicach, Katowicach, Wrocławiu i&nbsp;Zakopanem oraz
            w&nbsp;okolicach, a&nbsp;na zlecenia jeździmy po całej Polsce.
          </p>
          <div data-hero-kontakt className="poczatek-przyciski">
            <div className="animate-opadanie">
              <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </PrzyciskOdslon>
            </div>
            <div className="animate-opadanie">
              <PrzyciskOdslon href="#kontakt" wariant="jasny" className="w-full sm:w-auto">
                Poproś o kontakt
              </PrzyciskOdslon>
            </div>
          </div>
        </div>

        <div className="poczatek-zdjecia">
          <div>
            <Image
              src={ekipa}
              alt="Ekipa Pogotowia Sanitarnego wyładowuje sprzęt z oklejonego auta firmy"
              fill
              sizes="(min-width: 768px) 46vw, 100vw"
              placeholder="blur"
              preload
              className="object-cover object-[50%_60%]"
            />
          </div>
          <div>
            <Image
              src={siatka}
              alt="Pracownik w firmowej bluzie montuje siatkę przeciw ptakom na balkonie"
              fill
              sizes="(min-width: 768px) 32vw, 48vw"
              placeholder="blur"
              loading="eager"
              className="object-cover object-[50%_35%]"
            />
          </div>
          <div>
            <Image
              src={elewacja}
              alt="Dwóch pracowników w koszu podnośnika przy elewacji kamienicy"
              fill
              sizes="(min-width: 768px) 49vw, 66vw"
              placeholder="blur"
              loading="eager"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="historia-h2" className="overflow-x-clip py-12 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="historia-h2" className="naglowek-sekcji max-w-[900px]">
            <DwieCzesci tekst="Profesjonalne usługi sanitarne|i specjalistyczne sprzątanie od 2009 roku" />
          </h2>
          <div className="mt-6 grid gap-4 text-lg text-pretty text-tekst-2 lg:mt-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-6">
            <p>
              {bezSierot(
                "Pogotowie Sanitarne Bartłomiej Wójcik to firma z Gliwic, specjalizująca się w kompleksowych usługach sanitarnych, porządkowych oraz utrzymaniu nieruchomości.",
              )}
            </p>
            <p>
              {bezSierot(
                "Od 2009 roku rozwijamy działalność, oferując rozwiązania dostosowane do potrzeb klientów indywidualnych, wspólnot mieszkaniowych, zarządców nieruchomości oraz instytucji publicznych.",
              )}
            </p>
            <p>
              Specjalizujemy się w&nbsp;realizacji wymagających zleceń, w&nbsp;szczególności w&nbsp;
              <Odnosnik href="/oproznianie-mieszkan-i-pustostanow">opróżnianiu</Odnosnik> i&nbsp;
              <Odnosnik href="/sprzatanie-po-zbieraczach">sprzątaniu zaniedbanych lokali</Odnosnik>,{" "}
              <Odnosnik href="/wywoz-odpadow">usuwaniu odpadów</Odnosnik>,{" "}
              <Odnosnik href="/dezynfekcja">dezynfekcji</Odnosnik> oraz{" "}
              <Odnosnik href="/uslugi-ddd">zwalczaniu szkodników</Odnosnik>.
            </p>
            <p>
              {bezSierot(
                "Naszym celem jest kompleksowa obsługa powierzonych nieruchomości, z naciskiem na bezpieczeństwo, sprawną organizację prac oraz rzetelne wykonanie usług.",
              )}
            </p>
          </div>
        </div>
      </section>

      <PraceUslugi {...PRACE} bezGory />

      <section aria-labelledby="sprzet-h2" className="jasna overflow-x-clip py-12 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="sprzet-h2" className="naglowek-sekcji mb-9 sm:mb-12 lg:mb-20">
            Nasz sprzęt i&nbsp;umowy
          </h2>
          {rozdzialy.map((r) => (
            <div key={r.tytul} className="rozdzial">
              <h3 className="rozdzial-tytul text-zielony-ciemny">{r.tytul}</h3>
              <div className="rozdzial-tekst">
                <Opowiesc tekst={r.tekst} odTabletu />
              </div>
              <ZdjecieNagle kat={r.kat} className="rozdzial-zdjecie md:max-lg:mt-3">
                <Image
                  src={r.src}
                  alt={r.alt}
                  sizes={`(min-width: 1024px) ${naMiejsce(r.src, 280, 280)}px, (min-width: 768px) 480px, ${naMiejsce(r.src, 104, 154)}px`}
                  placeholder="blur"
                  className="aspect-square h-auto w-full rounded-xl object-cover md:max-lg:aspect-[4/3] md:max-lg:max-w-[480px]"
                  style={{ objectPosition: r.kadr }}
                />
              </ZdjecieNagle>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
