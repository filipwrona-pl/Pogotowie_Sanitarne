// Zapisuje zdjęcia z .next/static/media w WebP we wszystkich szerokościach z next.config.ts,
// żeby hosting podawał je jako zwykłe pliki. Na Vercelu zdjęcia zmniejsza sam hosting.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import sharp from "sharp";

if (process.env.VERCEL) process.exit(0);

const katalog = path.join(".next", "static", "media");
const { images } = JSON.parse(await readFile(path.join(".next", "images-manifest.json"), "utf8"));
const szerokosci = [...images.deviceSizes, ...images.imageSizes];
const zdjecia = (await readdir(katalog)).filter(
  (plik) => /\.(jpe?g|png|webp)$/.test(plik) && !/-\d+-\d+\.webp$/.test(plik),
);

async function warianty(plik) {
  const zrodlo = await readFile(path.join(katalog, plik));
  const { width: oryginal } = await sharp(zrodlo).metadata();
  for (const quality of images.qualities) {
    const gotowe = new Map();
    for (const szerokosc of szerokosci) {
      const width = Math.min(szerokosc, oryginal);
      if (!gotowe.has(width)) {
        gotowe.set(width, await sharp(zrodlo).rotate().resize({ width }).webp({ quality }).toBuffer());
      }
      const nazwa = plik.replace(/\.\w+$/, `-${szerokosc}-${quality}.webp`);
      await writeFile(path.join(katalog, nazwa), gotowe.get(width));
    }
  }
}

const kolejka = [...zdjecia];
await Promise.all(
  Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
    for (let plik = kolejka.pop(); plik; plik = kolejka.pop()) await warianty(plik);
  }),
);
console.log(`Warianty zdjęć: ${zdjecia.length} zdjęć, ${szerokosci.length} szerokości.`);
