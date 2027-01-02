import Image from "@/components/Zdjecie";
import type { StaticImageData } from "next/image";
import { naKadr } from "@/lib/naKadr";

const WYGLAD = {
  przed: "bg-white text-czern",
  po: "bg-zielony-ciemny text-white",
};

// Zdjęcie z etykietą etapu w dolnym lewym rogu, do par przed i po robionych z różnych miejsc.
export function ZdjecieEtap({
  src,
  alt,
  etap,
  napis = etap === "przed" ? "Przed" : "Po",
  sizes,
  kadr = 4 / 5,
  jakosc,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  etap: keyof typeof WYGLAD;
  napis?: string;
  sizes: string;
  kadr?: number;
  jakosc?: number;
  className?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-tlo-2" style={{ aspectRatio: kadr }}>
      <Image src={src} alt={alt} fill placeholder="blur" sizes={naKadr(sizes, src, kadr)} quality={jakosc} className={`object-cover ${className}`} />
      <span className={`absolute bottom-0 left-0 rounded-tr-xl px-3 py-1.5 text-sm font-semibold sm:px-4 sm:py-2 sm:text-base ${WYGLAD[etap]}`}>
        {napis}
      </span>
    </div>
  );
}
