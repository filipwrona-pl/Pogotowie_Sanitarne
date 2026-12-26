// Adres gotowego wariantu zdjęcia z scripts/warianty-zdjec.mjs.
export default function adresZdjecia({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  return src.replace(/\.\w+$/, `-${width}-${quality ?? 85}.webp`);
}
