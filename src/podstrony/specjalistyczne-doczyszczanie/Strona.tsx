import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, PraceUslugi } from "../CzesciGrup";
import { specjalistyczneDoczyszczanie as p } from "./dane";
import { miasta, opiniaNaStart, prace } from "./tresc";
import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";
import { Kadry } from "./Kadry";
import { Pasy, type Material } from "./Pasy";
import { Deski, DeskiBrud, Kabina, KabinaBrud, Kuchnia, KuchniaBrud, Plytki, PlytkiBrud, Sciana, ScianaBrud } from "./rysunki";
import s from "./style.module.css";

const materialy: Material[] = [
  {
    nazwa: "Płytki i fugi",
    zbiera: "W fugę wsiąkają tłuszcz i brudna woda.",
    nieRob: "Nie lej octu ani odkamieniacza na fugę cementową. Kwas ją osłabia.",
    zapytamy: "Ile metrów ma podłoga albo ściana i czy fuga się kruszy.",
    gora: 0,
    rysunek: <Plytki />,
    brud: <PlytkiBrud />,
  },
  {
    nazwa: "Drewniana podłoga",
    zbiera: "Brud wchodzi między deski i tam, gdzie starł się lakier.",
    nieRob: "Nie zalewaj desek wodą i nie kładź mokrych szmat. Drewno od wody pęcznieje.",
    zapytamy: "Czy deski są lakierowane, olejowane czy malowane i czy stoją na nich meble.",
    gora: 0,
    rysunek: <Deski />,
    brud: <DeskiBrud />,
  },
  {
    nazwa: "Kabina i armatura",
    zbiera: "Na szkle i bateriach osadza się kamień z mydłem.",
    nieRob: "Nie szoruj szkła i chromu proszkiem ani drucianą gąbką. Rysy już zostaną.",
    zapytamy: "Czy kabina jest szklana, czy z tworzywa i czy szkło jest już porysowane.",
    gora: 60,
    rysunek: <Kabina />,
    brud: <KabinaBrud />,
  },
  {
    nazwa: "Kuchnia",
    zbiera: "Tłuszcz siada na okapie, frontach i płytkach, a potem twardnieje.",
    nieRob: "Nie mieszaj środków. Wybielacz z chlorem i kwaśny odkamieniacz wydzielają trujący gaz.",
    zapytamy: "Które miejsca są najbardziej zatłuszczone i czy meble zostają w kuchni.",
    gora: 90,
    rysunek: <Kuchnia />,
    brud: <KuchniaBrud />,
  },
  {
    nazwa: "Ściany i drzwi",
    zbiera: "Dym z papierosów, kurz i ślady rąk.",
    nieRob: "Nie zamalowuj żółtych i tłustych plam, bo często wychodzą spod farby.",
    zapytamy: "Jaka farba jest na ścianie i czy w mieszkaniu ktoś palił.",
    gora: 215,
    rysunek: <Sciana />,
    brud: <ScianaBrud />,
  },
];

const zdjecia = [
  ["Od progu", "Stań w drzwiach i obejmij podłogę razem ze ścianami."],
  ["Z bliska", "Zapal światło i połóż obok plamy monetę dla porównania."],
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
              Specjalistyczne <span className="block">doczyszczanie</span> mieszkań i&nbsp;lokali
            </h1>
            <p className="mt-4 max-w-[30em] sm:text-lg text-tekst-2 sm:mt-5 xl:text-[22px] xl:leading-normal">
              {bezSierot(
                "Czyścimy mocno zabrudzone mieszkania, domy, piwnice i lokale użytkowe. Metodę i środki dobieramy do rodzaju zabrudzenia.",
              )}
            </p>
            <KontaktHero ciemne className="mt-6 lg:mt-8" />
            <OpiniaHero o={opiniaNaStart} ciemne className="mt-5 max-w-[500px] border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
          </div>
          <Image
            src={sprzet}
            alt="Sprzęt i środki do sprzątania przygotowane na zleceniu"
            placeholder="blur"
            preload
            sizes="(min-width: 1920px) 47vw, (min-width: 1280px) 905px, (min-width: 1024px) 89vw, 97vw"
            className={`hero-foto-obraz ${s.zdjecie}`}
          />
        </div>
      </section>

      <PraceUslugi {...prace} className="pt-3 sm:pt-4" />

      <section aria-labelledby="materialy-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-end lg:gap-16">
            <h2 id="materialy-h2" className="naglowek-sekcji">
              Co trzeba doczyścić?
            </h2>
            <p className="text-lg text-tekst-2">
              {bezSierot("Wybierz materiał i zobacz, czego na nim nie robić.")}
            </p>
          </div>
          <div className="mt-8 lg:mt-12">
            <Pasy materialy={materialy} />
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
          <p className="linki-tekst mt-8 max-w-[720px] text-lg text-tekst-2 lg:mt-12">
            {zeZnacznikami(
              "Doczyszczamy też podczas [sprzątania po zgonie](/sprzatanie-po-zgonie), [po zalaniu](/sprzatanie-po-zalaniu) albo [po pożarze](/sprzatanie-po-pozarze).",
            )}
          </p>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
