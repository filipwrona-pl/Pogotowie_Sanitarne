// Zestawy plików jednego zdjęcia: AVIF osobno dla telefonów i szerszych ekranów, a dla starszych
// przeglądarek WebP w kilku szerokościach. Pliki powstają przy budowaniu (scripts/warianty-zdjec.mjs).
// W trybie dev adresy są inne i zestaw zostaje bez zmian.
const GOTOWY = /-(\d+)-(\d+)\.webp$/;
const SZEROKOSCI_WEBP = [828, 1920];
// Mniej szerokości na telefon, bo każda powiększa kod strony.
const BEZ_TELEFONU = [128, 256, 750];

export const TELEFON = "(max-width: 767px)";
export const SZERSZE = "(min-width: 768px)";

// Jakość AVIF, która wygląda tak samo jak WebP o jakości z atrybutu quality. Telefon ma 3 piksele
// na punkt, więc przy tej samej rozdzielczości wystarcza niższa.
const JAKOSC_AVIF: Record<string, number> = { "70": 61, "85": 71, "95": 84 };
const JAKOSC_TELEFON: Record<string, number> = { "70": 50, "85": 54, "95": 72 };

// Najmniejsza i największa szerokość w pikselach, o którą przeglądarka może poprosić przy danym sizes
// w oknie od okno[0] do okno[1] punktów: telefony do 3 pikseli na punkt, szersze ekrany do 2.
function zakres(sizes: string | undefined, okno: [number, number]) {
  let [od, ponad, doIlu] = [Infinity, 2560, 0];
  for (const czesc of sizes?.split(/,\s*/) ?? []) {
    const m = czesc.match(/^(?:\(min-width: (\d+)px\) )?([\d.]+)(px|vw)$/);
    if (!m) return [0, Infinity];
    const prog = Number(m[1] ?? 0);
    const [min, max] = [Math.max(prog, okno[0]), Math.min(ponad, okno[1])];
    ponad = Math.min(ponad, prog);
    if (min > max) continue;
    const ile = (szer: number) => (m[3] === "px" ? Number(m[2]) : (Number(m[2]) * szer) / 100);
    od = Math.min(od, ile(min));
    doIlu = Math.max(doIlu, ile(max) * 2, min < 500 ? ile(Math.min(max, 480)) * 3 : 0);
  }
  return doIlu ? [od, doIlu] : [0, Infinity];
}

export function zestawy(srcSet: string | undefined, oryginal?: number, sizes?: string) {
  const pozycje = (srcSet ?? "").split(", ").map((p) => p.split(" "));
  if (!pozycje.every(([adres]) => GOTOWY.test(adres))) return { avif: undefined, telefon: undefined, webp: srcSet };

  // Szerokości ponad oryginał dają ten sam plik, więc zostaje jedna, podpisana prawdziwą szerokością.
  const wybierz = (okno: [number, number]) => {
    const wynik: string[][] = [];
    const [najmniej, najwiecej] = zakres(sizes, okno);
    for (const [adres, opis] of pozycje) {
      if (opis.endsWith("w") && parseInt(opis) < najmniej) continue;
      const ponad = oryginal && opis.endsWith("w") && parseInt(opis) >= oryginal;
      wynik.push([adres, ponad ? `${oryginal}w` : opis]);
      if (ponad || (opis.endsWith("w") && parseInt(opis) >= najwiecej)) break;
    }
    return wynik;
  };
  const zapisz = (lista: string[][]) => lista.map((p) => p.join(" ")).join(", ");
  const avif = (lista: string[][], jakosci: Record<string, number>) =>
    zapisz(
      lista.map(([adres, opis]) => [
        adres.replace(GOTOWY, (_, szer, jakosc) => `-${szer}-${jakosci[jakosc]}.avif`),
        opis,
      ]),
    );
  // Zdjęcia o stałej szerokości (logo) mają opisy 1x i 2x i jeden zestaw dla wszystkich ekranów.
  const staly = !pozycje[0][1]?.endsWith("w");
  return {
    avif: avif(wybierz(staly ? [320, 2560] : [768, 2560]), JAKOSC_AVIF),
    telefon: staly
      ? undefined
      : avif(
          wybierz([320, 767]).filter(([, opis], i, lista) => i === lista.length - 1 || !BEZ_TELEFONU.includes(parseInt(opis))),
          JAKOSC_TELEFON,
        ),
    webp: zapisz(
      wybierz([320, 2560]).filter(
        ([, opis], i, lista) => i === lista.length - 1 || !opis.endsWith("w") || SZEROKOSCI_WEBP.includes(parseInt(opis)),
      ),
    ),
  };
}
