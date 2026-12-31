// Adresy w podglądzie linku prowadzą do głównej domeny. Pod adresem workers.dev
// zamieniane są na bieżący, żeby komunikatory pobrały obrazek z tej samej strony.
const DOMENA = "https://pogotowiesanitarne.pl";
const POLA = ['property="og:image"', 'property="og:url"', 'name="twitter:image"'];

export function podgladLinku(zadanie, odpowiedz) {
  const { hostname, origin } = new URL(zadanie.url);
  if (!hostname.endsWith(".workers.dev")) return odpowiedz;
  if (!odpowiedz.headers.get("content-type")?.includes("text/html")) return odpowiedz;

  const zmiana = {
    element(meta) {
      const adres = meta.getAttribute("content");
      if (adres?.startsWith(DOMENA)) meta.setAttribute("content", origin + adres.slice(DOMENA.length));
    },
  };
  return POLA.reduce((r, pole) => r.on(`meta[${pole}]`, zmiana), new HTMLRewriter()).transform(odpowiedz);
}
