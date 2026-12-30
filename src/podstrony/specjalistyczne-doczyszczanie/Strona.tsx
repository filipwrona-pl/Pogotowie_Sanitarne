import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { specjalistyczneDoczyszczanie as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import lazienka from "./lazienka-po-doczyszczeniu.jpg";
import { Kadry } from "./Kadry";
import { Pasy, type Material } from "./Pasy";
import podlogaPo from "./podloga-po.jpg";
import podlogaPrzed from "./podloga-przed.jpg";
import { Deski, DeskiBrud, Kabina, KabinaBrud, Kuchnia, KuchniaBrud, Plytki, PlytkiBrud, Sciana, ScianaBrud } from "./rysunki";
import s from "./style.module.css";

const materialy: Material[] = [
  {
    nazwa: "Płytki i fugi",
    zbiera: "Fuga jest porowata. Wsiąkają w nią tłuszcz i brudna woda, dlatego ciemnieje szybciej niż płytka.",
    nieRob: "Nie lej octu ani odkamieniacza na fugę cementową. Kwas ją osłabia.",
    zapytamy: "Ile metrów ma podłoga albo ściana i czy fuga się kruszy.",
    srodek: 44,
    gora: 0,
    rysunek: <Plytki />,
    brud: <PlytkiBrud />,
  },
  {
    nazwa: "Drewniana podłoga",
    zbiera: "Brud wchodzi w szczeliny między deskami i w miejsca, w których lakier albo farba już się starły.",
    nieRob: "Nie zalewaj desek wodą i nie kładź mokrych szmat. Drewno od wody pęcznieje.",
    zapytamy: "Czy deski są lakierowane, olejowane czy malowane i czy stoją na nich meble.",
    srodek: 250,
    gora: 0,
    rysunek: <Deski />,
    brud: <DeskiBrud />,
  },
  {
    nazwa: "Kabina i armatura",
    zbiera: "Na szkle i bateriach osadza się kamień z wody, a do niego przykleja się mydło.",
    nieRob: "Nie szoruj szkła i chromu proszkiem ani drucianą gąbką. Rysy już zostaną.",
    zapytamy: "Czy kabina jest szklana, czy z tworzywa i czy szkło jest już porysowane.",
    srodek: 200,
    gora: 60,
    rysunek: <Kabina />,
    brud: <KabinaBrud />,
  },
  {
    nazwa: "Kuchnia",
    zbiera: "Tłuszcz z gotowania siada na okapie, frontach i płytkach. Z czasem twardnieje i łapie kurz.",
    nieRob: "Nie mieszaj środków. Wybielacz z chlorem i kwaśny odkamieniacz wydzielają trujący gaz.",
    zapytamy: "Które miejsca są najbardziej zatłuszczone i czy meble zostają w kuchni.",
    srodek: 210,
    gora: 90,
    rysunek: <Kuchnia />,
    brud: <KuchniaBrud />,
  },
  {
    nazwa: "Ściany i drzwi",
    zbiera: "Dym z papierosów, kurz i ślady rąk. Najwięcej jest ich przy klamkach i włącznikach.",
    nieRob: "Nie zamalowuj żółtych i tłustych plam zwykłą farbą. Często wychodzą spod nowej warstwy.",
    zapytamy: "Jaka farba jest na ścianie i czy w mieszkaniu ktoś palił.",
    srodek: 180,
    gora: 215,
    rysunek: <Sciana />,
    brud: <ScianaBrud />,
  },
];

const zdjecia = [
  ["Od progu", "Stań w drzwiach i obejmij podłogę razem ze ścianami. Widać wtedy, ile jest pracy."],
  ["Z bliska", "Zapal światło i połóż obok plamy monetę. Od razu będzie wiadomo, jak duży jest ślad."],
];

const granice = [
  ["Fugi", "Są ciemne, ale twarde", "Kruszą się albo wypadają"],
  ["Deski", "Brud leży na lakierze lub farbie", "Są miękkie, spuchnięte albo spróchniałe"],
  ["Szkło i chrom", "Pokrywa je biały osad", "Są porysowane, a chrom się łuszczy"],
  ["Ściany", "Farba trzyma się podłoża", "Tynk odpada albo jest przemoczony"],
];

export function SpecjalistyczneDoczyszczanie() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className={`wyspa-zielen hero-foto [--pod-zdjeciem:450px] ${s.hero}`}>
          <div className={s.tresc}>
            <Okruszki slug="specjalistyczne-doczyszczanie" nazwa="Doczyszczanie" className="text-tekst-2" />
            <h1 id="h1" className="mt-2 text-[clamp(36px,10.3vw,46px)] leading-[1.04] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px]">
              Specjalistyczne <span className="block">doczyszczanie</span> podłóg i&nbsp;łazienek
            </h1>
            <p className="mt-4 max-w-[30em] sm:text-lg text-tekst-2 sm:mt-5 xl:text-[22px] xl:leading-normal">
              {bezSierot(
                "Specjalistyczne doczyszczanie to praca przy mocno zabrudzonych powierzchniach, z którymi zwykłe sprzątanie sobie nie radzi.",
              )}
            </p>
            <KontaktHero ciemne className="mt-6 lg:mt-8" />
            <OpiniaHero o={opiniaNaStart} ciemne className="mt-5 max-w-[500px] border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
          </div>
          <Image
            src={lazienka}
            alt="Doczyszczona łazienka w starym mieszkaniu: kabina prysznicowa i lśniąca podłoga w kratę"
            placeholder="blur"
            preload
            sizes="(min-width: 1024px) 58vw, 97vw"
            className={`hero-foto-obraz ${s.zdjecie}`}
          />
        </div>
      </section>

      <section aria-labelledby="materialy-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-end lg:gap-16">
            <h2 id="materialy-h2" className="naglowek-sekcji">
              Co trzeba doczyścić?
            </h2>
            <p className="text-lg text-tekst-2">
              {bezSierot("Wybierz materiał. Zobaczysz, czego na nim nie robić i co powiedzieć nam przez telefon.")}
            </p>
          </div>
          <div className="mt-8 lg:mt-12">
            <Pasy materialy={materialy} />
          </div>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="podloga-h2" className="jasna pt-11 sm:pt-20 lg:pt-28 pb-11 sm:pb-20 lg:pb-28">
        <div className="wrap grid grid-cols-12 gap-x-3 sm:gap-x-4 lg:gap-x-8">
          <div className="col-span-6 self-end max-sm:*:aspect-[4/5]! sm:col-span-5 lg:col-span-4">
            <ZdjecieEtap
              etap="przed"
              src={podlogaPrzed}
              kadr={podlogaPrzed.width / podlogaPrzed.height}
              alt="Drewniana podłoga pokryta kurzem, gruzem i zaschniętym brudem"
              sizes="(min-width: 1280px) 371px, (min-width: 1024px) 30vw, (min-width: 640px) 39vw, 46vw"
            />
          </div>
          <div className="col-span-6 self-end max-sm:*:aspect-[4/5]! sm:col-span-7 lg:col-span-8 lg:col-start-5">
            <ZdjecieEtap
              etap="po"
              src={podlogaPo}
              kadr={podlogaPo.width / podlogaPo.height}
              alt="Ta sama podłoga po umyciu: żółte deski odbijają światło z okien, widać przetarcia starej farby"
              sizes="(min-width: 1280px) 774px, (min-width: 1024px) 63vw, (min-width: 640px) 55vw, 104vw"
            />
          </div>
          <div className="col-span-12 mt-8 grid gap-4 sm:mt-12 lg:col-span-12 lg:grid-cols-2 lg:gap-16">
            <h2 id="podloga-h2" className="naglowek-sekcji">
              {bezSierot("Brud zszedł, a stara farba została")}
            </h2>
            <div className={`linki-tekst space-y-4 text-lg text-tekst-2`}>
              <p>
                {bezSierot(
                  "To ta sama drewniana podłoga. Po umyciu widać deski, ale też przetarcia i ubytki farby. Tego czyszczenie nie cofnie.",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Doczyszczanie bywa częścią większej pracy, na przykład [sprzątania po zgonie](/sprzatanie-po-zgonie), [po zalaniu](/sprzatanie-po-zalaniu) albo [po pożarze](/sprzatanie-po-pozarze). Jeśli masz polisę, przed myciem przeczytaj o [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
                )}
              </p>
              <Cytat o={cytat} className="mt-8" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="zdjecia-h2" className="px-3 sm:px-4">
        <div className="overflow-clip rounded-2xl bg-zielony-ciemny py-12 text-white [--obwodka:#fff] sm:py-20">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
            <Kadry />
            <div className="max-lg:order-first">
              <h2 id="zdjecia-h2" className="naglowek-sekcji">
                {bezSierot("Zrób dwa zdjęcia, zanim zadzwonisz")}
              </h2>
              <dl className="mt-6 space-y-5 lg:mt-8">
                {zdjecia.map(([nazwa, opis]) => (
                  <div key={nazwa}>
                    <dt className="text-[22px] font-semibold">{nazwa}</dt>
                    <dd className="mt-1 text-lg text-na-zielonym">{bezSierot(opis)}</dd>
                  </div>
                ))}
              </dl>
              <p className={`linki-tekst ${s.linkiJasne} mt-8 text-lg text-na-zielonym`}>
                {zeZnacznikami(
                  "Razem ze zdjęciami podaj miejscowość i powiedz, czy w mieszkaniu ktoś teraz mieszka.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="granice-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="granice-h2" className="naglowek-sekcji max-w-[900px]">
            {bezSierot("Kiedy czyścić, a kiedy wymienić")}
          </h2>
          <table className={s.tabela}>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Materiał</span>
                </th>
                <th scope="col">Warto spróbować doczyścić</th>
                <th scope="col">Raczej do wymiany</th>
              </tr>
            </thead>
            <tbody>
              {granice.map(([material, czyscic, wymienic]) => (
                <tr key={material}>
                  <th scope="row">{bezSierot(material)}</th>
                  <td data-kolumna="Doczyścić">{bezSierot(czyscic)}</td>
                  <td data-kolumna="Wymienić">{bezSierot(wymienic)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
