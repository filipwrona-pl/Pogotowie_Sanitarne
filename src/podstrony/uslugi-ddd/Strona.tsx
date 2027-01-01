import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import zamglawiacz from "@/zdjecia/dezynfekcja-zamglawiaczem.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, opinia, PraceUslugi, type TrescPrac } from "../CzesciGrup";
import { uslugiDdd as p } from "./dane";
import s from "./style.module.css";
import { Wybierak } from "./Wybierak";

const PRACE: TrescPrac = {
  naglowek: "Co obejmują usługi DDD i ozonowanie",
  wstep: "Pracujemy w mieszkaniach, domach, firmach i całych budynkach.",
  tlo: "jasne",
  uklad: "obok",
  prace: [
    { nazwa: "Dezynfekcja mieszkań i budynków", opis: "Po zgonie, zalaniu i chorobie, także na klatkach schodowych.", slug: "dezynfekcja" },
    { nazwa: "Dezynsekcja i zwalczanie owadów", opis: "Pluskwy, prusaki, karaluchy, pchły, rybiki i mrówki.", slug: "dezynsekcja" },
    { nazwa: "Deratyzacja i zwalczanie gryzoni", opis: "Myszy i szczury. Kontrolujemy też stacje deratyzacyjne.", slug: "deratyzacja" },
    { nazwa: "Ozonowanie i likwidacja zapachów", opis: "Zapach dymu, wilgoci i zwierząt, gdy źródło jest już sprzątnięte.", slug: "ozonowanie-i-dezodoryzacja" },
  ],
};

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

      <PraceUslugi {...PRACE} />

      <OpinieGrupy
        naglowek="Opinie|po dezynsekcji, deratyzacji i dezynfekcji"
        duza={opinia("Jola", "Bytom")}
        male={[opinia("Alicja", "Piotrków Trybunalski"), opinia("Kasia", "Warszawa"), opinia("Bartłomiej", "Przemyśl")]}
      />

      <section aria-labelledby="zapach-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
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
              {bezSierot("Ozonowanie, gdy zostaje zapach")}
            </h2>
            <p className="mt-5 text-lg lg:mt-8 lg:text-[22px] lg:leading-normal">
              {zeZnacznikami(
                "Mieszkanie jest umyte, a nadal w nim czuć? Wtedy przydaje się [ozonowanie i dezodoryzacja](/ozonowanie-i-dezodoryzacja).",
              )}
            </p>
            <h3 className="mt-8 border-t border-linia-2 pt-6 text-[22px] leading-tight lg:text-[28px]">Gdy trzeba też posprzątać</h3>
            <p className="mt-3 text-lg text-tekst-2">
              {zeZnacznikami(
                "Zajmujemy się też [sprzątaniem po zgonie](/sprzatanie-po-zgonie), [po zalaniu](/sprzatanie-po-zalaniu) i [po pożarze](/sprzatanie-po-pozarze).",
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
        dalej="Pracujemy w [całej Polsce](/cala-polska)."
      />

      <PytaniaPodstrony p={p} />
    </>
  );
}
