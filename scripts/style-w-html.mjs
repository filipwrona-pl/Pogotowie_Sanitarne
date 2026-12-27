// Po zbudowaniu strony wpisuje w każdy plik HTML te reguły CSS, których strona używa, a pełne arkusze
// pobiera w tle. Przeglądarka rysuje tekst od razu, bez czekania na osobne pliki ze stylami.
// Na koniec zapisuje skróty SHA-256 skryptów każdej strony dla nagłówka CSP (cloudflare/naglowki.mjs).
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import postcss from "postcss";

// Strony dla next start i ich kopia, z której korzysta wersja na Cloudflare.
const STRONY = [".next/server/app", ".next/standalone/.next/server/app"].filter((f) => existsSync(f));
const ARKUSZ = /<link rel="stylesheet" href="([^"]+\.css)" data-precedence="next"\/>/g;
// Klasy, które dodaje dopiero skrypt w przeglądarce.
const DODAWANE = ["gra"];
const KLASA = /\.((?:\\[0-9a-f]{1,6}\s?|\\.|[\w-]|[^\x00-\x7f])+)/gi;

// Wszystkie arkusze włączają się razem, żeby kolejność reguł nie zmieniała się w trakcie pobierania.
const PO_POBRANIU =
  "<script>(function(){var a=[].slice.call(document.querySelectorAll('link[data-w-tle]')),n=a.length;" +
  "function j(){--n||a.forEach(function(l){l.media='all'})}" +
  "a.forEach(function(l){l.sheet?j():l.addEventListener('load',j,{once:true})})})()</script>";

const bezUcieczek = (t) =>
  t.replace(/\\([0-9a-f]{1,6})\s?|\\(.)/gi, (_, kod, znak) => (kod ? String.fromCodePoint(parseInt(kod, 16)) : znak));

// Usuwa :not(...), :is(...), [atrybuty] i podobne razem z zawartością, bo nie wymagają obecności klasy na stronie.
function bezNawiasow(selektor) {
  let wynik = "";
  let glebokosc = 0;
  for (let i = 0; i < selektor.length; i++) {
    const z = selektor[i];
    if (z === "\\") {
      if (!glebokosc) wynik += z + selektor[i + 1];
      i++;
    } else if (z === "(" || z === "[") glebokosc++;
    else if (z === ")" || z === "]") glebokosc--;
    else if (!glebokosc) wynik += z;
  }
  return wynik;
}

const arkusze = new Map();
function wczytaj(adres) {
  if (!arkusze.has(adres)) {
    const css = readFileSync(adres.replace("/_next/", ".next/"), "utf8").replaceAll("url(../media/", "url(/_next/static/media/");
    const drzewo = postcss.parse(css);
    drzewo.walkRules((r) => {
      r.wymagane = r.selectors.map((s) => [...bezNawiasow(s).matchAll(KLASA)].map((m) => bezUcieczek(m[1])));
    });
    arkusze.set(adres, drzewo);
  }
  return arkusze.get(adres);
}

function uzywane(adres, klasy) {
  const drzewo = wczytaj(adres).clone();
  const wKlatkach = (w) => w.parent?.type === "atrule" && /keyframes$/.test(w.parent.name);
  drzewo.walkRules((r) => {
    if (wKlatkach(r)) return;
    const zostaja = r.selectors.filter((_, i) => r.wymagane[i].every((k) => klasy.has(k)));
    if (!zostaja.length) r.remove();
    else if (zostaja.length < r.selectors.length) r.selectors = zostaja;
  });
  drzewo.walkComments((k) => k.remove());
  return drzewo;
}

function sprzatnij(drzewo) {
  let tekst = drzewo.toString();
  drzewo.walkAtRules((a) => {
    if (/keyframes$/.test(a.name)) {
      const uzyte = tekst.split(new RegExp(`(?<![\\w-])${a.params}(?![\\w-])`)).length - 1;
      if (uzyte < 2) a.remove();
    } else if (a.name === "property" && !tekst.includes(`var(${a.params}`)) a.remove();
  });
  const puste = () => {
    let zmiana = false;
    drzewo.walkAtRules((a) => {
      if (a.nodes && !a.nodes.length) {
        a.remove();
        zmiana = true;
      }
    });
    return zmiana;
  };
  while (puste());
  return drzewo.toString();
}

// Next.js dzieli dane strony na wiele małych skryptów. Sąsiednie są łączone, żeby nagłówek CSP był krótki.
function polaczDane(html) {
  return html.replace(/(<script>self\.__next_f\.push\([\s\S]*?)<\/script>(?=<script>self\.__next_f\.push\()<script>/g, "$1;");
}

let ile = 0;
let znaki = 0;
const pliki = STRONY.flatMap((folder) => readdirSync(folder, { recursive: true }).map((plik) => join(folder, plik)));
for (const sciezka of pliki.filter((plik) => plik.endsWith(".html"))) {
  const html = readFileSync(sciezka, "utf8");
  const adresy = [...html.matchAll(ARKUSZ)].map((m) => m[1]);
  if (!adresy.length) continue;
  const klasy = new Set(DODAWANE);
  for (const m of html.matchAll(/ class="([^"]*)"/g))
    for (const k of m[1].replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&gt;", ">").replaceAll("&lt;", "<").split(/\s+/)) klasy.add(k);

  const razem = postcss.root();
  for (const a of adresy) razem.append(uzywane(a, klasy).nodes);
  const css = sprzatnij(razem).replaceAll("</", "<\\/");
  let nr = 0;
  const nowy = html.replace(ARKUSZ, (_, adres) => {
    const styl = nr++ ? "" : `<style>${css}</style>`;
    const link = `<link rel="stylesheet" href="${adres}" data-precedence="next" media="print" data-w-tle=""/>`;
    return styl + link + (nr === adresy.length ? PO_POBRANIU : "");
  });
  writeFileSync(sciezka, polaczDane(nowy));
  ile++;
  znaki += css.length;
}
console.log(`Style w HTML: ${ile} plików, średnio ${Math.round(znaki / ile / 1024)} kB.`);

const skroty = {};
const [glowne] = STRONY;
for (const plik of readdirSync(glowne, { recursive: true }).filter((p) => p.endsWith(".html"))) {
  const html = readFileSync(join(glowne, plik), "utf8");
  const adres = `/${relative(".", plik).replaceAll("\\", "/").slice(0, -5)}`.replace(/^\/index$/, "/");
  const wlasne = [...html.matchAll(/<script(?![^>]*\s(?:src=|type="application\/))[^>]*>([\s\S]*?)<\/script>/g)];
  skroty[adres] = [...new Set(wlasne.map((m) => createHash("sha256").update(m[1]).digest("base64")))];
}
writeFileSync("cloudflare/skroty-skryptow.json", JSON.stringify(skroty));
console.log(`Skróty skryptów: ${Object.keys(skroty).length} stron, najwięcej ${Math.max(...Object.values(skroty).map((s) => s.length))}.`);
