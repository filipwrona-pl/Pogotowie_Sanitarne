import { Wybor } from "@/components/klient/Wybor";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";
import { Pokoj } from "./Pokoj";
import { SamDzien } from "./SamDzien";
import s from "./style.module.css";

const stany = [
  {
    krotko: "Przed",
    tytul: "Przygotowanie",
    tekst:
      "Pokoje są już posprzątane, a rzeczy, które trzymały zapach, wyniesione. Schowaj lub zabierz jedzenie. Powiedz nam o obrazach i przedmiotach z gumy, bo ozon może je uszkodzić.",
  },
  {
    krotko: "Wyjście",
    tytul: "Wszyscy wychodzą",
    tekst:
      "Mieszkanie opuszczają ludzie i zwierzęta, a rośliny stawiasz poza nim. Weź leki, dokumenty i to, czego będziesz potrzebować, bo w trakcie nie można wrócić.",
  },
  {
    krotko: "Zabieg",
    tytul: "W środku nie ma nikogo",
    tekst:
      "Okna i drzwi są zamknięte, działa tylko ozonator. Nie wchodź wtedy nawet na chwilę. Ile to potrwa, ustalamy dla konkretnego mieszkania.",
  },
  {
    krotko: "Powrót",
    tytul: "Wietrzenie i powrót",
    tekst:
      "Otwieramy okna i wietrzymy wszystkie pokoje. Powiemy Ci, kiedy możesz wrócić. Dopiero wtedy wnosisz rośliny i wpuszczasz zwierzęta.",
  },
];

const START = "0";
const wybor = naStart(START);

export function DzienZabiegu() {
  return (
    <Wybor start={START} data-bez-pojaw>
      <SamDzien
        ile={stany.length}
        className={s.dzien}
        os={
          <div role="group" aria-label="Pora dnia zabiegu" className={s.os}>
            {stany.map((x, i) => (
              <button key={x.krotko} type="button" {...wybor.opcja(`${i}`)} aria-controls={`stan-${i}`} className={s.pora}>
                {x.krotko}
              </button>
            ))}
            <span aria-hidden="true" className={s.suwak} />
          </div>
        }
        rysunek={
          <div data-scena="" className={s.rama}>
            <Pokoj />
          </div>
        }
        opisy={
          <div className={s.stos}>
            {stany.map((x, i) => (
              <div
                key={x.krotko}
                id={`stan-${i}`}
                {...wybor.dla(`${i}`)}
                className={`${s.panel} grid content-start gap-2 sm:gap-4`}
              >
                <h3 className="text-[28px] leading-tight">{bezSierot(x.tytul)}</h3>
                <p className="max-w-[560px] text-lg text-tekst-2">{bezSierot(x.tekst)}</p>
              </div>
            ))}
          </div>
        }
      />
    </Wybor>
  );
}
