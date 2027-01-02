import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { naKadr } from "@/lib/naKadr";
import { bezSierot } from "@/lib/tekst";
import wiezowiec from "@/zdjecia/mycie-elewacji-wiezowca.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, PraceUslugi } from "../CzesciGrup";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { mycieOkienNieotwieranych as p } from "./dane";
import { miasta, opiniaNaStart, prace } from "./tresc";
import { Podnosnik } from "./Podnosnik";
import klatkaPoMyciu from "./klatka-po-myciu.jpg";
import kij from "./mycie-z-ziemi.jpg";
import podnosnik from "./podnosnik-przy-przeszkleniu.jpg";
import klatka from "./przeszklona-klatka.jpg";
import s from "./style.module.css";
import szybaPo from "./szyba-po.jpg";
import szybaPrzed from "./szyba-przed.jpg";
import { WyborOkna } from "./WyborOkna";

const Z_ZIEMI = [
  { src: kij, alt: "Teleskopowy kij do mycia okien oparty o wysokie przeszklenie klatki schodowej" },
  { src: klatkaPoMyciu, alt: "Przeszklenie tej samej klatki schodowej, w szybach odbija się niebo" },
];

const CENA = [
  {
    co: "Liczba i wielkość szyb",
    opis: "Policz osobno szyby stałe i te, które się otwierają.",
  },
  {
    co: "Wysokość i dojazd",
    opis: "Podnośnik potrzebuje twardego miejsca pod ścianą.",
  },
  {
    co: "To, co jest na szkle",
    opis: "Kurz i zacieki schodzą łatwo. Zaprawa albo farba po remoncie zajmują więcej czasu.",
  },
  {
    co: "Adres",
    opis: "Zależy od niego dojazd i to, czy trzeba zająć chodnik.",
  },
];

export function MycieOkienNieotwieranych() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-2 sm:px-4 lg:pt-3.5">
        <div className={`${s.wyspa} hero-foto [--pod-zdjeciem:420px] bg-zielony-ciemny text-white`}>
          <div className={s.pole}>
              <Okruszki slug="mycie-okien-nieotwieranych" nazwa="Mycie okien" className="text-na-zielonym sm:max-lg:flex-wrap sm:max-lg:whitespace-normal [&_a]:text-white" />
              <h1
                id="h1"
                className="mt-3 text-[clamp(36px,10.3vw,46px)] leading-[1.03] sm:text-[52px] lg:mt-5 lg:text-[44px] xl:text-[64px]"
              >
                Mycie okien <br />
                nieotwieranych
              </h1>
              <p className="mt-4 sm:text-lg leading-normal text-na-zielonym lg:mt-6 lg:text-[22px]">
                {bezSierot("Myjemy z zewnątrz okna, których nie da się otworzyć. Do wyższych podjeżdżamy podnośnikiem koszowym.")}
              </p>
              <KontaktHero ciemne className="mt-6 lg:mt-8" />
              <OpiniaHero o={opiniaNaStart} ciemne className="mt-5 border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
          </div>
          <div className={`hero-foto-obraz ${s.zdjecieHero}`}>
            <Image
              src={podnosnik}
              alt="Kosz podnośnika przy wysokim przeszkleniu klatki schodowej, widok z ziemi"
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1280px) 47vw, (min-width: 1024px) 67vw, (min-width: 768px) 79vw, (min-width: 640px) 106vw, 95vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <PraceUslugi {...prace} className="pt-3 sm:pt-4" />

      <section aria-labelledby="ktore-okno" className="jasna wrap py-16 sm:py-20 lg:py-28">
        <h2 id="ktore-okno" className="naglowek-sekcji">
          Którego okna nie da się otworzyć?
        </h2>
        <p className="mt-4 mb-7 max-w-[620px] text-lg text-tekst-2 lg:mb-9">
          {bezSierot("Wybierz podobne. Pokażemy, skąd można się do niego dostać i co sfotografować.")}
        </p>
        <WyborOkna />
      </section>

      <section aria-labelledby="jedna-strona" className={`jasna pt-11 sm:pt-20 lg:pt-28 ${s.zZdjeciem}`}>
        <Image
          src={wiezowiec}
          alt="Trzech pracowników w odblaskowych kurtkach Pogotowia Sanitarnego przy przeszklonej ścianie wieżowca"
          placeholder="blur"
          sizes="(min-width: 1024px) 55vw, 100vw"
          className={s.zdjecieWysokie}
        />
        <div className={s.obok}>
          <h2 id="jedna-strona" className="naglowek-sekcji">
            {bezSierot("Dlaczego takie okno trzeba umyć z zewnątrz")}
          </h2>
          <div className="mt-6 space-y-5 text-lg text-tekst-2 lg:mt-8 lg:max-w-[480px]">
            <p>
              {bezSierot("Od środka umyjesz tylko jedną stronę szyby. Na drugiej zostają kurz, pyłki i zacieki po deszczu.")}
            </p>
            <p>
              {bezSierot("Nie wychylaj się przez okno obok i nie wchodź na parapet. Do wyceny wystarczą zdjęcia z ziemi.")}
            </p>
            <p>
              {bezSierot("Termin zależy od pogody, bo przy silnym wietrze podnośnik nie może pracować.")}
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="z-ziemi"
        className="jasna wrap grid gap-8 pt-16 sm:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:pt-28"
      >
          <div>
            <h2 id="z-ziemi" className="naglowek-sekcji">
              {bezSierot("Mycie okien kijem z ziemi: przed i po")}
            </h2>
            <p className="mt-5 max-w-[34em] text-lg text-tekst-2">
              {bezSierot("Tę klatkę schodową myliśmy z ziemi szczotką na teleskopowym kiju. Niżej widok przez brudną i przez umytą szybę.")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {Z_ZIEMI.map((z) => (
              <Image
                key={z.alt}
                src={z.src}
                alt={z.alt}
                placeholder="blur"
                sizes={naKadr("(min-width: 1240px) 310px, (min-width: 1024px) 27vw, 50vw", z.src, 4 / 5)}
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
            ))}
            <ZdjecieEtap
              src={szybaPrzed}
              alt="Widok na blok przez zakurzoną szybę z zaciekami"
              etap="przed"
              sizes="(min-width: 1240px) 310px, (min-width: 1024px) 27vw, 50vw"
            />
            <ZdjecieEtap
              src={szybaPo}
              alt="Widok na blok przez umytą, przejrzystą szybę"
              etap="po"
              sizes="(min-width: 1240px) 310px, (min-width: 1024px) 27vw, 50vw"
              className="object-bottom"
            />
          </div>
      </section>

      <section aria-labelledby="jedna-sciana" className="px-3 pt-11 sm:px-4 sm:pt-20 lg:pt-28">
        <div className="overflow-clip rounded-2xl bg-czern pt-11 text-white sm:pt-20">
          <div className="wrap">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <h2 id="jedna-sciana" className="naglowek-sekcji">
                {bezSierot("Co jeszcze zrobimy z podnośnika")}
              </h2>
              <p className="text-lg text-na-czarnym">
                {bezSierot("Powiedz od razu o wszystkim, co widać na elewacji. Ustalimy, co da się zrobić za jednym przyjazdem.")}
              </p>
            </div>
            <Podnosnik />
          </div>
        </div>
      </section>

      <section aria-labelledby="cena" className="jasna wrap py-16 sm:py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start lg:gap-20">
          <div>
            <h2 id="cena" className="naglowek-sekcji">
              Od czego zależy cena mycia okien
            </h2>
            <JednoOtwarte start="0" className="zwijane mt-8 lg:mt-12">
              {CENA.map((c, i) => (
                <div key={c.co} className="border-t border-linia-2 py-5 sm:grid sm:grid-cols-[200px_1fr] sm:gap-8 lg:py-6">
                  <Zwijany nr={i} tytul={bezSierot(c.co)} className="font-sans text-lg leading-snug font-semibold tracking-normal text-zielony-ciemny">
                    <p className="linki-tekst mt-1 text-tekst-2 sm:mt-0">{zeZnacznikami(c.opis)}</p>
                  </Zwijany>
                </div>
              ))}
            </JednoOtwarte>
            <p className={`linki-tekst border-t border-linia-2 pt-5 text-tekst-2 lg:pt-6`}>
              {zeZnacznikami(
                "Sprzątamy też [po pożarze](/sprzatanie-po-pozarze), [po zalaniu](/sprzatanie-po-zalaniu) i [po zgonie](/sprzatanie-po-zgonie).",
              )}
            </p>
          </div>
          <div className={s.klatka}>
            <Image
              src={klatka}
              alt="Wysokie przeszklenie klatki schodowej widziane z dołu, z dużymi szybami i małymi skrzydłami po prawej"
              placeholder="blur"
              sizes="(min-width: 1200px) 460px, (min-width: 1024px) 39vw, (min-width: 500px) 460px, 91vw"
              className="h-auto w-full rounded-xl"
            />
            <span className={s.znak} style={{ left: "34%", top: "56%" }}>
              Stała szyba
            </span>
            <span className={s.znak} style={{ left: "62%", top: "91%" }}>
              Małe skrzydło
            </span>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} linia={false} />

      <div className="h-16 sm:h-20 lg:h-28" />
    </>
  );
}
