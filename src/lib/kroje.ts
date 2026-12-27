import localFont from "next/font/local";

// Red Hat Display i Red Hat Text (licencja OFL) przycięte do znaków i grubości używanych na stronie.
// Pełne pliki przeglądarka pobiera tylko wtedy, gdy trafi na rzadszy znak, np. „č” w nazwisku.
// Przycina je materialy/narzedzia/przytnij-kroje.py.
const naglowki = localFont({
  src: "../kroje/naglowki.woff2",
  weight: "800",
  variable: "--kroj-naglowki",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+20-7E, U+A0, U+A7, U+A9, U+AB, U+AD, U+B0, U+B2-B3, U+B7, U+BB, U+C9, U+D3, U+D7, U+E9, U+F3, U+F7, U+2009, U+2011, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+20AC, U+2212",
    },
  ],
});
const naglowkiPolskie = localFont({
  src: "../kroje/naglowki-polskie.woff2",
  weight: "800",
  variable: "--kroj-naglowki-polskie",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+104-107, U+118-119, U+141-144, U+15A-15B, U+179-17C" }],
});
const naglowkiPelne = localFont({
  src: "../kroje/naglowki-pelny.woff2",
  weight: "800",
  variable: "--kroj-naglowki-pelny",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0-FF, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+304, U+308, U+329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});
const naglowkiPolskiePelne = localFont({
  src: "../kroje/naglowki-polskie-pelny.woff2",
  weight: "800",
  variable: "--kroj-naglowki-polskie-pelny",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+100-2BA, U+2BD-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-2FF, U+304, U+308, U+329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});
const tekst = localFont({
  src: "../kroje/tekst.woff2",
  weight: "400 600",
  variable: "--kroj-tekst",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+20-7E, U+A0, U+A7, U+A9, U+AB, U+AD, U+B0, U+B2-B3, U+B7, U+BB, U+C9, U+D3, U+D7, U+E9, U+F3, U+F7, U+2009, U+2011, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+20AC, U+2212",
    },
  ],
});
const tekstPolskie = localFont({
  src: "../kroje/tekst-polskie.woff2",
  weight: "400 600",
  variable: "--kroj-tekst-polskie",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+104-107, U+118-119, U+141-144, U+15A-15B, U+179-17C" }],
});
const tekstPelny = localFont({
  src: "../kroje/tekst-pelny.woff2",
  weight: "400 600",
  variable: "--kroj-tekst-pelny",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0-FF, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+304, U+308, U+329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});
const tekstPolskiePelny = localFont({
  src: "../kroje/tekst-polskie-pelny.woff2",
  weight: "400 600",
  variable: "--kroj-tekst-polskie-pelny",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+100-2BA, U+2BD-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-2FF, U+304, U+308, U+329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

export const klasyKrojow = [
  naglowki,
  naglowkiPolskie,
  naglowkiPelne,
  naglowkiPolskiePelne,
  tekst,
  tekstPolskie,
  tekstPelny,
  tekstPolskiePelny,
]
  .map((k) => k.variable)
  .join(" ");
