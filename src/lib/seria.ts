import type { StaticImageData } from "next/image";
import podnosnik from "@/zdjecia/praca-z-podnosnika.jpg";
import klatka from "@/zdjecia/klatka-schodowa.jpg";
import kontener from "@/zdjecia/kontener-z-oponami.jpg";
import strych from "@/zdjecia/strych-po-sprzataniu.jpg";
import sprzet from "@/zdjecia/sprzet-na-zleceniu.jpg";

// Zdjęcia przeskakujące w środkowej ramce pasa i w preloaderze. Ostatnie zostaje
// i rośnie na całą szerokość, więc musi mieć co najmniej 2000 px szerokości.
export const seria: { src: StaticImageData; alt: string }[] = [
  { src: podnosnik, alt: "Pracownicy na podnośniku przy elewacji kamienicy" },
  { src: klatka, alt: "Czysta klatka schodowa w kamienicy" },
  { src: kontener, alt: "Kontener pełen starych opon" },
  { src: strych, alt: "Strych po usunięciu ptasich odchodów" },
  { src: sprzet, alt: "Sprzęt do sprzątania i dezynfekcji rozstawiony na zleceniu w budynku" },
];
