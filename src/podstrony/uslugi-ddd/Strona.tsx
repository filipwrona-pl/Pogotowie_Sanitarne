import Image from "next/image";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import zamglawiacz from "@/zdjecia/dezynfekcja-zamglawiaczem.jpg";
import { KontaktHero, Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, opinia, OpisyUslug } from "../CzesciGrup";
import { uslugiDdd as p } from "./dane";
import { Skala } from "./Skala";
import s from "./style.module.css";
import { Wybierak } from "./Wybierak";

const OPISY: [string, string][] = [
  [
    "dezynfekcja",
    "Niszczy bakterie i wirusy na podłogach, ścianach i sprzętach. Dezynfekujemy mieszkania po zgonie, po zalaniu ściekami i po chorobie domownika, a w budynkach także pomieszczenia wspólne.",
  ],
  [
    "dezynsekcja",
    "Zwalczamy pluskwy, prusaki, karaluchy, pchły, rybiki i mrówki. Zabieg dobieramy do gatunku, więc przed przyjazdem zapytamy, gdzie widać owady i od kiedy. Przy pluskwach nie przenoś rzeczy do innego pokoju.",
  ],
  [
    "deratyzacja",
    "Pozbywamy się myszy i szczurów z domów, piwnic, firm i budynków wspólnot. Sprawdzamy, którędy wchodzą i gdzie zostawiają ślady. Możemy też przejąć kontrolę stacji deratyzacyjnych, które już stoją w budynku.",
  ],
  [
    "ozonowanie-i-dezodoryzacja",
    "Usuwa zapach dymu, wilgoci, zwierząt i rozkładu. Zaczynamy od znalezienia i sprzątnięcia źródła. Podczas ozonowania w pomieszczeniu nie może być ludzi, zwierząt ani roślin.",
  ],
];

export function UslugiDdd() {
  return (
    <>
      <noscript>
        <style>{`.${s.panel}{display:none!important}`}</style>
      </noscript>

      <section aria-labelledby="h1" data-bez-pojaw className={`wrap ${s.hero}`}>
        <div className="lg:self-center">
          <Okruszki nazwa={p.nazwa} />
          <h1
            id="h1"
            className="mt-2 text-[36px] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
          >
            {bezSierot(p.h1)}
          </h1>
          <p className="mt-4 max-w-[520px] text-lg text-tekst-2 sm:mt-6">
            {bezSierot(
              "Usługi DDD to dezynfekcja, dezynsekcja i deratyzacja: na bakterie, na owady i na gryzonie. Nie musisz wiedzieć, której potrzebujesz. Opisz nam, co się dzieje.",
            )}
          </p>
          <KontaktHero className="mt-6 sm:mt-8" />
          <OpiniaHero o={opinia("Agnieszka", "Jastrzębie-Zdrój")} className="mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
        </div>
        <div className={s.zdjecie}>
          <Image
            src={zamglawiacz}
            alt="Pracownik w białym kombinezonie, masce i goglach trzyma zamgławiacz do dezynfekcji"
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 94vw"
            placeholder="blur"
            className="object-cover object-[50%_30%] lg:object-[52%_50%]"
          />
        </div>
      </section>

      <section aria-labelledby="slowa-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-zielony-ciemny py-12 text-white [--obwodka:#fff] sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="slowa-h2" className="naglowek-sekcji max-w-[900px]">
              {bezSierot("Którą usługę DDD wybrać?")}
            </h2>
            <Wybierak />
          </div>
        </div>
      </section>

      <OpisyUslug
        naglowek="Co obejmują usługi DDD i ozonowanie"
        wstep="Pracujemy w mieszkaniach, domach i firmach, a dla wspólnot i zarządców w całych budynkach."
        opisy={OPISY}
      />

      <OpinieGrupy
        naglowek="Opinie po dezynsekcji, deratyzacji i dezynfekcji"
        duza={opinia("Jola", "Bytom")}
        male={[opinia("Alicja", "Piotrków Trybunalski"), opinia("Kasia", "Warszawa"), opinia("Bartłomiej", "Przemyśl")]}
      />

      <section aria-labelledby="skala-h2" className="wrap py-16 sm:py-24 lg:py-32">
        <h2 id="skala-h2" className="naglowek-sekcji lg:text-center">
          {bezSierot("Szczura usłyszysz, bakterii nie zobaczysz")}
        </h2>
        <Skala />
      </section>

      <section aria-labelledby="zapach-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl bg-mieta-tlo py-12 sm:py-20 lg:py-24">
          <div className={`wrap ${s.linki}`}>
            <h2 id="zapach-h2" className="naglowek-sekcji">
              {bezSierot("Na zapach jest ozonowanie")}
            </h2>
            <p className="mt-5 max-w-[900px] text-[22px] leading-snug lg:mt-8 lg:text-[28px]">
              {zeZnacznikami(
                "Szkodników już nie ma, mieszkanie jest umyte, a nadal w nim czuć? Wtedy przydaje się [ozonowanie i dezodoryzacja](/ozonowanie-i-dezodoryzacja). Zabieg działa dopiero wtedy, gdy usuniemy źródło zapachu.",
              )}
            </p>
            <div className="mt-10 grid gap-8 border-t border-linia-2 pt-8 text-lg text-tekst-2 md:grid-cols-2 md:gap-12 lg:mt-16 lg:gap-20">
              <div>
                <h3 className="text-[22px] leading-tight text-czern lg:text-[28px]">Co powiedzieć przez telefon</h3>
                <p className="mt-3">
                  {zeZnacznikami(
                    "Podaj miejscowość, metraż i to, co widzisz, słyszysz albo czujesz. Powiedz też, czy w domu są dzieci lub zwierzęta i czy ktoś już coś rozpylał albo wykładał.",
                  )}
                </p>
              </div>
              <div>
                <h3 className="text-[22px] leading-tight text-czern lg:text-[28px]">Gdy trzeba też posprzątać</h3>
                <p className="mt-3">
                  {zeZnacznikami(
                    "Dezynfekcja jest częścią [sprzątania po zgonie](/sprzatanie-po-zgonie) i [sprzątania po zalaniu](/sprzatanie-po-zalaniu), a ozonowanie pomaga przy [sprzątaniu po pożarze](/sprzatanie-po-pozarze). Jeśli zgłaszasz szkodę z polisy, zacznij od [sprzątania z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MiastaGrupy
        naglowek="Usługi DDD w Gliwicach, Katowicach, Wrocławiu i Zakopanem"
        teksty={[
          "Deratyzacja piwnic, dezynsekcja i dezynfekcja mieszkań, również w Zabrzu, Pyskowicach i Tarnowskich Górach.",
          "W blokach zgłoście owady razem z sąsiadami. Przyjeżdżamy też do Mysłowic, Siemianowic Śląskich i Jaworzna.",
          "Pozbywamy się pluskiew, prusaków i gryzoni, także w Siechnicach, Długołęce i Kątach Wrocławskich.",
          "Prowadzisz pensjonat? Powiedz, kiedy przyjeżdżają goście. Dojeżdżamy też do Bukowiny i Białki Tatrzańskiej.",
        ]}
        dalej="O dezynfekcję, dezynsekcję lub deratyzację w innym mieście też możesz zapytać, pracujemy w [całej Polsce](/cala-polska)."
      />

      <div className="px-3 sm:px-4">
        <hr className="border-linia-2" />
      </div>
      <PytaniaPodstrony p={p} wyspa={false} />
    </>
  );
}
