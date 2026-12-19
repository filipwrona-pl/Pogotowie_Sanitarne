import Image from "next/image";
import pustostan from "@/zdjecia/pustostan-po.jpg";
import osuszacz from "@/zdjecia/osuszacz-w-piwnicy.jpg";
import ladowisko from "@/zdjecia/odsniezanie-ladowiska-po.jpg";
import worki from "@/zdjecia/worki-do-wywozu.jpg";
import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";
import { WstepRuch } from "./WstepRuch";
import { Logo } from "./Logo";

// Preloader. Tylko przy pierwszym wejściu w sesji
// i nie przy ograniczonym ruchu. Na czarnym tle (nagłówek schowany, na środku u góry samo
// logo) w ramce o kształcie środkowego zdjęcia pasa przeskakuje 5 zdjęć, ramka rośnie, potem
// płynnie leci na swoje miejsce w pasie pod hero, a boczne zdjęcia rozsuwają się spod niej.
// Ruch kółkiem, dotyk, klik albo klawisz od razu go kończą. Treść strony jest w HTML od
// początku. Podgląd przy każdym odświeżeniu: adres z ?wstep.
const seria = [pustostan, osuszacz, ladowisko, worki, sprzet];

const skrypt = `try{var h=document.documentElement;if(!/[?&]wstep(=|&|$)/.test(location.search)&&sessionStorage.getItem("wstep")||matchMedia("(prefers-reduced-motion: reduce)").matches){}else{h.setAttribute("data-wstep","")}}catch(e){}`;

export function Wstep() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skrypt }} />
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
                key={z.src}
                className={`absolute inset-0 ${i ? "wstep-klatka" : ""}`}
                style={
                  {
                    zIndex: i,
                    "--d": `${200 + (i - 1) * 170}ms`,
                  } as React.CSSProperties
                }
              >
                {/* Te same pliki i rozmiary co w pasie zdjęć, więc przeglądarka pobiera je raz. */}
                <Image
                  src={z}
                  alt=""
                  fill
                  loading="eager"
                  quality={85}
                  sizes="100vw"
                  placeholder="blur"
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
