import type { StaticImageData } from "next/image";
import podnosnik from "@/zdjecia/praca-z-podnosnika.jpg";
import elewacja from "@/zdjecia/elewacja-z-podnosnika.jpg";
import kolce from "@/podstrony/zabezpieczenie-przed-ptactwem/kolce-pod-rynna.jpg";
import okna from "@/podstrony/mycie-okien-nieotwieranych/mycie-z-ziemi.jpg";
import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";

// Zdjęcia przeskakujące w preloaderze. Ostatnie zostaje na środku pasa pod hero
// i rośnie na całą szerokość, więc musi mieć co najmniej 2000 px szerokości.
export const seria: { src: StaticImageData; alt: string }[] = [
  { src: podnosnik, alt: "Pracownicy na podnośniku przy elewacji kamienicy" },
  { src: elewacja, alt: "Elewacja nowoczesnego budynku widziana z podnośnika" },
  { src: kolce, alt: "Kolce przeciw ptakom pod rynną" },
  { src: okna, alt: "Mycie okien klatki schodowej kijem z ziemi" },
  { src: sprzet, alt: "Sprzęt do sprzątania i dezynfekcji rozstawiony na zleceniu w budynku" },
];

// Tylko ostatnie zdjęcie rośnie na całą szerokość, poprzednie widać przez chwilę w małej ramce.
export const rozmiarSerii = (i: number) => (i === seria.length - 1 ? "100vw" : "50vw");
