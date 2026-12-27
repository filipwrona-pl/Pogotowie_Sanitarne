import { JednoOtwarte } from "@/components/klient/JednoOtwarte";
import { Zwijany } from "@/components/Zwijane";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import s from "./style.module.css";
import { lewyBrzeg, prawyBrzeg, type Brzeg } from "./tresc";

function Strona({ brzeg }: { brzeg: Brzeg }) {
  return (
    <div>
      <h3 className="text-[28px] leading-none lg:text-[36px]">{brzeg.nazwa}</h3>
      <JednoOtwarte start="0" tag="ul" className="zwijane mt-6 lg:mt-8">
        {brzeg.grupy.map((g, i) => (
          <li key={g.osiedla} className="border-t border-linia-czarna py-5 lg:py-6">
            <Zwijany nr={i} poziom="h4" tytul={g.osiedla} className="font-display text-[22px] leading-[1.2] font-extrabold tracking-tight text-balance">
              <p className={`mt-2 text-na-czarnym ${s.linki}`}>{zeZnacznikami(g.tekst.replace(/(\[po) /gi, "$1\u00a0"))}</p>
            </Zwijany>
          </li>
        ))}
      </JednoOtwarte>
      <p className="border-t border-linia-czarna pt-5 lg:pt-6">
        <span className="text-na-czarnym">Za miastem po tej stronie</span>
        <span className="mt-1 block font-display text-[22px] leading-[1.25] font-extrabold tracking-tight text-balance text-tlo lg:text-[28px]">
          {brzeg.dalej.map((m, i, a) => (
            <span key={m}>
              <span className="whitespace-nowrap">
                {m}
                {i < a.length - 1 ? "," : ""}
              </span>{" "}
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}

// Osiedla po dwóch stronach Odry.
export function Brzegi() {
  return (
    <section aria-labelledby="brzegi-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="rounded-2xl bg-czern py-11 text-tlo sm:py-20 lg:py-24">
        <div className="wrap grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="brzegi-h2" className="naglowek-sekcji">
            Przyjeżdżamy na&nbsp;oba brzegi&nbsp;Odry
          </h2>
          <p className="max-w-[500px] text-lg text-na-czarnym">
            Wrocław ma 48 osiedli. Dojedziemy do każdego, także do tych, których tu nie wypisaliśmy.
          </p>
        </div>
        <div className="wrap mt-8 grid gap-10 sm:mt-10 sm:grid-cols-2 sm:gap-10 lg:mt-16 lg:gap-16">
          <Strona brzeg={lewyBrzeg} />
          <Strona brzeg={prawyBrzeg} />
        </div>
      </div>
    </section>
  );
}
