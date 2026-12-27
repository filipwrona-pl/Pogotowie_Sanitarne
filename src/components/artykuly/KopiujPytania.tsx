import { Check, Copy } from "lucide-react";
import { Kopiowanie } from "@/components/klient/Kopiowanie";
import { naStart } from "@/lib/wybor";

const wybor = naStart("gotowy");

const napisy = [
  ["gotowy", "Skopiuj pytania"],
  ["skopiowano", "Skopiowano"],
  ["blad", "Nie udało się skopiować"],
];

export function KopiujPytania({ pytania }: { pytania: string[] }) {
  return (
    <Kopiowanie tekst={pytania.join("\n")}>
      <button
        type="button"
        className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-lg border border-white/30 px-5 font-semibold transition-colors duration-300 hover:bg-white/10"
      >
        <Copy aria-hidden="true" {...wybor.dla("gotowy blad")} className="tylko-wybrane size-5" />
        <Check aria-hidden="true" {...wybor.dla("skopiowano")} className="tylko-wybrane size-5" />
        <span aria-live="polite">
          {napisy.map(([s, n]) => (
            <span key={s} {...wybor.dla(s)} className="tylko-wybrane">
              {n}
            </span>
          ))}
        </span>
      </button>
    </Kopiowanie>
  );
}
