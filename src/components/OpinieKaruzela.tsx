import { ArrowUpRight, Pause, Play, Star } from "lucide-react";
import { firma, opiniaGlowna, opinie } from "@/lib/dane";
import { Karuzela } from "@/components/klient/Karuzela";
import { NapisPrzesuwany } from "@/components/klient/NapisPrzesuwany";

// Sekcja opinii: u góry duży napis przesuwa się w poziomie
// razem z przewijaniem strony, pod nim karty opinii i link do Fixly.
// Opinia z pierwszego ekranu, ocena i liczba opinii nie są tu powtarzane.
export function OpinieKaruzela() {
  return (
    <div data-karuzela>
      {/* Na telefonie zwykły nagłówek, na większych ekranach duży napis przesuwany przy przewijaniu. */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[28px] leading-tight md:sr-only">Opinie o&nbsp;Pogotowiu Sanitarnym</h2>
        <button
          type="button"
          data-pauza
          aria-label="Zatrzymaj opinie"
          className="group grid size-11 shrink-0 place-items-center rounded-lg border border-ramka-pola md:hidden motion-reduce:hidden"
        >
          <Pause aria-hidden="true" className="size-5 fill-current group-data-stoi:hidden" />
          <Play aria-hidden="true" className="hidden size-5 fill-current group-data-stoi:block" />
        </button>
      </div>
      <div
        aria-hidden="true"
        className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden select-none max-md:hidden"
      >
        <NapisPrzesuwany className="napis-przesuw">
          {[0, 1].map((kopia) => (
            <span key={kopia} className="flex shrink-0 items-center">
              {[0, 1, 2].map((i) => (
                <span key={i} className="flex items-center">
                  <span
                    data-napis="Opinie o Pogotowiu Sanitarnym"
                    className="font-display text-[88px] leading-[1.15] tracking-[-0.02em] whitespace-nowrap before:content-[attr(data-napis)] lg:text-[120px]"
                  />
                  <Star className="mx-10 size-12 shrink-0 fill-zielony-ciemny text-zielony-ciemny" />
                </span>
              ))}
            </span>
          ))}
        </NapisPrzesuwany>
      </div>

      {/* Karty mają wspólne rzędy (subgrid): ocena, treść i podpis zaczynają się na tej samej wysokości. */}
      <Karuzela
        aria-label="Opinie o Pogotowiu Sanitarnym"
        className="relative left-1/2 mt-6 grid w-screen -translate-x-1/2 auto-cols-max grid-flow-col grid-rows-[auto_1fr_auto] gap-x-3 sm:mt-10 sm:gap-x-5 overflow-x-auto px-5 pb-2 focus-visible:-outline-offset-3 [scrollbar-width:none] md:px-[max(32px,calc((100vw-1240px)/2+32px))] [&::-webkit-scrollbar]:hidden"
      >
        {opinie.filter((o) => o !== opiniaGlowna).map((o) => (
          <li
            key={`${o.autor}-${o.miasto}`}
            className="row-span-3 grid w-[74vw] max-w-[380px] grid-rows-[auto_1fr_auto] supports-[grid-template-rows:subgrid]:grid-rows-subgrid rounded-xl border border-linia bg-karta p-5 sm:w-[360px] sm:p-6 lg:w-[380px]"
          >
            <div className="flex items-center justify-between">
              <span
                className="flex gap-0.5"
                role="img"
                aria-label="Ocena 5 na 5"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    aria-hidden="true"
                    className="size-4 fill-zielony-ciemny text-zielony-ciemny"
                  />
                ))}
              </span>
              <span className="liczby text-sm text-tekst-2">5/5</span>
            </div>
            <blockquote className="mt-3 text-[16px] leading-normal sm:mt-5 sm:text-[16px] sm:leading-relaxed text-pretty">
              „{o.tresc}”
            </blockquote>
            <p className="mt-4 flex items-start gap-3 border-t border-linia pt-3 sm:mt-6 sm:pt-4 text-[16px]">
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-zielony-ciemny font-semibold text-white"
              >
                {o.autor.charAt(0)}
              </span>
              <span>
                <span className="block font-semibold">
                  {o.autor}
                  <span className="max-sm:sr-only">, </span>
                  <span className="max-sm:block max-sm:font-normal">{o.miasto}</span>
                </span>
                <span className="block text-sm text-tekst-2">
                  {o.usluga}, {o.data}
                </span>
              </span>
            </p>
          </li>
        ))}
      </Karuzela>

      <div className="mt-5 flex flex-col gap-1 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8">
        <a
          href={firma.fixlyUrl}
          target="_blank"
          rel="noopener"
          className="group -my-2 inline-flex min-h-11 items-center gap-1 text-lg font-semibold text-zielony-ciemny"
        >
          <span className="podkreslenie">
            Zobacz wszystkie opinie na Fixly
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="strzalka strzalka-ukos size-4"
          />
        </a>
        <p className="text-sm text-tekst-2">
          Opinie pochodzą z serwisu Fixly. Pokazujemy wybrane z lat
          2025–2026.
        </p>
      </div>
    </div>
  );
}
