import type { ReactNode } from "react";
import { bezSierot } from "@/lib/tekst";
import { Klucze, Podpis, Ramka, Szkatulka, Teczka } from "./Rzeczy";
import s from "./style.module.css";

const LISTA: { nazwa: string; tekst: string; rysunek: ReactNode }[] = [
  {
    nazwa: "Kto decyduje",
    tekst: "Jedna osoba mówi nam, co zostaje, a co wynosimy. Po śmierci właściciela najpierw ustalcie to między spadkobiercami.",
    rysunek: <Podpis w={150} h={170} />,
  },
  {
    nazwa: "Dokumenty",
    tekst: "Akty notarialne, umowy, polisy, dowody osobiste i wyniki badań. Często leżą między gazetami i w reklamówkach.",
    rysunek: <Teczka w={190} h={140} />,
  },
  {
    nazwa: "Pieniądze i biżuteria",
    tekst: "Powiedz, gdzie mogą być schowane: w książkach, kieszeniach, puszkach albo pościeli. Zajrzymy tam, zanim coś wyniesiemy.",
    rysunek: <Szkatulka w={190} h={124} />,
  },
  {
    nazwa: "Zdjęcia i listy",
    tekst: "Nie wiemy, kto jest na zdjęciu i co znaczy dla rodziny. Dlatego albumy i listy odkładamy, a wybierasz Ty.",
    rysunek: <Ramka w={128} h={164} />,
  },
  {
    nazwa: "Klucze i piwnica",
    tekst: "Sprawdź, czy do mieszkania należy piwnica, strych albo garaż. Tam też mogą być rzeczy do wyniesienia.",
    rysunek: <Klucze w={150} h={180} />,
  },
];

export function Ustalenia() {
  return (
    <fieldset className={s.ustalenia}>
      <legend className="sr-only">Wybierz temat</legend>
      <div className={s.tematy}>
        {LISTA.map((u, i) => (
          <label key={u.nazwa} className={s.temat}>
            <input type="radio" name="ustalenie" value={i} defaultChecked={i === 0} aria-describedby={`ustalenie-${i}`} />
            <span>{bezSierot(u.nazwa)}</span>
          </label>
        ))}
      </div>
      <div className={s.karta}>
        {LISTA.map((u, i) => (
          <div key={u.nazwa} data-ustalenie={i} className={s.szczegol}>
            <svg viewBox="-20 -195 240 215" className={`${s.rysunek} ${s.zostaje}`} aria-hidden="true">
              {u.rysunek}
            </svg>
            <p id={`ustalenie-${i}`}>{bezSierot(u.tekst)}</p>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
