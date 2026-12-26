import Image from "next/image";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import { KontaktHero, Okruszki, PytaniaPodstrony } from "../Czesci";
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
        <div className="rounded-2xl bg-mieta-tlo overflow-hidden">
          <div className="wrap grid gap-10 lg:min-h-[min(760px,calc(100svh-132px))] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
            <div className="pt-4 sm:pt-10 lg:py-14">
              <Okruszki slug="sprzatanie-z-ubezpieczenia" nazwa={p.nazwa} />
              <h1
                id="h1"
                className="mt-1 text-[36px] leading-[1.06] sm:mt-4 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]"
              >
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[520px] text-lg text-tekst-2 sm:mt-6 xl:text-[22px] xl:leading-normal">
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
        <div className={`${s.ciemna} rounded-2xl bg-zielony-ciemny py-14 text-white sm:py-20`}>
          <div className="wrap">
            <h2 id="tory-h2" className="naglowek-sekcji max-w-[900px]">
              {bezSierot("Kto na kogo czeka po szkodzie")}
            </h2>
            <p className="mt-5 max-w-[640px] text-lg text-mieta-tekst">
              {bezSierot(
                "Wybierz, co się stało. Czas biegnie od szkody do posprzątanego mieszkania, a jego tempo zależy głównie od ubezpieczyciela.",
              )}
            </p>
            <TrzyTory />
          </div>
        </div>
      </section>

      <section aria-labelledby="slowa-h2" className="py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 id="slowa-h2" className="naglowek-sekcji">
            {bezSierot("Trzy pojęcia z Twojej polisy")}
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

      <section aria-labelledby="karty-h2" className="px-3 sm:px-4">
        <div className={`${s.ciemna} overflow-hidden rounded-2xl bg-czern py-14 text-white sm:py-20`}>
          <div className="wrap">
            <h2 id="karty-h2" className="naglowek-sekcji max-w-[760px]">
              {bezSierot("O co zapytać ubezpieczyciela, zanim ruszy sprzątanie")}
            </h2>
            <div className="mt-8 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
              <Image
                src={pokoj}
                alt="Zalany pokój z pianinem i komodą, cała podłoga pod brudną wodą"
                placeholder="blur"
                sizes="(min-width: 1240px) 470px, (min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_70%] lg:aspect-[4/5]"
              />
              <div className="flex flex-col justify-between gap-8">
                <ul className="grid gap-x-10 sm:grid-cols-2">
                  {PYTANIA.map(([pytanie, po]) => (
                    <li key={pytanie} className="border-t border-white/20 py-6 lg:py-8">
                      <h3 className="text-[22px] leading-tight lg:text-[28px]">{bezSierot(pytanie)}</h3>
                      <p className="mt-3 text-lg text-na-czarnym">{bezSierot(po)}</p>
                    </li>
                  ))}
                </ul>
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

      <OpinieGrupy {...opinie} />

      <section aria-labelledby="telefon-h2" className="py-14 sm:py-20 lg:py-28">
        <div className={`${s.rozmowa} mx-auto max-w-[840px] px-5 md:px-8`}>
          <h2 id="telefon-h2" className="naglowek-sekcji">
            {bezSierot("Co powiedzieć nam przez telefon")}
          </h2>
          <p className="mt-6 text-[22px] leading-[1.4] sm:mt-8 sm:text-[28px]">
            {bezSierot(
              "Powiedz, co się stało i kiedy, ile pokoi trzeba posprzątać i czy ubezpieczyciel już się na to zgodził.",
            )}
          </p>
          <p className="mt-6 text-lg text-tekst-2">
            {bezSierot(
              "Cena zależy od powierzchni, zabrudzenia i ilości rzeczy do wywiezienia. Po zalaniu pytamy jeszcze, skąd wzięła się woda, a po pożarze, czy dym wszedł do szafek i na klatkę.",
            )}
          </p>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} />
    </>
  );
}
