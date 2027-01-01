import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { bezSierot } from "@/lib/tekst";

const miejsca = [
  ["Mieszkania", "Meble, sprzęty, dywany i zawartość szafek. Możesz zostawić sobie wybrane rzeczy, a resztę wyniesiemy."],
  ["Piwnice", "Uprzedź nas o wąskich schodach i niskim suficie. Duży regał trzeba czasem rozkręcić, zanim wyjdzie na górę."],
  ["Strychy", "Zapytamy, czy wchodzi się tam po schodach, czy po drabinie. Od tego zależy, co da się znieść w całości."],
  ["Garaże", "Rowery, regały i stoły warsztatowe. Farby, opony i akumulatory też zabierzemy, tylko powiedz o nich wcześniej."],
  ["Komórki lokatorskie", "Podaj numer komórki i sprawdź, czy klucz pasuje. W długim korytarzu łatwo pomylić drzwi."],
  ["Pomieszczenia gospodarcze", "Szopa, stara pralnia albo schowek pod schodami. Powiedz, jak daleko stamtąd do drogi."],
  ["Pustostany", "Zapytamy, kto ma klucze i czy w środku jest światło. Upewnij się wcześniej, że nikt tam nie nocuje."],
  ["Budynki przed remontem", "Wynosimy wyposażenie, zanim wejdzie ekipa: szafki, łóżka, stare sprzęty. Gruz też zabieramy."],
];

export function Miejsca() {
  return (
    <>
      <h2 id="miejsca-h2" className="naglowek-sekcji">
        Jakie miejsca opróżniamy
      </h2>
      <JednoOtwarte start="0" className="zwijane mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
        {miejsca.map(([nazwa, tekst], i) => (
          <div key={nazwa} className="border-t border-linia-czarna pt-4">
            <Zwijany nr={i} tytul={bezSierot(nazwa)} className="text-[22px] leading-tight tracking-tight">
              <p className="mt-2 text-na-czarnym">{bezSierot(tekst)}</p>
            </Zwijany>
          </div>
        ))}
      </JednoOtwarte>
    </>
  );
}
