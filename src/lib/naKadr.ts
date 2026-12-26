import type { StaticImageData } from "next/image";

// Zdjęcie szersze niż ramka jest w niej powiększane i przycinane po bokach (object-cover),
// więc potrzebuje szerszego pliku niż sama ramka. Zwiększa szerokości w atrybucie sizes.
export function naKadr(sizes: string, zdjecie: StaticImageData, proporcjeRamki: number) {
  const razy = Math.max(1, zdjecie.width / zdjecie.height / proporcjeRamki);
  return sizes
    .split(",")
    .map((czesc) => czesc.replace(/([\d.]+)(px|vw)\s*$/, (_, ile, jedn) => `${Math.ceil(ile * razy)}${jedn}`))
    .join(",");
}
