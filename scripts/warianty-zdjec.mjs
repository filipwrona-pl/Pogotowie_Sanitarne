// Zapisuje w .next/static/media te warianty zdjęć (AVIF i WebP), których adresy są w gotowych stronach,
// żeby hosting podawał je jako zwykłe pliki. Gotowe warianty zostają w .next/cache/zdjecia,
// więc kolejne budowanie liczy tylko nowe zdjęcia.
import { createHash } from "node:crypto";
import { copyFile, mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import sharp from "sharp";

const strony = path.join(".next", "server", "app");
const media = path.join(".next", "static", "media");
const pamiec = path.join(".next", "cache", "zdjecia");
await mkdir(pamiec, { recursive: true });
sharp.concurrency(1);

const oryginaly = new Map();
for (const plik of await readdir(media)) {
  if (/\.(jpe?g|png|webp)$/.test(plik) && !/-\d+-\d+\.webp$/.test(plik)) oryginaly.set(plik.replace(/\.\w+$/, ""), plik);
}

const potrzebne = new Set();
for (const plik of await readdir(strony, { recursive: true })) {
  if (!plik.endsWith(".html")) continue;
  const tresc = await readFile(path.join(strony, plik), "utf8");
  for (const [, nazwa] of tresc.matchAll(/\/_next\/static\/media\/([^"\s/\\]+-\d+-\d+\.(?:avif|webp))/g)) potrzebne.add(nazwa);
}

const wczytane = new Map();
const wczytaj = (plik) => {
  if (!wczytane.has(plik)) {
    wczytane.set(
      plik,
      readFile(path.join(media, plik)).then((dane) => ({ dane, skrot: createHash("sha256").update(dane).digest("hex").slice(0, 16) })),
    );
  }
  return wczytane.get(plik);
};

let nowe = 0;
async function wariant(nazwa) {
  const [, zdjecie, szerokosc, jakosc, format] = nazwa.match(/^(.+)-(\d+)-(\d+)\.(\w+)$/);
  const plik = oryginaly.get(zdjecie);
  if (!plik) throw new Error(`Brak oryginału dla ${nazwa}`);
  const { dane, skrot } = await wczytaj(plik);
  const gotowy = path.join(pamiec, `${skrot}-${szerokosc}-${jakosc}.${format}`);
  try {
    await copyFile(gotowy, path.join(media, nazwa));
  } catch {
    const obraz = sharp(dane).rotate().resize({ width: Number(szerokosc), withoutEnlargement: true });
    const quality = Number(jakosc);
    const bufor = await (format === "avif"
      ? obraz.avif({ quality, effort: 3, chromaSubsampling: "4:2:0" })
      : obraz.webp({ quality })
    ).toBuffer();
    await writeFile(`${gotowy}.tmp`, bufor);
    await rename(`${gotowy}.tmp`, gotowy);
    await writeFile(path.join(media, nazwa), bufor);
    nowe++;
  }
}

const start = Date.now();
const kolejka = [...potrzebne];
await Promise.all(
  Array.from({ length: Math.max(2, availableParallelism() - 2) }, async () => {
    for (let nazwa = kolejka.pop(); nazwa; nazwa = kolejka.pop()) await wariant(nazwa);
  }),
);
console.log(`Warianty zdjęć: ${potrzebne.size}, w tym nowe: ${nowe}, ${Math.round((Date.now() - start) / 1000)} s.`);
