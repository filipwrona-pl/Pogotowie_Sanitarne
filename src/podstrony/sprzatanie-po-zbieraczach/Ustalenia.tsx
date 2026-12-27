import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { bezSierot } from "@/lib/tekst";

const LISTA = [
  ["Kto decyduje", "Jedna osoba mówi nam, co zostaje, a co wynosimy. Po śmierci właściciela najpierw ustalcie to między spadkobiercami."],
  ["Dokumenty", "Akty notarialne, umowy, polisy, dowody osobiste i wyniki badań. Często leżą między gazetami i w reklamówkach."],
  ["Pieniądze i biżuteria", "Powiedz, gdzie mogą być schowane: w książkach, kieszeniach, puszkach albo pościeli. Zajrzymy tam, zanim coś wyniesiemy."],
  ["Zdjęcia i listy", "Nie wiemy, kto jest na zdjęciu i co znaczy dla rodziny. Dlatego albumy i listy odkładamy, a wybierasz Ty."],
  ["Klucze i piwnica", "Sprawdź, czy do mieszkania należy piwnica, strych albo garaż. Tam też mogą być rzeczy do wyniesienia."],
];

export function Ustalenia() {
  return (
    <JednoOtwarte start="0" className="zwijane">
      {LISTA.map(([nazwa, tekst], i) => (
        <div key={nazwa} className="border-t border-linia-2 py-5 first:border-t-0 first:pt-0">
          <Zwijany nr={i} tytul={bezSierot(nazwa)} className="text-[22px] leading-tight">
            <p className="mt-2 text-tekst-2 sm:text-lg">{bezSierot(tekst)}</p>
          </Zwijany>
        </div>
      ))}
    </JednoOtwarte>
  );
}
