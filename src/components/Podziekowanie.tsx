import Image from "@/components/Zdjecie";
import { KartaZgloszenia, KiedyOddzwonimy } from "@/components/klient/Zgloszenie";
import { PrzyciskOdslon } from "@/components/PrzyciskOdslon";
import { firma, opiniaGlowna } from "@/lib/dane";
import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";
import szkolenie from "@/zdjecia/hero-szkolenie.jpg";
import { ZdjecieNagle } from "./ZdjecieNagle";

const opoznienie = (ms: number) => ({ animationDelay: `${ms}ms` });

// Pasują do każdej usługi, od sprzątania po zgonie do odśnieżania dachu.
const pytaniaPrzezTelefon = [
  "Co trzeba zrobić",
  "Gdzie to jest i jak duże jest miejsce",
  "Na kiedy potrzebujesz pomocy",
];

// Treść strony po wysłaniu formularza, z tych samych elementów co strona główna: ciemnozielona
// wyspa, karta w zielonej ramce jak formularz, zdjęcie jak w „Kto przyjedzie”.
// Po odświeżeniu nie ma już danych zgłoszenia i zamiast karty stoi zdjęcie.
export function Podziekowanie() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-2xl bg-zielony-ciemny text-white">
          <div className="wrap grid items-center gap-12 py-14 sm:py-16 lg:min-h-[min(640px,calc(100svh-132px))] lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 id="h1" className="text-[40px] leading-[1.03] sm:text-[52px] xl:text-[64px]">
                <span className="block animate-opadanie pb-[0.06em]" style={opoznienie(60)}>
                  Dziękujemy,
                </span>{" "}
                <span className="block animate-opadanie" style={opoznienie(140)}>
                  mamy Twoje zgłoszenie
                </span>
              </h1>
              <p className="mt-5 max-w-[480px] animate-opadanie text-lg text-na-zielonym" style={opoznienie(220)}>
                <KiedyOddzwonimy>Oddzwonimy na podany numer. Telefon odbieramy codziennie od 8 do 20.</KiedyOddzwonimy>
              </p>
              <div className="mt-8 flex animate-opadanie flex-wrap gap-3" style={opoznienie(300)}>
                <PrzyciskOdslon href={firma.telefonHref} className="w-full sm:w-auto">
                  Zadzwoń: <span className="liczby">{firma.telefon}</span>
                </PrzyciskOdslon>
                <PrzyciskOdslon href="/" wariant="jasny" className="w-full sm:w-auto">
                  Strona główna
                </PrzyciskOdslon>
              </div>
            </div>

            <div className="animate-opadanie" style={opoznienie(380)}>
              <KartaZgloszenia>
                <Image
                  src={szkolenie}
                  alt="Szkolenie z dezynfekcji: pracownik w kombinezonie obsługuje zamgławiacz"
                  sizes="(min-width: 1280px) 556px, (min-width: 1024px) 44vw, 98vw"
                  placeholder="blur"
                  className="aspect-[4/3] h-auto w-full rounded-xl object-cover object-[50%_40%]"
                />
              </KartaZgloszenia>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="rozmowa-h2" className="overflow-x-clip py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center lg:gap-16 xl:grid-cols-[minmax(0,1fr)_500px]">
          <div>
            <h2 id="rozmowa-h2" className="naglowek-sekcji">
              O co zapytamy przez telefon
            </h2>
            <ul className="mt-8 border-b border-linia-2 lg:mt-10">
              {pytaniaPrzezTelefon.map((p) => (
                <li key={p} className="border-t border-linia-2 py-5 text-lg leading-snug font-semibold">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-lg text-tekst-2">Po tej rozmowie podamy wycenę.</p>
            <figure className="mt-10">
              <blockquote className="text-[16px] leading-snug text-pretty">„{opiniaGlowna.tresc}”</blockquote>
              <figcaption className="mt-1.5 text-sm text-tekst-2">
                {opiniaGlowna.autor}, {opiniaGlowna.miasto}, opinia z Fixly
              </figcaption>
            </figure>
          </div>
          <ZdjecieNagle>
            <Image
              src={sprzet}
              alt="Sprzęt Pogotowia Sanitarnego przygotowany do pracy: odkurzacze, opryskiwacze, węże i kartony"
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 400px, 100vw"
              className="h-auto w-full rounded-xl"
              placeholder="blur"
            />
          </ZdjecieNagle>
        </div>
      </section>
    </>
  );
}
