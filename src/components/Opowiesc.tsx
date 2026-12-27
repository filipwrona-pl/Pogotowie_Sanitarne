import { Fragment } from "react";
import { Ciemnienie } from "@/components/klient/Ciemnienie";

// Akapit opowieści: tekst ciemnieje litera po literze, w miarę czytania.
// Litery nie są pocięte na osobne elementy, więc czytniki ekranu i wyszukiwarki widzą zwykły tekst.
// Tekst jest w HTML od razu w pełnym kolorze, więc bez skryptu i przy ograniczonym ruchu po prostu go widać.
// Część w **gwiazdkach** jest pogrubiona.
// Jednoliterowe „i”, „z”, „w” trzymają się następnego słowa, żeby nie wisiały na końcu linijki.
const bezWiszacych = (t: string) => t.replace(/(^| )([aiouwz]) /gi, "$1$2\u00a0");

export function Opowiesc({
  tekst,
  odTabletu = false,
  className = "",
}: {
  tekst: string;
  odTabletu?: boolean; // na telefonie zwykły tekst, bez ciemnienia
  className?: string;
}) {
  return (
    <Ciemnienie
      odTabletu={odTabletu}
      data-bez-pojaw
      className={`text-[22px] leading-[1.35] text-pretty sm:text-[28px] xl:text-[36px] xl:leading-[1.3] ${className}`}
    >
      {bezWiszacych(tekst).split("**").map((czesc, i) => {
        const tresc = czesc
          .split(/( )/)
          .map((s, j) =>
            s.trim() ? (
              <span key={j} data-slowo>
                {s}
              </span>
            ) : (
              <Fragment key={j}>{s}</Fragment>
            ),
          );
        return i % 2 ? (
          <strong key={i} className="font-semibold">
            {tresc}
          </strong>
        ) : (
          <Fragment key={i}>{tresc}</Fragment>
        );
      })}
    </Ciemnienie>
  );
}
