import { DwieCzesci } from "@/components/DwieCzesci";
import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, OpinieGrupy, WiecejOUsludze } from "../CzesciGrup";
import { sprzatanieZUbezpieczenia as p } from "./dane";
import { miasta, opinie, opiniaNaStart, wiecej } from "./tresc";
import s from "./style.module.css";
import { Teczka } from "./Teczka";
import { TrzyTory } from "./TrzyTory";
import pokoj from "./zalany-pokoj.jpg";

const slowniczek = [
  {
    haslo: "Szkoda",
    opis: "Wszystko, co zniszczyły woda, ogień albo dym i co trafiło do zgłoszenia. Dostaje swój numer. Podawaj go w każdej rozmowie z ubezpieczycielem.",
  },
  {
    haslo: "Udział własny",
    opis: "Część kosztów, którą płacisz z własnej kieszeni, choć ubezpieczyciel uznał szkodę. To stała kwota albo procent. Nie każda umowa go ma.",
  },
  {
    haslo: "OC w życiu prywatnym",
    opis: "Ubezpieczenie od szkód, które niechcący zrobisz innym. Gdy woda z Twojej pralki zaleje sąsiada, za jego sufit może zapłacić ta polisa.",
  },
];

const PYTANIA = [
  ["Od kiedy wolno sprzątać?", "Zapisz datę rozmowy i nazwisko osoby, która to powiedziała."],
  ["Ile polisa przeznacza na sprzątanie?", "Limit bywa osobny i dużo niższy niż cała suma ubezpieczenia."],
  ["Kto wybiera firmę: ja czy wy?", "Część umów płaci tylko za firmę przysłaną przez ubezpieczyciela."],
  ["Co zachować do oględzin?", "Może to być pęknięty wężyk, kawałek podłogi albo zepsuty sprzęt."],
];

export function SprzatanieZUbezpieczenia() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="overflow-hidden">
          <div className="wrap hero-kolej grid gap-10 lg:min-h-[min(760px,calc(100svh-132px))] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
            <div className="hero-rozpusc pt-4 sm:pt-10 lg:py-14">
              <Okruszki slug="sprzatanie-z-ubezpieczenia" nazwa={p.nazwa} />
              <h1
                id="h1"
                className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[520px] sm:text-lg text-tekst-2 sm:mt-6 xl:text-[22px] xl:leading-normal">
                {bezSierot(
                  "Sprzątanie z ubezpieczenia zacznij od zdjęć i pytania do ubezpieczyciela, czy już wolno sprzątać. Potem zadzwoń do\u00a0nas.",
                )}
              </p>
              <KontaktHero className="mt-5 sm:mt-8" />
              <OpiniaHero o={opiniaNaStart} className="mt-5 border-t border-linia-2 pt-5 sm:mt-6 sm:pt-6" />
            </div>
            <Teczka />
          </div>
        </div>
      </section>

      <section aria-labelledby="tory-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className={`${s.ciemna} rounded-2xl bg-zielony-ciemny py-11 text-white sm:py-20`}>
          <div className="wrap">
            <h2 id="tory-h2" className="naglowek-sekcji max-w-[900px]">
              {bezSierot("Jak przebiega sprzątanie z ubezpieczenia?")}
            </h2>
            <p className="mt-5 max-w-[640px] text-lg text-na-zielonym">
              {bezSierot(
                "Najpierw zgłaszasz szkodę, a sprzątanie zaczyna się po zgodzie ubezpieczyciela. Wybierz, co się stało, i zobacz kolejne kroki.",
              )}
            </p>
            <TrzyTory />
          </div>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="karty-h2" className="px-3 sm:px-4">
        <div className={`${s.ciemna} overflow-clip rounded-2xl bg-czern py-11 text-white sm:py-20`}>
          <div className="wrap">
            <h2 id="karty-h2" className="naglowek-sekcji max-w-[760px]">
              <DwieCzesci tekst="O co zapytać ubezpieczyciela,|zanim ruszy sprzątanie" />
            </h2>
            <div className="mt-8 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
              <Image
                src={pokoj}
                alt="Zalany pokój z pianinem i komodą, cała podłoga pod brudną wodą"
                placeholder="blur"
                sizes="(min-width: 1280px) 672px, (min-width: 1024px) 53vw, 91vw"
                className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_70%] lg:aspect-[4/5]"
              />
              <div className="flex flex-col justify-between gap-8">
                <JednoOtwarte start="0" tag="ul" className="zwijane grid gap-x-10 sm:grid-cols-2">
                  {PYTANIA.map(([pytanie, po], i) => (
                    <li key={pytanie} className="border-t border-white/20 py-6 lg:py-8">
                      <Zwijany nr={i} tytul={bezSierot(pytanie)} className="text-[22px] leading-tight lg:text-[28px]">
                        <p className="mt-3 text-na-czarnym sm:text-lg">{bezSierot(po)}</p>
                      </Zwijany>
                    </li>
                  ))}
                </JednoOtwarte>
                <p className={`${s.odnosnik} max-w-[640px] text-lg text-na-czarnym`}>
                  {zeZnacznikami(
                    "Listę do odhaczania, tabelę i terminy wypłaty znajdziesz w poradniku [co zrobić przed sprzątaniem](/blog/ubezpieczenie-mieszkania-co-zrobic-przed-sprzataniem).",
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="slowa-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="slowa-h2" className="naglowek-sekcji">
            {bezSierot("Szkoda, udział własny i OC: co znaczą w polisie")}
          </h2>
          <dl className={s.slowniczek}>
            {slowniczek.map((x) => (
              <div key={x.haslo}>
                <dt>{bezSierot(x.haslo)}</dt>
                <dd>{bezSierot(x.opis)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <OpinieGrupy {...opinie} />

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
