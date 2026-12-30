import { DNI_ZGODY, narzedziaStatystyk, pomiar } from "./pomiar";

// Zgoda na statystyki. Skrypty Google i Cloudflare pobierają się dopiero po „Akceptuję”.
// Wybór zostaje w pamięci przeglądarki na DNI_ZGODY dni. Po tym czasie albo po zmianie listy narzędzi
// strona pyta ponownie, bo zgoda dotyczy tylko narzędzi wymienionych w banerze.

export type Wybor = "tak" | "nie";

const KLUCZ = "zgoda-statystyka";
const DZIEN = 86_400_000;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...argumenty: unknown[]) => void;
  }
}

export function odczytajWybor(): Wybor | null {
  try {
    const zapis = JSON.parse(localStorage.getItem(KLUCZ) ?? "null");
    const wiek = Date.now() - Date.parse(zapis?.data);
    const aktualny = wiek >= 0 && wiek < DNI_ZGODY * DZIEN && zapis?.narzedzia === narzedziaStatystyk;
    if ((zapis?.wybor === "tak" || zapis?.wybor === "nie") && aktualny) {
      return zapis.wybor;
    }
    localStorage.removeItem(KLUCZ);
  } catch {}
  return null;
}

export function zapiszWybor(wybor: Wybor) {
  try {
    localStorage.setItem(KLUCZ, JSON.stringify({ wybor, data: new Date().toISOString(), narzedzia: narzedziaStatystyk }));
  } catch {}
}

let wlaczone = false;

export function wlaczStatystyki() {
  // W trybie deweloperskim nic nie wysyła.
  if (wlaczone || process.env.NODE_ENV !== "production") return;
  wlaczone = true;

  if (pomiar.google) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      // Google wymaga tu obiektu arguments, zwykła tablica nie działa.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", pomiar.google, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: DNI_ZGODY * 86_400,
      cookie_update: false,
    });
    dodajSkrypt(`https://www.googletagmanager.com/gtag/js?id=${pomiar.google}`);
  }
  if (pomiar.cloudflare) {
    dodajSkrypt("https://static.cloudflareinsights.com/beacon.min.js", pomiar.cloudflare);
  }
}

// Skrypt Cloudflare jest modułem i token odczytuje tylko z atrybutu data-cf-beacon.
function dodajSkrypt(src: string, tokenCloudflare = "") {
  const skrypt = document.createElement("script");
  if (tokenCloudflare) {
    skrypt.type = "module";
    skrypt.dataset.cfBeacon = JSON.stringify({ token: tokenCloudflare });
  }
  skrypt.async = true;
  skrypt.src = src;
  document.head.append(skrypt);
}

function usunCookiesGoogle() {
  const domena = location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const nazwa = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(nazwa)) continue;
    for (const gdzie of ["", `; domain=${domena}`, `; domain=.${domena}`]) {
      document.cookie = `${nazwa}=; path=/; max-age=0${gdzie}`;
    }
  }
}

// Wczytanych skryptów nie da się usunąć z otwartej strony, dlatego odświeża ją po wycofaniu zgody.
export function wylaczStatystyki() {
  // Blokada tylko przy działającym skrypcie: ustawiona wcześniej zatrzymałaby pomiar po późniejszej zgodzie.
  if (wlaczone && pomiar.google) {
    (window as unknown as Record<string, unknown>)[`ga-disable-${pomiar.google}`] = true;
  }
  usunCookiesGoogle();
  if (wlaczone) location.reload();
}

// Zdarzenia bez danych osobowych i bez rodzaju sprawy. Bez zgody nic się nie dzieje.
export function zdarzenie(nazwa: "generate_lead" | "klik_telefon" | "klik_email") {
  window.gtag?.("event", nazwa);
}

export const OTWORZ_ZGODE = "zgoda:otworz";
