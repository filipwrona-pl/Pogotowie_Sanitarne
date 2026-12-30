import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import korytarz from "@/zdjecia/pracownik-z-opryskiwaczem.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { Cytat, MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { dezynfekcja as p } from "./dane";
import { cytat, miasta, opiniaNaStart, wiecej } from "./tresc";
import { Korytarz } from "./Korytarz";
import { Przekroj } from "./Przekroj";
import { RysunekDrzwi } from "./Rysunki";
import s from "./style.module.css";


const przygotowanie = [
  "Nie wchodź do pokoju, w którym woda sięga gniazdek. Po zgonie poczekaj na zgodę policji lub prokuratora, jeśli zabezpieczyli mieszkanie.",
  "Zabierz leki, dokumenty i jedzenie, jeśli możesz tam bezpiecznie wejść.",
  "Zwierzęta zostaw na ten czas u kogoś bliskiego.",
  "Nie polewaj niczego wybielaczem. Zmieszany z octem albo płynem do toalet wydziela trujący gaz.",
];

export function Dezynfekcja() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="overflow-clip rounded-2xl bg-zielony-ciemny text-white">
          <div className={`wrap hero-foto [--pod-zdjeciem:444px] ${s.hero}`}>
            <div className={s.heroTytul}>
              <Okruszki slug="dezynfekcja" nazwa={p.nazwa} className="text-na-zielonym [&_a]:text-white" />
              <h1 id="h1" className={s.h1}>
                {bezSierot("Dezynfekcja mieszkań i budynków")}
              </h1>
              <p className="mt-4 max-w-[540px] text-na-zielonym sm:mt-6 sm:text-lg xl:text-[22px] xl:leading-normal">
                {bezSierot(
                  "Dezynfekcja pomieszczeń po zgonie, po zalaniu ściekami i po chorobie domownika. Jeden pokój, mieszkanie albo cały budynek.",
                )}
              </p>
            </div>
            <div className={s.heroKontakt}>
              <KontaktHero ciemne />
              <OpiniaHero o={opiniaNaStart} ciemne className="mt-5 border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
            </div>
            <div className={`hero-foto-obraz ${s.heroZdjecie}`}>
              <Image
                src={korytarz}
                alt="Pracownik w firmowej bluzie idzie długim korytarzem z opryskiwaczem w ręku"
                fill
                preload
                sizes="(min-width: 1500px) 35vw, (min-width: 1024px) 41vw, (min-width: 640px) 476px, 95vw"
                placeholder="blur"
                className="object-cover object-[52%_42%] max-sm:object-[52%_24%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="miejsca-h2" className="jasna pt-11 sm:pt-20 lg:pt-24">
        <div className="wrap">
          <h2 id="miejsca-h2" className="naglowek-sekcji max-w-[900px]">
            {bezSierot("Co dezynfekujemy w mieszkaniu i na klatce")}
          </h2>
          <p className="mt-4 max-w-[620px] text-lg text-tekst-2">
            {bezSierot("Wybierz, co się stało, i zobacz, których miejsc nie pomijamy. Kółko na rysunku pokaże, dlaczego są ważne.")}
          </p>
        </div>
        <Korytarz />
      </section>

      <WiecejOUsludze {...wiecej} className="pt-14 pb-3 sm:pt-20 sm:pb-4 lg:pt-28" />

      <section aria-labelledby="mycie" className="px-3 sm:px-4">
        <div className="overflow-clip rounded-2xl bg-czern pt-12 text-white sm:pt-16 lg:pt-24">
          <div className="wrap">
            <h2 id="mycie" className="naglowek-sekcji max-w-[14em]">
              {bezSierot("Dlaczego przed dezynfekcją trzeba umyć")}
            </h2>
            <p className="mt-5 max-w-[620px] text-lg text-na-czarnym lg:mt-6 lg:text-[22px] lg:leading-normal">
              {bezSierot(
                "Środek do dezynfekcji działa na to, czego dotknie. Krew, tłuszcz i szlam go osłabiają i zasłaniają bakterie pod spodem. Dlatego zaczynamy od zmycia wszystkiego, co da się zmyć.",
              )}
            </p>
          </div>
          <Przekroj />
        </div>
      </section>

      <section aria-labelledby="umowy-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <div className="max-w-[920px]">
            <h2 id="umowy-h2" className="naglowek-sekcji">
              {bezSierot("Gdzie już dezynfekowaliśmy")}
            </h2>
            <div className={`${s.notatka} linki-tekst`}>
              <p>
                {zeZnacznikami(
                  "W listopadzie 2024 roku podpisaliśmy roczną umowę na dezynfekcję w budynkach komunalnych [w Katowicach](/katowice). Obejmowała mieszkania po zgonach i pomieszczenia zalane nieczystościami.",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Pracowaliśmy też w liceum. Usunęliśmy stamtąd martwe ptaki, a potem posprzątaliśmy i zdezynfekowaliśmy to miejsce.",
                )}
              </p>
            </div>
            <Cytat o={cytat} className="mt-10" />
          </div>
        </div>
      </section>

      <section aria-labelledby="przed-h2" className="px-3 sm:px-4">
        <div className="overflow-clip rounded-2xl wyspa-zielen py-11 sm:py-20">
          <div className="wrap">
            <h2 id="przed-h2" className="naglowek-sekcji lg:text-center">
              {bezSierot("Zanim przyjedziemy i zanim wrócisz")}
            </h2>
            <div className={s.drzwi}>
              <div>
                <h3 className="text-[22px] leading-tight lg:text-[28px]">Przed dezynfekcją</h3>
                <ul className="mt-4">
                  {przygotowanie.map((x) => (
                    <li key={x} className="border-t border-linia-2 py-4 text-lg text-tekst-2">
                      {bezSierot(x)}
                    </li>
                  ))}
                </ul>
              </div>
              <RysunekDrzwi className={s.drzwiRysunek} />
              <div className="linki-tekst">
                <h3 className="text-[22px] leading-tight lg:text-[28px]">{bezSierot("Kiedy można wejść z powrotem")}</h3>
                <div className="mt-4 space-y-4 border-t border-linia-2 pt-4 text-lg text-tekst-2">
                  <p className="font-semibold text-czern">
                    {bezSierot("Porę powrotu ustalamy na miejscu, zanim zaczniemy.")}
                  </p>
                  <p>
                    {bezSierot(
                      "Zależy od użytego środka, wielkości pokoju i tego, czy da się go dobrze przewietrzyć. Powiemy też, co przetrzeć czystą wodą, na przykład blat w kuchni i zabawki.",
                    )}
                  </p>
                  <p>
                    {zeZnacznikami(
                      "Zgłaszasz szkodę z polisy? Zrób zdjęcia, zanim cokolwiek ruszymy. Resztę opisujemy przy [sprzątaniu z ubezpieczenia](/sprzatanie-z-ubezpieczenia). A gdy w środku jest sadza, zacznij od [sprzątania po pożarze](/sprzatanie-po-pozarze).",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
