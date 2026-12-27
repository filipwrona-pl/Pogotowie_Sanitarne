import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import zamglawiacz from "@/zdjecia/dezynfekcja-zamglawiaczem.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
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

      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-2xl bg-zielony-ciemny pt-4 pb-12 text-white [--obwodka:#fff] sm:py-10 lg:pb-20">
          <div className="wrap hero-kolej">
            <Okruszki nazwa={p.nazwa} className="text-na-zielonym [&_a]:text-white" />
            <div className="hero-rozpusc lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div>
                <h1
                  id="h1"
                  className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
                >
                  {bezSierot(p.h1)}
                </h1>
                <p className="mt-4 max-w-[520px] sm:text-lg text-na-zielonym sm:mt-6">
                  {bezSierot(
                    "Usługi DDD to dezynfekcja, dezynsekcja i deratyzacja: na bakterie, na owady i na gryzonie. Nie musisz wiedzieć, której potrzebujesz. Opisz nam, co się dzieje.",
                  )}
                </p>
              </div>
              <div className="hero-rozpusc">
                <KontaktHero ciemne className="mt-6 lg:mt-3" />
                <OpiniaHero o={opinia("Agnieszka", "Jastrzębie-Zdrój")} ciemne className="mt-4 border-t border-white/20 pt-5" />
              </div>
            </div>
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

      <section aria-labelledby="skala-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <Skala />
      </section>

      <section aria-labelledby="zapach-h2" className="px-3 sm:px-4">
        <div className="overflow-clip rounded-2xl wyspa-zielen lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative aspect-[4/3] lg:aspect-auto">
            <Image
              src={zamglawiacz}
              alt="Pracownik w białym kombinezonie, masce i goglach trzyma zamgławiacz do dezynfekcji"
              fill
              sizes="(min-width: 1900px) 42vw, (min-width: 1440px) 802px, (min-width: 1280px) 63vw, (min-width: 1024px) 84vw, (min-width: 768px) 97vw, 96vw"
              placeholder="blur"
              className="object-cover object-[52%_40%]"
            />
          </div>
          <div className={`px-5 py-12 sm:px-8 sm:py-16 lg:py-24 lg:pr-[max(32px,calc((100vw-1240px)/2+16px))] lg:pl-16 ${s.linki}`}>
            <h2 id="zapach-h2" className="naglowek-sekcji">
              {bezSierot("Na zapach jest ozonowanie")}
            </h2>
            <p className="mt-5 text-lg lg:mt-8 lg:text-[22px] lg:leading-normal">
              {zeZnacznikami(
                "Szkodników już nie ma, mieszkanie jest umyte, a nadal w nim czuć? Wtedy przydaje się [ozonowanie i dezodoryzacja](/ozonowanie-i-dezodoryzacja). Zabieg działa dopiero wtedy, gdy usuniemy źródło zapachu.",
              )}
            </p>
            <h3 className="mt-8 border-t border-linia-2 pt-6 text-[22px] leading-tight lg:text-[28px]">Gdy trzeba też posprzątać</h3>
            <p className="mt-3 text-lg text-tekst-2">
              {zeZnacznikami(
                "Dezynfekcja jest częścią [sprzątania po zgonie](/sprzatanie-po-zgonie) i [sprzątania po zalaniu](/sprzatanie-po-zalaniu), a ozonowanie pomaga przy [sprzątaniu po pożarze](/sprzatanie-po-pozarze). Jeśli zgłaszasz szkodę z polisy, zacznij od [sprzątania z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
              )}
            </p>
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

      <PytaniaPodstrony p={p} />
    </>
  );
}
