import { ArrowRight, Phone, Star } from "lucide-react";
import { getImageProps } from "next/image";
import Image from "@/components/Zdjecie";
import { firma, opiniaGlowna } from "@/lib/dane";
import { zestawy } from "@/lib/zestawy";
import zamglawiacz from "@/zdjecia/hero-szkolenie.jpg";
import { BentoSytuacji } from "./BentoSytuacji";
import { PasZdjec } from "./PasZdjec";

const opoznienie = (ms: number) => ({ animationDelay: `${ms}ms` });

const SZEROKOSC = "150vw";
const { props: zdjecieProps } = getImageProps({ src: zamglawiacz, alt: "", quality: 85, sizes: SZEROKOSC });
const pliki = zestawy(zdjecieProps.srcSet, zamglawiacz.width, SZEROKOSC);

// Pierwszy ekran: jasne tło, czerń tylko jako wyspa
// z wyborem sytuacji. Po lewej usługa, miasta, telefon i dowody (Fixly, od 2009, oddziały),
// po prawej liczby i jedna opinia z Fixly; pod spodem pas zdjęć (PasZdjec.tsx).
// Na telefonie zdjęcie wypełnia wyspę, a H1 i przyciski stoją na jego dolnej, przyciemnionej części.
export function Hero() {
  return (
    <section aria-labelledby="h1" data-bez-pojaw className="pt-3 sm:pt-6 lg:pt-10">
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet={pliki.telefon ?? pliki.avif}
        imageSizes={SZEROKOSC}
        media="(max-width: 639px)"
        fetchPriority="high"
      />
      <div className="wrap grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-14">
        <div className="hero-glowny">
          <div className="hero-glowny-zdjecie sm:hidden">
            <Image
              src={zamglawiacz}
              alt="Pracownik w białym kombinezonie, masce i okularach trzyma zamgławiacz do dezynfekcji"
              fill
              quality={85}
              sizes={SZEROKOSC}
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <h1
            id="h1"
            className="text-[clamp(46px,15vw,76px)] leading-[0.98] max-sm:tracking-[-0.045em] max-sm:[word-spacing:0.06em] sm:text-[52px] sm:leading-[1.03] xl:text-[64px]"
          >
            <span className="block sm:pb-[0.06em]">
              <span className="block animate-opadanie [animation-delay:60ms] sm:inline-block">
                Sprzątanie
              </span>{" "}
              <span className="block animate-opadanie [animation-delay:150ms] sm:inline-block sm:[animation-delay:60ms]">
                po&nbsp;zgonach,
              </span>
            </span>{" "}
            <span className="block sm:pb-[0.08em]">
              <span className="block animate-opadanie [animation-delay:240ms] sm:inline-block sm:[animation-delay:140ms]">
                zalaniach
              </span>{" "}
              <span className="block animate-opadanie [animation-delay:330ms] sm:inline-block sm:[animation-delay:140ms]">
                i&nbsp;pożarach
              </span>
            </span>{" "}
            <span className="mt-4 block text-[18px] leading-snug tracking-normal text-czern/80 max-sm:text-white [word-spacing:normal] sm:text-[22px]">
              <span className="block animate-opadanie" style={opoznienie(220)}>
                Gliwice, Katowice, Wrocław i&nbsp;Zakopane
              </span>
            </span>
          </h1>
          <p
            className="mt-5 max-w-[560px] animate-opadanie text-lg text-tekst-2 max-sm:order-1 max-sm:text-base max-sm:text-na-czarnym"
            style={opoznienie(300)}
          >
            Sprzątamy też szkody zgłoszone z&nbsp;ubezpieczenia. Przyjeżdżamy na
            zlecenia w&nbsp;całej Polsce. Pogotowie Sanitarne prowadzi krajowy konsultant do spraw
            dezynfekcji funeralnej.
          </p>

          <div
            data-hero-kontakt
            className="mt-6 flex animate-opadanie flex-wrap items-center gap-3 sm:mt-8"
            style={opoznienie(380)}
          >
            <a
              href={firma.telefonHref}
              className="odslon odslon-alarm odslon-lewo w-full sm:w-auto"
            >
              <span className="odslon-ikona-start" aria-hidden="true">
                <Phone />
              </span>
              <span className="odslon-tekst">
                Zadzwoń: <span className="liczby">{firma.telefon}</span>
              </span>
              <span className="odslon-ikona" aria-hidden="true">
                <Phone />
              </span>
            </a>
            <a
              href="#kontakt"
              className="odslon odslon-obrys odslon-lewo w-full max-sm:bg-white max-sm:text-czern sm:w-auto"
            >
              <span className="odslon-ikona-start" aria-hidden="true">
                <ArrowRight />
              </span>
              <span className="odslon-tekst">Poproś o kontakt</span>
              <span className="odslon-ikona" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>
          </div>
          <p className="mt-3 animate-opadanie text-tekst-2 max-sm:text-white sm:mt-4" style={opoznienie(420)}>
            {firma.godziny}. Wieczorem zostaw numer, oddzwonimy rano.
          </p>
        </div>

        <div
          className="max-w-[600px] animate-opadanie lg:justify-self-end lg:pb-1"
          style={opoznienie(460)}
        >
          <dl className="grid grid-cols-[1fr_auto_1fr] divide-x sm:grid-cols-3 lg:grid-cols-[1fr_auto_1fr] xl:grid-cols-3 divide-linia-2 border-t border-linia-2 pt-6">
            <div className="group relative flex flex-col-reverse justify-end pr-3 sm:pr-4">
              <dt className="mt-1 text-sm leading-snug text-tekst-2">
                {/* Cała kolumna (4,9, gwiazdki i podpis) prowadzi do Fixly. */}
                <a
                  href={firma.fixlyUrl}
                  target="_blank"
                  rel="noopener"
                  className="podkreslenie after:absolute after:inset-0 after:content-['']"
                >
                  {firma.fixlyOpinie} opinii na Fixly
                </a>
              </dt>
              <dd className="flex flex-wrap items-center gap-x-2 gap-y-1 transition-transform duration-300 ease-[var(--ease-miekki)] group-hover:-translate-y-0.5">
                <span className="liczby font-display text-[28px] leading-none font-extrabold tracking-tight sm:text-[36px]">
                  {firma.fixlyOcena}
                </span>
                <span className="sr-only">na 5</span>
                <span className="flex gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="size-3.5 fill-zielony-ciemny text-zielony-ciemny sm:size-4"
                    />
                  ))}
                </span>
              </dd>
            </div>
            <div className="flex flex-col-reverse justify-end px-3 sm:px-4">
              <dt className="mt-1 text-sm leading-snug text-tekst-2">
                roku w branży
              </dt>
              <dd className="liczby font-display text-[28px] leading-none font-extrabold tracking-tight sm:text-[36px]">
                <span className="mr-1.5 text-[0.5em] font-bold text-tekst-2">
                  od
                </span>
                {firma.odRoku}
              </dd>
            </div>
            <div className="flex flex-col-reverse justify-end pl-3 sm:pl-4">
              <dt className="mt-1 text-sm leading-snug text-tekst-2">
                oddziały firmy
              </dt>
              <dd className="liczby font-display text-[28px] leading-none font-extrabold tracking-tight sm:text-[36px]">
                3
              </dd>
            </div>
          </dl>
          <figure className="mt-6">
            <blockquote className="text-[16px] leading-snug text-pretty">
              „{opiniaGlowna.tresc}”
            </blockquote>
            <figcaption className="mt-1.5 text-sm text-tekst-2">
              {opiniaGlowna.autor}, {opiniaGlowna.miasto}, opinia z Fixly
            </figcaption>
          </figure>
        </div>
      </div>

      <PasZdjec />

      <div className="mt-10 px-3 sm:px-4 lg:mt-4">
        <div className="rounded-2xl bg-czern py-8 text-white lg:py-10">
          <div className="wrap">
            <h2
              className="naglowek-sekcji animate-opadanie"
              style={opoznienie(680)}
            >
              Co się stało?
            </h2>
            <div className="mt-5">
              <BentoSytuacji />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
