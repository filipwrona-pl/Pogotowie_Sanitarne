import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import wiezowiec from "@/zdjecia/mycie-elewacji-wiezowca.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { mycieOkienNieotwieranych as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import { Elewacja } from "./Elewacja";
import { Podnosnik } from "./Podnosnik";
import kij from "./mycie-z-ziemi.jpg";
import klatka from "./przeszklona-klatka.jpg";
import s from "./style.module.css";
import szybaPo from "./szyba-po.jpg";
import szybaPrzed from "./szyba-przed.jpg";
import { WyborOkna } from "./WyborOkna";

const CENA = [
  {
    co: "Liczba i wielkość szyb",
    opis: "Policz osobno szyby stałe i te, które się otwierają. Na wielu klatkach schodowych otworzysz najwyżej małe skrzydło z boku.",
  },
  {
    co: "Wysokość i dojazd",
    opis: "Witrynę myje się z chodnika. Do szyb na trzecim piętrze musi podjechać podnośnik, a on potrzebuje twardego miejsca pod ścianą.",
  },
  {
    co: "To, co jest na szkle",
    opis: "Kurz i zacieki schodzą łatwo. Zaprawa albo farba po remoncie zajmują więcej czasu, bo szyby nie można przy tym porysować.",
  },
  {
    co: "Adres",
    opis: "Zależy od niego dojazd i to, czy trzeba zająć chodnik. Przy kilku budynkach podaj wszystkie adresy naraz.",
  },
];

export function MycieOkienNieotwieranych() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-2 sm:px-4 lg:pt-3.5">
        <div className={`${s.wyspa} hero-kolej bg-zielony-ciemny text-white`}>
          <div className="max-lg:hidden">
            <Elewacja />
          </div>
          <div className={`wrap hero-rozpusc ${s.pole}`}>
            <div className={`hero-rozpusc ${s.tekst}`}>
              <Okruszki slug="mycie-okien-nieotwieranych" nazwa="Mycie okien" className="text-na-zielonym [&_a]:text-white" />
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
          </div>
          <div className="lg:hidden">
            <Elewacja mala />
          </div>
        </div>
      </section>

      <section aria-labelledby="ktore-okno" className="jasna wrap py-16 sm:py-20 lg:py-28">
        <h2 id="ktore-okno" className="naglowek-sekcji">
          Którego okna nie da się otworzyć?
        </h2>
        <p className="mt-4 mb-7 max-w-[620px] text-lg text-tekst-2 lg:mb-9">
          {bezSierot("Wybierz podobne. Pokażemy, skąd można się do niego dostać i co sfotografować, zanim zadzwonisz.")}
        </p>
        <WyborOkna />
      </section>

      <WiecejOUsludze {...wiecej} />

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
            {bezSierot("Od środka umyjesz tylko jedną stronę")}
          </h2>
          <div className="mt-6 space-y-5 text-lg text-tekst-2 lg:mt-8 lg:max-w-[480px]">
            <p>
              {bezSierot("Po drugiej zostają kurz, pyłki i zacieki po deszczu. Żeby je zmyć, trzeba stanąć przed szybą od ulicy.")}
            </p>
            <p>
              {bezSierot("Nie wychylaj się przez okno obok i nie wchodź na parapet. Zdjęcia z ziemi wystarczą, żeby zacząć rozmowę.")}
            </p>
            <p>
              {bezSierot("Termin zależy trochę od pogody. Przy silnym wietrze podnośnik nie może pracować, a w pełnym słońcu woda zasycha na szkle i zostawia smugi.")}
            </p>
            <Cytat o={cytat} />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="z-ziemi"
        className="jasna wrap grid gap-8 pt-16 sm:pt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pt-28"
      >
        <div className="flex flex-col justify-between gap-8">
          <div>
            <h2 id="z-ziemi" className="naglowek-sekcji">
              {bezSierot("Czasem wystarczy długi kij i woda")}
            </h2>
            <p className="mt-5 max-w-[34em] text-lg text-tekst-2">
              {bezSierot("Tę przeszkloną klatkę schodową myliśmy z ziemi. Szczotka na teleskopowym kiju sięga aż do górnych szyb. Pod spodem widok od środka przez brudną i przez umytą szybę.")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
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
        </div>
        <Image
          src={kij}
          alt="Teleskopowy kij do mycia okien oparty o wysokie przeszklenie klatki schodowej, widok z ziemi"
          placeholder="blur"
          sizes="(min-width: 1280px) 649px, (min-width: 1024px) 53vw, (min-width: 768px) 94vw, 95vw"
          className="h-auto w-full rounded-xl max-lg:order-first max-sm:aspect-[4/3] max-sm:object-cover"
        />
      </section>

      <section aria-labelledby="jedna-sciana" className="px-3 pt-11 sm:px-4 sm:pt-20 lg:pt-28">
        <div className="overflow-clip rounded-2xl bg-czern pt-11 text-white sm:pt-20">
          <div className="wrap">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <h2 id="jedna-sciana" className="naglowek-sekcji">
                {bezSierot("Podnośnik już stoi. Co jeszcze jest na tej ścianie?")}
              </h2>
              <p className="text-lg text-na-czarnym">
                {bezSierot("Dojazd i ustawienie auta zajmują czas przy każdej wizycie. Powiedz od razu o wszystkim, co widać na elewacji, a ustalimy, co da się zrobić za jednym przyjazdem.")}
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
                "Szyby są czarne od sadzy? Zacznij od strony o [sprzątaniu po pożarze](/sprzatanie-po-pozarze). Pomagamy też [po zalaniu](/sprzatanie-po-zalaniu), [po zgonie](/sprzatanie-po-zgonie) i przy [szkodach z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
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
