import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { Most } from "./Most";
import s from "./style.module.css";
import { lewyBrzeg, prawyBrzeg, type Brzeg } from "./tresc";
import { Wejscie } from "./Wejscie";

function Strona({ brzeg, kadr, className }: { brzeg: Brzeg; kadr: "lewa" | "prawa"; className: string }) {
  return (
    <div className={className}>
      <Wejscie className="-mx-5 sm:hidden">
        <Most kadr={kadr} />
      </Wejscie>
      <h3 className="mt-2 text-[36px] leading-none sm:mt-0 xl:text-[44px]">{brzeg.nazwa}</h3>
      <ul className="mt-6 lg:mt-8">
        {brzeg.grupy.map((g) => (
          <li key={g.osiedla} className="border-t border-linia-czarna py-5 lg:py-6">
            <h4 className="font-display text-[22px] leading-[1.2] font-extrabold tracking-tight text-balance">{g.osiedla}</h4>
            <p className={`mt-2 text-na-czarnym ${s.linki}`}>{zeZnacznikami(g.tekst.replace(/(\[po) /gi, "$1\u00a0"))}</p>
          </li>
        ))}
      </ul>
      <p className="border-t border-linia-czarna pt-5 lg:pt-6">
        <span className="text-na-czarnym">Za miastem po tej stronie</span>
        <span className="mt-1 block font-display text-[22px] leading-[1.25] font-extrabold tracking-tight text-balance text-zielony-na-czarnym lg:text-[28px]">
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

// Most łączy dwa brzegi Odry, a pod nim po dwóch stronach rzeki stoją osiedla.
export function Brzegi() {
  return (
    <section aria-labelledby="brzegi-h2" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className={`${s.wyspa} overflow-hidden rounded-2xl bg-czern pt-14 pb-14 text-tlo sm:pt-20 sm:pb-20 lg:pb-24`}>
        <div className="wrap sm:text-center">
          <h2 id="brzegi-h2" className="naglowek-sekcji mx-auto max-w-[620px]">
            Przyjeżdżamy na&nbsp;oba brzegi&nbsp;Odry
          </h2>
          <p className="mx-auto mt-4 max-w-[430px] text-lg text-na-czarnym">
            Wrocław ma 48 osiedli. Dojedziemy do każdego, także do tych, których tu nie wypisaliśmy.
          </p>
        </div>
        <Wejscie className={`max-sm:hidden ${s.przeslo}`}>
          <Most />
        </Wejscie>
        <div className={`wrap grid gap-14 max-sm:mt-6 sm:gap-10 ${s.brzegi}`}>
          <Strona brzeg={lewyBrzeg} kadr="lewa" className={s.lewy} />
          <Strona brzeg={prawyBrzeg} kadr="prawa" className={s.prawy} />
        </div>
      </div>
    </section>
  );
}
