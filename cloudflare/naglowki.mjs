import skroty from "./skroty-skryptow.json";

// Zamiast zgody na każdy skrypt wpisany w HTML strona pozwala tylko na te, które powstały przy budowaniu.
// Skróty liczy scripts/style-w-html.mjs. Strona bez skrótów zostaje przy nagłówku z next.config.ts.
export function zabezpiecz(zadanie, odpowiedz) {
  const url = new URL(zadanie.url);
  const wynik = new Response(odpowiedz.body, odpowiedz);
  const szyfrowane = url.protocol === "https:";
  if (szyfrowane) wynik.headers.set("Strict-Transport-Security", "max-age=31536000");

  const csp = wynik.headers.get("Content-Security-Policy");
  if (csp && wynik.headers.get("Content-Type")?.startsWith("text/html")) {
    const sciezka = wynik.status === 404 ? "/_not-found" : url.pathname;
    const dozwolone = Object.hasOwn(skroty, sciezka) ? skroty[sciezka] : undefined;
    let nowe = csp;
    if (dozwolone) {
      const lista = dozwolone.map((s) => `'sha256-${s}'`).join(" ");
      nowe = csp.replace("script-src 'self' 'unsafe-inline'", `script-src 'self' ${lista}`);
    }
    wynik.headers.set("Content-Security-Policy", szyfrowane ? `${nowe}; upgrade-insecure-requests` : nowe);
  }
  return wynik;
}
