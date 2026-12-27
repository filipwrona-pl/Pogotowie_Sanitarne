import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Wejscie } from "@/components/klient/Wejscie";
import { Wybor } from "@/components/klient/Wybor";
import { bezSierot } from "@/lib/tekst";
import { naStart } from "@/lib/wybor";
import { sprawy, TORY, type Sprawa } from "./sprawy";
import s from "./style.module.css";

const zmienne = (v: Record<string, number>) => v as CSSProperties;

function Rozklad({ sprawa }: { sprawa: Sprawa }) {
  const { kroki, postoje, start } = sprawa;
  const koniec = kroki[kroki.length - 1].od;
  const przedStartem = kroki.filter((k) => k.od < start);
  const poStarcie = kroki.filter((k) => k.od >= start);
  const wiersz = (k: Sprawa["kroki"][number]) => (
    <li
      key={`${k.tor}-${k.od}`}
      className={s.krok}
      data-tor={k.tor}
      data-waski={k.tor === 1 && k.od + (k.ile ?? 1) > koniec ? "" : undefined}
      style={zmienne({ "--od": k.od, "--ile": k.ile ?? 1, "--tor": k.tor })}
    >
      <span className={s.pasek} aria-hidden="true" />
      <div className={s.opis}>
        <strong className={s.kto}>{TORY[k.tor]}</strong>
        <span className={s.tekst}>{bezSierot(k.tekst)}</span>
        {k.czeka && <span className={s.czeka}>{bezSierot(k.czeka)}</span>}
      </div>
    </li>
  );

  return (
    <div className={s.rozklad}>
      {TORY.map((nazwa, i) => (
        <div key={nazwa} className={s.tor} style={zmienne({ "--tor": i })} aria-hidden="true">
          {nazwa}
        </div>
      ))}
      {/* Przesiadki: od kogo do kogo przechodzi sprawa */}
      <span className={s.przesiadka} style={zmienne({ "--od": 3, "--z": 0, "--do": 2 })} aria-hidden="true" />
      <span className={s.przesiadka} style={zmienne({ "--od": koniec, "--z": 0, "--do": 2 })} aria-hidden="true" />
      <ol className={s.kroki}>
        {przedStartem.map(wiersz)}
        <li className={s.start} style={zmienne({ "--od": start })}>
          <span>Tu można zacząć sprzątać</span>
        </li>
        {poStarcie.map(wiersz)}
      </ol>
      {postoje.map((p) => (
        <div
          key={p.od}
          className={s.postoj}
          style={zmienne({ "--od": p.od, "--ile": p.ile, "--tor": p.tor })}
          aria-hidden="true"
        >
          {bezSierot(p.tekst)}
        </div>
      ))}
    </div>
  );
}

const wybor = naStart(sprawy[0].id);

// Tory rysują się od lewej, gdy rozkład wchodzi na ekran, i przy każdej zmianie sprawy.
export function TrzyTory() {
  return (
    <Wybor start={sprawy[0].id}>
      <noscript>
        <style>{`[data-sprawa]{display:block!important}`}</style>
      </noscript>
      <div role="group" aria-label="Rodzaj szkody" className={s.wybor}>
        {sprawy.map((x) => (
          <button key={x.id} type="button" {...wybor.opcja(x.id)}>
            {x.nazwa}
          </button>
        ))}
      </div>
      <Wejscie dol={30} data-graj data-bez-pojaw className={s.scena}>
        {sprawy.map((x) => (
          <div key={x.id} data-sprawa {...wybor.dla(x.id)} className="tylko-wybrane">
            <Rozklad sprawa={x} />
            <div className={s.polisa}>
              <h3 className="text-[22px] leading-tight xl:text-[28px]">{bezSierot(x.polisa.pytanie)}</h3>
              <div>
                <p className="text-lg text-na-zielonym">{bezSierot(x.polisa.tekst)}</p>
                <a href={x.link.href} className="group mt-2 inline-flex min-h-11 items-center gap-2 font-semibold">
                  <span className="podkreslenie">{bezSierot(x.link.nazwa)}</span>
                  <ArrowRight aria-hidden="true" className="strzalka size-5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </Wejscie>
    </Wybor>
  );
}
