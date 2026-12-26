import type { StaticImageData } from "next/image";
import podnosnik from "@/zdjecia/praca-z-podnosnika.jpg";
import dostawcze from "@/zdjecia/auto-dostawcze.jpg";
import elewacja from "@/zdjecia/elewacja-z-podnosnika.jpg";
import wywrotka from "@/zdjecia/auto-wywrotka.jpg";
import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";

// Zdjęcia przeskakujące w środkowej ramce pasa i w preloaderze. Ostatnie zostaje
// i rośnie na całą szerokość, więc musi mieć co najmniej 2000 px szerokości.
export const seria: { src: StaticImageData; alt: string }[] = [
  { src: podnosnik, alt: "Pracownicy na podnośniku przy elewacji kamienicy" },
  { src: dostawcze, alt: "Samochód dostawczy Pogotowia Sanitarnego" },
  { src: elewacja, alt: "Elewacja nowoczesnego budynku widziana z podnośnika" },
  { src: wywrotka, alt: "Wywrotka Pogotowia Sanitarnego z podniesioną skrzynią" },
  { src: sprzet, alt: "Sprzęt do sprzątania i dezynfekcji rozstawiony na zleceniu w budynku" },
];

// Tylko ostatnie zdjęcie rośnie na całą szerokość, poprzednie widać przez chwilę w małej ramce.
export const rozmiarSerii = (i: number) => (i === seria.length - 1 ? "100vw" : "50vw");
