"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { zapiszWSchowku } from "../Kopiuj";

export function KopiujPytania({ pytania }: { pytania: string[] }) {
  const [stan, setStan] = useState<"gotowy" | "skopiowano" | "blad">("gotowy");
  const zegar = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(zegar.current), []);

  async function kopiuj() {
    setStan((await zapiszWSchowku(pytania.join("\n"))) ? "skopiowano" : "blad");
    window.clearTimeout(zegar.current);
    zegar.current = window.setTimeout(() => setStan("gotowy"), 1800);
  }

  const Ikona = stan === "skopiowano" ? Check : Copy;
  return (
    <button
      type="button"
      onClick={kopiuj}
      className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-lg border border-white/30 px-5 font-semibold transition-colors duration-300 hover:bg-white/10"
    >
      <Ikona aria-hidden="true" className="size-5" />
      <span aria-live="polite">
        {stan === "gotowy" ? "Skopiuj pytania" : stan === "skopiowano" ? "Skopiowano" : "Nie udało się skopiować"}
      </span>
    </button>
  );
}
