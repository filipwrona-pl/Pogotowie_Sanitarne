import Image from "next/image";
import tarcza from "@/zdjecia/logo-tarcza.png";
import { LiteryLogo } from "./LiteryLogo";

// „Sanitarne” zawsze ciemniejsze od „Pogotowie”, jak w logo firmy.
// Na czarnym zielony #00872F, bo ciemnozielony z logo (#004D20) ma tam kontrast tylko 1,9:1.
export function Logo({ jasne = false }: { jasne?: boolean }) {
  return (
    <span className="group/logo inline-flex items-center gap-3">
      <Image
        src={tarcza}
        alt=""
        width={54}
        height={60}
        className="h-12 w-auto sm:h-[60px] transition-transform duration-500 ease-[var(--ease-miekki)] group-hover/logo:-rotate-3 group-hover/logo:scale-105"
        preload
      />
      {/* Litery z logo firmy, dwa człony równej szerokości.
          Napis ma ok. 3/4 wysokości tarczy, żeby to ona prowadziła. */}
      <span className="flex w-[78px] flex-col gap-[3px] sm:w-24 sm:gap-1">
        <LiteryLogo
          slowo="pogotowie"
          className={`w-full ${jasne ? "text-zielony-na-czarnym" : "text-zielony"}`}
        />
        <LiteryLogo
          slowo="sanitarne"
          className={`w-full ${jasne ? "text-zielony" : "text-zielony-ciemny"}`}
        />
      </span>
    </span>
  );
}
