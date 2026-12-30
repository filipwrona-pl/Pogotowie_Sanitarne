import Image from "@/components/Zdjecie";
import { getImageProps } from "next/image";
import { zestawy } from "@/lib/zestawy";
import { rozmiarSerii, seria } from "@/lib/seria";
import { WstepRuch } from "./WstepRuch";
import { Logo } from "./Logo";
import { SkryptWstepny } from "./SkryptWstepny";

// Preloader. Tylko przy wejściu z zewnątrz, nie po odświeżeniu ani powrocie z innej podstrony,
// rozpoznaje to po rodzaju wejścia i adresie poprzedniej strony, bez zapisu w przeglądarce. Tylko
// na komputerze, nie na telefonie i tablecie ani przy ograniczonym ruchu. Na czarnym tle (nagłówek schowany, na środku u góry samo
// logo) w ramce o kształcie środkowego zdjęcia pasa przeskakuje 5 zdjęć, ramka rośnie, potem
// płynnie leci na swoje miejsce w pasie pod hero, a boczne zdjęcia rozsuwają się spod niej.
// Ruch kółkiem, dotyk, klik albo klawisz od razu go kończą. Treść strony jest w HTML od
// początku. Podgląd przy każdym odświeżeniu: adres z ?wstep.

const skrypt = `try{var h=document.documentElement;if(!/[?&]wstep(=|&|$)/.test(location.search)&&(((performance.getEntriesByType("navigation")[0]||{}).type||"navigate")!=="navigate"||document.referrer.indexOf(location.origin+"/")===0)||matchMedia("(max-width: 1023px), (prefers-reduced-motion: reduce)").matches){}else{h.setAttribute("data-wstep","")}}catch(e){}`;

// Serię pobiera z wyprzedzeniem tylko komputer.
const zestawySerii = seria.slice(0, -1).map(
  (z, i) =>
    zestawy(
      getImageProps({ src: z.src, alt: "", fill: true, sizes: rozmiarSerii(i), quality: 85 }).props.srcSet,
      z.src.width,
      rozmiarSerii(i),
    ),
);

export function Wstep() {
  return (
    <>
      {zestawySerii.map(({ avif, webp }, i) => (
        <link
          key={webp}
          rel="preload"
          as="image"
          media="(min-width: 1024px)"
          type={avif && "image/avif"}
          imageSrcSet={avif ?? webp}
          imageSizes={rozmiarSerii(i)}
        />
      ))}
      <SkryptWstepny kod={skrypt} />
      <div
        id="wstep"
        aria-hidden="true"
        className="wstep fixed inset-0 z-40 bg-czern"
      >
        {/* Na czas preloadera tylko logo na środku u góry, bez menu. */}
        <div
          id="wstep-logo"
          className="wstep-logo absolute top-5 left-1/2 sm:top-6"
        >
          <Logo jasne />
        </div>
        <div
          id="wstep-ramka"
          className="wstep-ramka fixed top-0 left-0 origin-top-left overflow-hidden will-change-transform"
        >
          <div id="wstep-scena" className="absolute inset-0">
            {seria.map((z, i) => (
              <div
                key={z.alt}
                className={`absolute inset-0 ${i ? "wstep-klatka" : ""}`}
                style={
                  {
                    zIndex: i,
                    "--d": `${200 + (i - 1) * 170}ms`,
                  } as React.CSSProperties
                }
              >
                {/* Ostatnie zdjęcie ma ten sam plik i rozmiar co w pasie, więc przeglądarka pobiera je raz. */}
                <Image
                  src={z.src}
                  alt=""
                  fill
                  loading="lazy"
                  quality={85}
                  sizes={rozmiarSerii(i)}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <WstepRuch />
    </>
  );
}
