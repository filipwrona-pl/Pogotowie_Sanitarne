import { Wybor } from "@/components/klient/Wybor";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";
import s from "./style.module.css";

const ZOSTAJE: { nazwa: string; czysta: string; scieki: string; stracone?: true }[] = [
  { nazwa: "Płytki i terakota", czysta: "Wystarczy umyć.", scieki: "Umyć i zdezynfekować." },
  { nazwa: "Szkło, metal, plastik", czysta: "Umyć i wytrzeć do sucha.", scieki: "Umyć i zdezynfekować." },
  { nazwa: "Lite drewno", czysta: "Suszyć powoli, z dala od grzejnika.", scieki: "Oceniamy na miejscu." },
  { nazwa: "Ubrania i pościel", czysta: "Uprać od razu.", scieki: "Zwykle do wyrzucenia.", stracone: true },
  { nazwa: "Dywan", czysta: "Tylko gdy szybko wyschnie.", scieki: "Do wyrzucenia.", stracone: true },
];

const WYRZUCIC = [
  ["Meble z płyty wiórowej", "Puchną i tracą sztywność."],
  ["Nasiąknięty materac", "W środku długo zostaje mokry."],
  ["Kartony i papier", "Szybko łapią pleśń."],
  ["Płyty gipsowe i wełna", "Chłoną wodę i długo schną."],
  ["Jedzenie, które zamokło", "Nawet jeśli wygląda dobrze."],
];

const wybor = naStart("czysta");

export function Rzeczy() {
  return (
    <Wybor start="czysta" data-bez-pojaw className="mt-8 lg:mt-12">
      <div role="group" aria-label="Rodzaj wody" className={s.przelacznik}>
        <button type="button" {...wybor.opcja("czysta")}>
          Czysta woda
        </button>
        <button type="button" {...wybor.opcja("scieki")}>
          Ścieki
        </button>
      </div>
      <div className="mt-8 grid gap-8 sm:gap-12 lg:mt-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h3 className="text-[18px] tracking-normal text-zielony-ciemny">Zwykle da się uratować</h3>
          <ul className="mt-3 border-t border-linia-2">
            {ZOSTAJE.map((r) => (
              <li key={r.nazwa} {...(r.stracone && wybor.dla("scieki"))} className={s.rzecz}>
                <span className={s.rzeczNazwa}>
                  <span>{bezSierot(r.nazwa)}</span>
                </span>
                {(["czysta", "scieki"] as const).map((woda) => (
                  <span key={woda} {...wybor.dla(woda)} className="tylko-wybrane text-tekst-2">
                    {bezSierot(r[woda])}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:self-end">
          <h3 className="text-[18px] tracking-normal text-zielony-ciemny">Zwykle do wyrzucenia</h3>
          <ul className="mt-3 grid gap-x-6 gap-y-4 border-t border-linia-2 pt-4 max-lg:grid-cols-2">
            {WYRZUCIC.map(([nazwa, czemu]) => (
              <li key={nazwa}>
                <span className="block font-semibold">{bezSierot(nazwa)}</span>
                <span className="text-tekst-2">{bezSierot(czemu)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Wybor>
  );
}
