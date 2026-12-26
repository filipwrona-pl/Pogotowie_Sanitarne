// Adres gotowego wariantu zdjęcia z scripts/warianty-zdjec.mjs. Rysunki SVG nie mają wariantów.
export default function adresZdjecia({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (src.endsWith(".svg")) return `${src}?w=${width}`;
  return src.replace(/\.\w+$/, `-${width}-${quality ?? 85}.webp`);
}
