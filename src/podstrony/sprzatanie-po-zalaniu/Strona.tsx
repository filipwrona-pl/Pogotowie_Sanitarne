import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import osuszacz from "@/zdjecia/osuszacz-w-piwnicy.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, WiecejOUsludze } from "../CzesciGrup";
import { ZdjecieEtap } from "../ZdjecieEtap";
import { sprzataniePoZalaniu as p } from "./dane";
import { miasta, opinie, opiniaNaStart, wiecej } from "./tresc";
import mul from "./mul-na-podlodze.jpg";
import piwnicaPo from "./piwnica-po.jpg";
import piwnicaPrzed from "./piwnica-przed.jpg";
import { Przekroj } from "./Przekroj";
import { Rzeczy } from "./Rzeczy";
import s from "./style.module.css";

export function SprzataniePoZalaniu() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className={s.hero}>
        <div className="wrap hero-foto hero-foto-jasne [--pod-zdjeciem:496px] grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-center lg:gap-16">
          <div>
            <Okruszki slug="sprzatanie-po-zalaniu" nazwa={p.nazwa} className="text-tekst-2" />
            <h1 id="h1" className="mt-2 text-[clamp(36px,10.3vw,46px)] leading-[1.04] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px]">
              Sprzątanie <span className="whitespace-nowrap">po&nbsp;zalaniu</span> mieszkania i&nbsp;piwnicy
            </h1>
            <p className="mt-4 leading-[1.45] text-tekst-2 sm:mt-5 sm:max-w-[30ch] sm:text-[22px]">
              {bezSierot("Zbieramy wodę i szlam, sprzątamy i dezynfekujemy, także po wybiciu kanalizacji.")}
            </p>
            <KontaktHero className="mt-6 lg:mt-8" />
            <OpiniaHero o={opiniaNaStart} className="mt-5 max-w-[500px] border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
          </div>
          <Image
            src={osuszacz}
            alt="Żółto-czarny osuszacz powietrza stoi w betonowej piwnicy pod rurami"
            placeholder="blur"
            preload
            sizes="(min-width: 1280px) 612px, (min-width: 1024px) 48vw, (min-width: 768px) 94vw, 95vw"
            className={`hero-foto-obraz ${s.zdjecie}`}
          />
        </div>
      </section>

      <section aria-labelledby="zakres-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl wyspa-zielen">
        <div className="wrap grid gap-10 py-11 sm:py-20 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center lg:gap-20 lg:py-28">
          <div>
            <h2 id="zakres-h2" className="naglowek-sekcji">
              Co robimy po zalaniu
            </h2>
            <p className="mt-6 max-w-[34ch] text-[22px] leading-[1.45] sm:text-[28px] sm:leading-[1.4]">
              {bezSierot(
                "Zbieramy wodę, myjemy podłogi i ściany, a potem je dezynfekujemy. Zniszczone meble i rzeczy wynosimy i wywozimy.",
              )}
            </p>
            <div className={`mt-8 grid max-w-[620px] gap-4 border-t border-linia-2 pt-6 text-tekst-2 linki-tekst ${s.linki}`}>
              <p>
                {zeZnacznikami(
                  "**Zanim wejdziesz do środka:** jeśli woda sięga kontaktów albo kabli, zostań na zewnątrz, dopóki prąd nie jest odcięty. Gdy ktoś jest ranny albo czuć gaz, wyjdź i zadzwoń pod 112.",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Nie wiesz, czy wystarczy otworzyć okna? Zrób [krótki test w naszym poradniku](/blog/zalane-mieszkanie-wietrzyc-czy-osuszac).",
                )}
              </p>
            </div>
          </div>
          <figure>
            <Image
              src={mul}
              alt="Płytki pokryte mułem i resztkami wody, w progu mokra wycieraczka"
              placeholder="blur"
              sizes="(min-width: 1024px) 411px, 91vw"
              className="aspect-[5/4] w-full rounded-xl object-cover object-[50%_42%] sm:aspect-[4/3] lg:aspect-[4/5]"
            />
            <figcaption className="mt-3 text-tekst-2">Muł na podłodze, zanim zaczniemy sprzątać</figcaption>
          </figure>
        </div>
        </div>
      </section>

      <section aria-labelledby="piwnica-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="piwnica-h2" className="naglowek-sekcji">
            {bezSierot("Piwnica przed sprzątaniem i po nim")}
          </h2>
          <p className="max-w-[34em] text-lg text-tekst-2">
            {bezSierot("To ta sama piwnica. Wynieśliśmy lodówkę, kartony i mokre rzeczy, a z podłogi zebraliśmy wodę.")}
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-12">
          <ZdjecieEtap
            src={piwnicaPrzed}
            alt="Zalana piwnica z lodówką, kartonami i workami na mokrej podłodze"
            etap="przed"
            sizes="(min-width: 1240px) 580px, 50vw"
          />
          <ZdjecieEtap
            src={piwnicaPo}
            alt="Ta sama piwnica pusta, bez stojącej wody"
            etap="po"
            sizes="(min-width: 1240px) 580px, 50vw"
          />
        </div>
      </section>

      <WiecejOUsludze {...wiecej} className="pb-3 sm:pb-4" />

      <section aria-labelledby="droga-h2" className="px-3 sm:px-4">
        <div className={`overflow-clip rounded-2xl bg-zielony-ciemny pt-14 text-white sm:pt-20 ${s.wyspa}`}>
          <div className="wrap">
            <h2 id="droga-h2" className="naglowek-sekcji">
              {bezSierot("Co zrobić, gdy woda zalewa mieszkanie?")}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[18px] text-na-zielonym">
              {bezSierot("Najpierw ustal, skąd leci. Wybierz źródło, a zobaczysz, którędy woda idzie przez budynek i co zrobić, zanim przyjedziemy.")}
            </p>
            <Przekroj />
            <noscript>
              <style>{`.${s.opis}{grid-area:auto!important;visibility:visible!important;opacity:1!important}`}</style>
            </noscript>
          </div>
        </div>
      </section>

      <OpinieGrupy {...opinie} />

      <section aria-labelledby="rzeczy-h2" className="jasna wrap py-11 sm:py-20 lg:py-28">
        <h2 id="rzeczy-h2" className="naglowek-sekcji">
          {bezSierot("Co da się uratować po zalaniu?")}
        </h2>
        <Rzeczy />
        <p className={`mt-10 max-w-[620px] text-tekst-2 linki-tekst ${s.linki}`}>
          {zeZnacznikami(
            "Ścieki niosą bakterie, dlatego miękkich rzeczy po nich zwykle się nie ratuje. Zanim cokolwiek wyrzucisz, zrób zdjęcia. Przydadzą się, gdy szkoda idzie [z ubezpieczenia](/sprzatanie-z-ubezpieczenia).",
          )}
        </p>
      </section>

      <section aria-labelledby="rozmowa-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl wyspa-czern py-11 sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="rozmowa-h2" className="naglowek-sekcji">
              Co powiedzieć przez telefon
            </h2>
            <blockquote className={s.rozmowa}>
              <p>
                „Zalało nam <b>piwnicę w&nbsp;Zabrzu</b>. Woda poszła <b>z&nbsp;kanalizacji</b>, stoi <b>od&nbsp;rana</b>{" "}
                i&nbsp;sięga <b>kostek</b>. Prąd jest <b>wyłączony</b>. W&nbsp;środku są <b>kartony i&nbsp;stara szafa</b>.”
              </p>
            </blockquote>
            <div className={`mt-10 grid gap-5 text-tekst-2 sm:grid-cols-2 sm:gap-12 lg:mt-14 lg:ml-auto lg:max-w-[860px] linki-tekst ${s.linki}`}>
              <p>
                {bezSierot(
                  "Podmień podkreślone słowa na swoje. Tyle wystarczy, żebyśmy wiedzieli, z czym przyjechać, i mogli porozmawiać o cenie.",
                )}
              </p>
              <p>
                {zeZnacznikami(
                  "Pod tym samym numerem zgłosisz też sprzątanie [po pożarze](/sprzatanie-po-pozarze) i [po zgonie](/sprzatanie-po-zgonie).",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
