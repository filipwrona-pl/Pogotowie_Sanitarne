// Identyfikatory narzędzi. Są jawne, więc mogą być w repozytorium: wystarczy wpisać je w cudzysłowy.
// Puste pole wyłącza narzędzie. Baner zgody, treść polityki prywatności i nagłówek CSP
// dopasowują się same. Klucza Resend tu nie wpisywać, to sekret w ustawieniach Workera.
export const pomiar = {
  // Google Analytics 4, identyfikator pomiaru: G-XXXXXXXXXX
  google: process.env.NEXT_PUBLIC_GA_ID || "",
  // Cloudflare Web Analytics, token z ręcznie wklejanego kodu
  cloudflare: process.env.NEXT_PUBLIC_CF_TOKEN || "",
  // Search Console, zawartość znacznika google-site-verification (zbędna przy weryfikacji przez DNS)
  searchConsole: process.env.NEXT_PUBLIC_GSC || "",
};

export const statystyki = Boolean(pomiar.google || pomiar.cloudflare);

export const narzedziaStatystyk = [
  pomiar.google && "Google Analytics",
  pomiar.cloudflare && "Cloudflare Web Analytics",
]
  .filter(Boolean)
  .join(" i ");

export const DNI_ZGODY = 180;
