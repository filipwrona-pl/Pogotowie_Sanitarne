import { getCloudflareContext } from "@opennextjs/cloudflare";
import { pelnyEmail, pelnyNumer } from "@/lib/telefon";

// Zgłoszenia z formularza kontaktowego. Wysyłka przez Resend wymaga klucza
// RESEND_API_KEY w zmiennych środowiska. Bez niego w trybie deweloperskim zgłoszenie
// trafia tylko do logu serwera, a na produkcji formularz zwraca błąd i odsyła do telefonu.

// Znaki sterujące i odwracające kierunek pisma mogłyby zafałszować treść maila.
const NIEWIDOCZNE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g;

function tekst(dane: FormData, pole: string, max: number) {
  const wartosc = dane.get(pole);
  return typeof wartosc === "string" ? wartosc.replace(NIEWIDOCZNE, "").trim().slice(0, max) : "";
}

// Pola jednowierszowe: bez znaków nowej linii, bo trafiają do tematu i nagłówków maila.
function wiersz(dane: FormData, pole: string, max: number) {
  return tekst(dane, pole, max).replace(/\s+/g, " ");
}

// Limity zgłoszeń: z jednego adresu IP, wspólny dla zgłoszeń bez znanego adresu
// i łączny dla wszystkich. Na Cloudflare liczy je wspólny licznik (cloudflare/worker.mjs),
// a lokalnie i w razie jego awarii licznik w pamięci serwera.
const LIMIT_IP = 5;
const LIMIT_BEZ_IP = 10;
const LIMIT_LACZNY = 30;
const OKNO_MS = 10 * 60 * 1000;
const MAX_BAJTOW = 20_000;
const zgloszenia = new Map<string, number[]>();

function przekroczonyLimit(klucz: string, limit: number) {
  const teraz = Date.now();
  if (zgloszenia.size > 1000) {
    for (const [k, czasy] of zgloszenia) {
      if (czasy.every((t) => teraz - t >= OKNO_MS)) zgloszenia.delete(k);
    }
  }
  const ostatnie = (zgloszenia.get(klucz) ?? []).filter((t) => teraz - t < OKNO_MS);
  if (ostatnie.length >= limit) return true;
  zgloszenia.set(klucz, [...ostatnie, teraz]);
  return false;
}

// Tylko CF-Connecting-IP i tylko za Cloudflare, który sam ustawia ten nagłówek.
// X-Forwarded-For i X-Real-IP może podać nadawca, więc nie są brane pod uwagę.
function adresIp(request: Request) {
  if (process.env.ZA_CLOUDFLARE === "1") return request.headers.get("cf-connecting-ip");
  return null;
}

// Jedno łącze IPv6 ma całą sieć /64, więc limit liczy się dla sieci, a nie dla pojedynczego adresu.
function siec(ip: string) {
  if (!ip.includes(":") || ip.includes(".")) return ip;
  const [lewa, prawa] = ip.toLowerCase().split("::");
  const grupy = (czesc?: string) => (czesc ? czesc.split(":") : []);
  const poczatek = grupy(lewa);
  const koniec = grupy(prawa);
  const zera = Array<string>(Math.max(0, 8 - poczatek.length - koniec.length)).fill("0");
  return [...poczatek, ...(prawa === undefined ? [] : zera), ...koniec]
    .slice(0, 4)
    .map((g) => g.replace(/^0+(?=.)/, ""))
    .join(":");
}

type Licznik = {
  getByName(nazwa: string): {
    przekroczony(dane: {
      ip: string;
      limit: number;
      limitLaczny: number;
      okno: number;
    }): Promise<boolean>;
  };
};

async function zaDuzoZgloszen(ip: string | null) {
  const klucz = ip ? `ip:${siec(ip)}` : "bez-ip";
  const limit = ip ? LIMIT_IP : LIMIT_BEZ_IP;
  if (process.env.ZA_CLOUDFLARE === "1") {
    try {
      const { LICZNIK_ZGLOSZEN } = getCloudflareContext().env as unknown as {
        LICZNIK_ZGLOSZEN: Licznik;
      };
      return await LICZNIK_ZGLOSZEN.getByName("formularz").przekroczony({
        ip: klucz,
        limit,
        limitLaczny: LIMIT_LACZNY,
        okno: OKNO_MS,
      });
    } catch (blad) {
      console.error("[wycena] licznik niedostępny:", blad);
    }
  }
  return przekroczonyLimit(klucz, limit) || przekroczonyLimit("razem", LIMIT_LACZNY);
}

// Formularz wysyła tylko nasza strona. Sec-Fetch-Site i Origin ustawia przeglądarka.
function zObcejStrony(request: Request) {
  const skad = request.headers.get("sec-fetch-site");
  if (skad && skad !== "same-origin") return true;
  const origin = request.headers.get("origin");
  if (!origin) return false;
  return !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host");
}

export async function POST(request: Request) {
  if (zObcejStrony(request)) {
    return Response.json({ ok: false }, { status: 403 });
  }
  const rozmiar = Number(request.headers.get("content-length"));
  if (!rozmiar || rozmiar > MAX_BAJTOW) {
    return Response.json({ ok: false }, { status: 413 });
  }

  let dane: FormData;
  try {
    dane = await request.formData();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  if (tekst(dane, "firma_www", 200)) return Response.json({ ok: true });

  const zgloszenie = {
    sytuacja: wiersz(dane, "sytuacja", 120),
    miejscowosc: wiersz(dane, "miejscowosc", 120),
    opis: tekst(dane, "opis", 2000),
    imie: wiersz(dane, "imie", 60),
    nazwisko: wiersz(dane, "nazwisko", 80),
    telefon: wiersz(dane, "telefon", 40),
    email: wiersz(dane, "email", 200),
  };
  const bledne = [
    !zgloszenie.sytuacja && "sytuacja",
    !zgloszenie.miejscowosc && "miejscowosc",
    !zgloszenie.imie && "imie",
    !zgloszenie.nazwisko && "nazwisko",
    !pelnyNumer(zgloszenie.telefon) && "telefon",
    zgloszenie.email && !pelnyEmail(zgloszenie.email) && "email",
  ].filter(Boolean);
  if (bledne.length) {
    return Response.json({ ok: false, bledne }, { status: 400 });
  }

  if (await zaDuzoZgloszen(adresIp(request))) {
    return Response.json({ ok: false }, { status: 429 });
  }

  const strona = wiersz(dane, "strona", 120);
  const skad = /^\/[a-z0-9/-]*$/.test(strona) ? strona : "nieznana";

  const klucz = process.env.RESEND_API_KEY;
  if (!klucz) {
    if (process.env.NODE_ENV === "development") {
      console.log("[wycena] zgłoszenie (bez wysyłki):", zgloszenie, skad);
      return Response.json({ ok: true, tryb: "dev" });
    }
    return Response.json({ ok: false }, { status: 503 });
  }

  const odp = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(10_000),
    headers: { Authorization: `Bearer ${klucz}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.WYCENA_OD ?? "Strona <formularz@pogotowiesanitarne.pl>",
      to: [process.env.WYCENA_DO ?? "biuro@pogotowiesanitarne.pl"],
      ...(zgloszenie.email ? { reply_to: zgloszenie.email } : {}),
      subject: `Zgłoszenie ze strony: ${zgloszenie.sytuacja}, ${zgloszenie.miejscowosc}`,
      text: [
        `Sprawa: ${zgloszenie.sytuacja}`,
        `Miejscowość: ${zgloszenie.miejscowosc}`,
        `Imię: ${zgloszenie.imie}`,
        `Nazwisko: ${zgloszenie.nazwisko}`,
        `Telefon: ${zgloszenie.telefon}`,
        `E-mail: ${zgloszenie.email || "nie podano"}`,
        `Strona z formularzem: ${skad === "/" ? "strona główna" : skad}`,
        "",
        zgloszenie.opis || "Bez dodatkowego opisu.",
      ].join("\n"),
    }),
  }).catch(() => null);

  if (!odp?.ok) {
    console.error("[wycena] wysyłka nieudana:", odp?.status ?? "brak odpowiedzi");
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
