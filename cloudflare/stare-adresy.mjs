// Stałe przekierowania z adresów poprzedniej strony. Działają przed Next.js,
// więc stary adres z ukośnikiem na końcu prowadzi do nowego jednym przekierowaniem.
const POZARY = "/sprzatanie-po-pozarze";
const ZALANIA = "/sprzatanie-po-zalaniu";
const ZGONY = "/sprzatanie-po-zgonie";
const ZAPACHY = "/ozonowanie-i-dezodoryzacja";
const OWADY = "/dezynsekcja";

const ADRESY = {
  "/sprzatanie-po-zgonach-dezodoryzacja-po-zalaniu-pogotowie-sanitarne-gliwice": "/gliwice",
  "/uslugi-ddd-dezynfekcja-dezynsekcja-deratyzacja-pogotowie-sanitarne-gliwice": "/uslugi-ddd",
  "/wywoz-odpadow-pogotowie-sanitarne-gliwice": "/wywoz-odpadow",
  "/zabezpieczenie-przed-ptactwem-pogotowie-sanitarne-gliwice": "/zabezpieczenie-przed-ptactwem",
  "/kontakt-pogotowie-sanitarne-gliwice": "/kontakt",
  "/profesjonalne-sprzatanie-po-zgonach-uslugi-dostepne-w-calym-kraju": "/cala-polska",
  "/sprzatanie-po-zgonach-polska-kompleksowa-obsluga-w-16-wojewodztwach": "/cala-polska",
  "/sprzatanie-po-zgonach-w-calej-polsce-profesjonalne-wsparcie": "/cala-polska",
  "/category/sprzatanie-po-zgonach": ZGONY,
  "/author/admin": "/o-nas",
  "/feed": "/blog",
  "/sitemap_index.xml": "/sitemap.xml",
};

// Archiwa tagów: najpierw temat, bo nazwa miasta z tagu rzadko ma u nas własną stronę.
const TAGI = [
  [/^sprzatanie-po-(zgonie|zalaniu)-cala-polska$/, "/cala-polska"],
  [/^dezodoryzacja-po-pozarze/, POZARY],
  [/^sprzatanie-po-pozarze/, POZARY],
  [/^sprzatanie-po-zalaniu/, ZALANIA],
  [/^sprzatanie-po-zgon/, ZGONY],
  [/^dezodoryzacja/, ZAPACHY],
  [/^dezynsekcja/, OWADY],
];

export function nowyAdres(sciezka) {
  const s = sciezka.toLowerCase().replace(/\/+$/, "");
  const tag = s.match(/^\/tag\/([^/]+)/);
  if (tag) return TAGI.find(([wzor]) => wzor.test(tag[1]))?.[1];
  return Object.hasOwn(ADRESY, s) ? ADRESY[s] : undefined;
}

const LOKALNE = new Set(["localhost", "127.0.0.1", "[::1]"]);

// Bez szyfrowania strona nie odpowiada: http prowadzi do https, od razu pod nowy adres.
export function przekieruj(zadanie) {
  const url = new URL(zadanie.url);
  const czytanie = zadanie.method === "GET" || zadanie.method === "HEAD";
  const cel = czytanie ? nowyAdres(url.pathname) : undefined;
  const http = url.protocol === "http:" && !LOKALNE.has(url.hostname);
  if (!cel && !http) return undefined;
  const Location = `${http ? `https://${url.host}` : ""}${cel ?? url.pathname}${url.search}`;
  return new Response(null, { status: czytanie ? 301 : 308, headers: { Location } });
}
