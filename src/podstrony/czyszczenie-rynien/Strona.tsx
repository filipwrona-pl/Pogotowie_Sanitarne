import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { Bloki } from "./Bloki";
import { czyszczenieRynien as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import { Rura } from "./Rura";
import { RynnaGora } from "./RynnaGora";
import s from "./style.module.css";
import { Zator, type Objaw } from "./Zator";
import czysta from "./czysta-rynna-przy-dachu.jpg";
import lej from "./przepychanie-leja.jpg";
import liscie from "./rynna-pelna-lisci.jpg";
import mech from "./mech-w-rynnie.jpg";
import wylot from "./udraznianie-wylotu.jpg";

const OBJAWY: Objaw[] = [
  {
    objaw: "Woda leje się przez krawędź",
    miejsce: "Rynna jest pełna",
    znaczy: bezSierot("Liście i mech trzymają wodę albo zasłoniły wylot. Deszcz nie ma dokąd spłynąć, więc przelewa się przodem."),
    robimy: bezSierot("Wybieramy wszystko z rynny na całej długości i odsłaniamy wylot."),
  },
  {
    objaw: "Mokra plama na ścianie",
    miejsce: "Zator w kolanku",
    znaczy: bezSierot("Woda stoi nad zatorem i ucieka przez łączenie rur. Plama robi się wtedy obok kolanka."),
    robimy: bezSierot("Przepychamy kolanko giętką sprężyną. Jeśli po czyszczeniu dalej cieknie, złącze powinien obejrzeć dekarz."),
  },
  {
    objaw: "Bulgocze w rurze",
    miejsce: "Lej jest przytkany",
    znaczy: bezSierot("Woda jeszcze schodzi, ale powoli i razem z powietrzem. Warto wyczyścić lej, zanim zatka się całkiem."),
    robimy: bezSierot("Wyjmujemy z leja liście i gałązki, a resztę przepychamy sprężyną."),
  },
  {
    objaw: "Woda stoi przy fundamencie",
    miejsce: "Zator na dole rury",
    znaczy: bezSierot("Liście zjechały rurą i zatrzymały się przy ziemi, a woda wsiąka pod ścianą. Podobnie jest, gdy zatkał się odpływ pod ziemią. Wtedy potrzebny będzie hydraulik."),
    robimy: zeZnacznikami("Udrażniamy dolny odcinek rury. Gdy woda weszła do piwnicy, robimy też [sprzątanie po zalaniu](/sprzatanie-po-zalaniu)."),
  },
];

const MIESIACE = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"];
const CENA = [
  "wysokość budynku",
  "długość rynien i liczba rur",
  "liście, mech czy zator w rurze",
  "miejsce na podnośnik pod ścianą",
];

export function CzyszczenieRynien() {
  return (
    <>
      <div className={s.strona}>
        <section aria-labelledby="h1" data-bez-pojaw className="relative">
          <RynnaGora />
          <Rura className={s.ruraPierwsza} />
          <div className={`wrap ${s.miejsceNaRure} ${s.pierwszy} hero-kolej`}>
            <div className="hero-rozpusc">
              <Okruszki slug="czyszczenie-rynien" nazwa={p.nazwa} className="text-tekst-2" />
              <h1 id="h1" className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]">
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[520px] sm:text-lg text-tekst-2 sm:mt-6 xl:text-[22px] xl:leading-normal">
                {bezSierot("Czyszczenie rynien zaczynamy od wybrania liści, potem udrażniamy rurę. Do wyższych budynków przyjeżdżamy z podnośnikiem.")}
              </p>
              <KontaktHero className="mt-5 sm:mt-8" />
              <OpiniaHero o={opiniaNaStart} className="mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
            </div>
            <Image
              src={lej}
              alt="Dłoń w rękawicy wsuwa giętką sprężynę w lej na szczycie rury spustowej"
              placeholder="blur"
              preload
              sizes="(min-width: 1280px) 629px, (min-width: 1024px) 50vw, 94vw"
              className={`${s.zdjecieHero} max-sm:mt-5`}
            />
          </div>
        </section>

        <section aria-labelledby="zator-h2" className="relative px-3 sm:px-4">
          <Rura className={s.naCiemnym} />
          <div className="overflow-clip rounded-2xl bg-zielony-ciemny text-white [--obwodka:#fff]">
            <Zator objawy={OBJAWY}>
              <h2 id="zator-h2" className="naglowek-sekcji">
                Gdzie się zapchało?
              </h2>
              <p className="mt-3 text-na-zielonym sm:mt-5 sm:text-lg">Wybierz, co widzisz przy swojej rynnie.</p>
            </Zator>
            <div className="wrap">
              <div className={`${s.dekarz} ${s.wWyspie}`}>
                <h3 className="text-[22px] leading-[1.2]">Kiedy wezwać dekarza</h3>
                <p className="text-na-zielonym sm:text-lg">
                  {bezSierot("Gdy rynna jest dziurawa, oberwana albo źle nachylona, czyszczenie nie pomoże. Rynien nie naprawiamy.")}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="zdjecia-h2" className="relative">
          <Rura />
          <div className={`wrap ${s.miejsceNaRure} ${s.zdjecia}`}>
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
              <h2 id="zdjecia-h2" className="naglowek-sekcji">
                {bezSierot("Liście, mech i zapchany wylot")}
              </h2>
              <div>
                <p className="text-lg text-tekst-2">
                  {bezSierot("Mokre liście zbijają się w ciężką warstwę i zasłaniają wylot. Gdy rynny długo nikt nie czyścił, wyrasta w niej mech. Przy udrażnianiu rynien wybieramy jedno i drugie, a zapchaną rurę przepychamy sprężyną.")}
                </p>
                <Cytat o={cytat} className="mt-6" />
              </div>
            </div>
            <div className={s.siatka}>
              <Image src={liscie} alt="Rynna przy płaskim dachu wypełniona żółtymi liśćmi brzozy" placeholder="blur" sizes="(min-width: 1280px) 276px, (min-width: 1024px) 22vw, 46vw" className="object-[60%_45%]" />
              <Image src={mech} alt="Zielony mech w rynnie pod dachówkami" placeholder="blur" sizes="(min-width: 1280px) 294px, (min-width: 1024px) 24vw, 46vw" />
              <Image src={wylot} alt="Sprężyna z czerwonym uchwytem wsunięta w okrągły wylot na dnie rynny" placeholder="blur" sizes="(min-width: 1280px) 488px, (min-width: 1024px) 39vw, 65vw" className="object-[100%_50%]" />
              <Image src={czysta} alt="Pusta, czysta rynna wzdłuż dachu krytego papą" placeholder="blur" sizes="(min-width: 1280px) 276px, (min-width: 1024px) 22vw, 46vw" />
            </div>
          </div>
        </section>

        <div className="relative">
          <Rura />
          <WiecejOUsludze {...wiecej} className={`pb-3 sm:pb-4 ${s.miejsceNaRure}`} />
        </div>

        <section aria-labelledby="rok-h2" className="relative px-3 sm:px-4">
          <Rura className={s.naCiemnym} />
          <div className="rounded-2xl bg-czern py-11 text-white sm:py-20">
            <div className="wrap">
              <div className={s.wWyspie}>
                <h2 id="rok-h2" className="naglowek-sekcji">
                  Kiedy czyścić rynny
                </h2>
                <div data-bez-pojaw aria-hidden="true" className={s.rok}>
                  <svg viewBox="0 0 1200 220" preserveAspectRatio="none" fill="none">
                    <path className={s.okres} d="M200 200C230 200 250 118 300 118C350 118 370 200 400 200Z" />
                    <path className={s.okres} d="M980 200C1020 200 1040 14 1090 14C1140 14 1150 200 1180 200Z" />
                    <path
                      className={s.liniaRoku}
                      d="M0 200H200C230 200 250 118 300 118C350 118 370 200 400 200H980C1020 200 1040 14 1090 14C1140 14 1150 200 1180 200H1200"
                    />
                  </svg>
                  <div className={s.miesiace}>
                    {MIESIACE.map((m, i) => (
                      <span key={m} className={[2, 3, 10, 11].includes(i) ? s.miesiacWazny : ""}>
                        <span className="max-md:hidden">{m}</span>
                        <span className="md:hidden">{m[0]}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div className={s.okresy}>
                  <div>
                    <h3 className="text-[28px] leading-[1.1] sm:text-[44px]">Po zimie</h3>
                    <p className="mt-2 font-semibold text-tlo">marzec i kwiecień</p>
                    <p className="mt-3 max-w-[420px] text-na-czarnym sm:text-lg">
                      {bezSierot("W rynnie zostają piasek, gałązki i resztki, które zniósł topniejący śnieg.")}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[28px] leading-[1.1] sm:text-[44px]">Po liściach</h3>
                    <p className="mt-2 font-semibold text-tlo">listopad i początek grudnia</p>
                    <p className="mt-3 max-w-[420px] text-na-czarnym sm:text-lg">
                      {bezSierot("Poczekaj, aż drzewa obok będą gołe. Inaczej rynna zapełni się drugi raz.")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="bloki-h2" className={`relative ${s.sekcjaBloki}`}>
          <Rura className={s.ruraOstatnia} />
          <div className={`wrap ${s.miejsceNaRure} ${s.wspolnoty}`}>
            <h2 id="bloki-h2" className="naglowek-sekcji max-w-[820px]">
              {bezSierot("Rynny w bloku albo w kilku budynkach")}
            </h2>
            <div className={s.kolumny}>
              <div className={s.akapity}>
                <p>
                  {zeZnacznikami(
                    "Zarządzasz wspólnotą? Wyczyścimy rynny przy kilku klatkach i budynkach w jednym zleceniu. Zimą na tych samych dachach zajmiemy się [śniegiem i soplami](/odsniezanie-dachow).",
                  )}
                </p>
                <p>
                  {zeZnacznikami(
                    "Administracjom pomagamy też po [zgonie w lokalu](/sprzatanie-po-zgonie) i po [pożarze](/sprzatanie-po-pozarze). Jeśli woda z rynny zalała mieszkanie, zrób zdjęcia i zapytaj nas o [sprzątanie z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
                  )}
                </p>
              </div>
              <div className={s.cena}>
                <h3 className="text-[22px] leading-[1.2]">Od czego zależy cena</h3>
                <ul>
                  {CENA.map((c) => (
                    <li key={c}>{bezSierot(c)}</li>
                  ))}
                </ul>
                <p>
                  {zeZnacznikami(
                    "Podaj to przez telefon razem z adresem.",
                  )}
                </p>
              </div>
            </div>
          </div>
          <div className={s.ulica}>
            <Bloki />
            <svg aria-hidden="true" className={s.studzienka} viewBox="0 0 88 40">
              <path d="M4 1.5H84L76 38H12Z" />
              <path d="M22 9L25 30M36 9L37 30M52 9L51 30M66 9L63 30" />
            </svg>
          </div>
        </section>
      </div>
      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} linia={false} />
    </>
  );
}
