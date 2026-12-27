import { Fragment, type CSSProperties } from "react";
import { PolaTestu } from "@/components/klient/PolaTestu";
import { firma } from "@/lib/dane";
import { naStart } from "@/lib/wybor";

const POLA = [
  ["Woda stała kilka godzin albo dłużej", "mokro"],
  ["Weszła pod panele lub deski", "mokro"],
  ["Na ścianie widać linię wilgoci", "mokro"],
  ["Mokra jest piwnica albo miejsce bez okna", "mokro"],
  ["Po kilku dniach nadal czuć stęchliznę", "mokro"],
  ["Woda z kanalizacji lub powodzi", "kanalizacja"],
  ["Nic z tej listy", "nic"],
];

const WYNIKI = [
  { id: "start", tytul: "Zaznacz, co się zgadza", opis: "Tu zobaczysz, czy wystarczy otworzyć okna." },
  { id: "nic", tytul: "Zwykle wystarczy wietrzenie", opis: "Pod warunkiem, że woda była czysta i zebrano ją od razu." },
  {
    id: "mokro",
    tytul: "Samo wietrzenie może nie wystarczyć",
    opis: "Woda mogła wejść w podłogę albo w ścianę. Sprawdź pod listwą lub panelem.",
    pomoc: true,
  },
  {
    id: "kanalizacja",
    tytul: "Potrzebna dezynfekcja",
    opis: "Taka woda niesie bakterie. Załóż kalosze, gumowe rękawice i maseczkę, nie wpuszczaj dzieci.",
    pomoc: true,
  },
];

const wybor = naStart("start");

// Z każdym zaznaczonym objawem podnosi się poziom wody w karcie: od 10% do pełnej wysokości przy sześciu.
export function TestWody() {
  return (
    <PolaTestu className="woda wyspa-zielen" style={{ "--objawy": 0 } as CSSProperties}>
      <div aria-hidden="true" className="woda-poziom" />
      <fieldset className="relative">
        <legend className="font-display text-[22px] leading-tight font-extrabold tracking-tight sm:text-[28px]">
          Co widzisz u&nbsp;siebie?
        </legend>
        <div className="mt-3 sm:mt-4 lg:grid lg:grid-cols-2 lg:gap-x-10">
          {POLA.map(([objaw, wynik]) => (
            <label key={objaw} className="art-pole">
              <input type="checkbox" value={wynik} autoComplete="off" />
              {objaw}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="woda-wynik">
        {WYNIKI.map((w) => (
          <Fragment key={w.id}>
            <p
              {...wybor.dla(w.id)}
              className="tylko-wybrane font-display text-[28px] leading-tight font-extrabold tracking-tight sm:text-[36px]"
            >
              {w.tytul}
            </p>
            <p {...wybor.dla(w.id)} className="tylko-wybrane mt-2">
              {w.opis}
              {w.pomoc && (
                <>
                  {" "}
                  Możemy usunąć wodę, posprzątać i&nbsp;wywieźć zniszczone rzeczy. Zadzwoń:{" "}
                  <a href={firma.telefonHref} className="liczby inline-block py-2.5 font-semibold whitespace-nowrap underline underline-offset-4">
                    {firma.telefon}
                  </a>
                </>
              )}
            </p>
          </Fragment>
        ))}
      </div>
    </PolaTestu>
  );
}
