// Zgłoszenia z formularza kontaktowego. Wysyłka przez Resend wymaga klucza
// RESEND_API_KEY w zmiennych środowiska. Bez niego w trybie deweloperskim zgłoszenie
// trafia tylko do logu serwera, a na produkcji formularz zwraca błąd i odsyła do telefonu.

function tekst(dane: FormData, pole: string, max: number) {
  return String(dane.get(pole) ?? "").trim().slice(0, max);
}

// Pola jednowierszowe: bez znaków nowej linii, bo trafiają do tematu i nagłówków maila.
function wiersz(dane: FormData, pole: string, max: number) {
  return tekst(dane, pole, max).replace(/\s+/g, " ");
}

// Limit zgłoszeń z jednego adresu IP. Licznik jest w pamięci pojedynczej instancji serwera,
// więc limit dla całej domeny trzeba ustawić także po stronie hostingu.
const LIMIT = 5;
const OKNO_MS = 10 * 60 * 1000;
const MAX_BAJTOW = 20_000;
const zgloszeniaZIp = new Map<string, number[]>();

function przekroczonyLimit(ip: string) {
  const teraz = Date.now();
  if (zgloszeniaZIp.size > 1000) {
    for (const [klucz, czasy] of zgloszeniaZIp) {
      if (czasy.every((t) => teraz - t >= OKNO_MS)) zgloszeniaZIp.delete(klucz);
    }
  }
  const ostatnie = (zgloszeniaZIp.get(ip) ?? []).filter((t) => teraz - t < OKNO_MS);
  if (ostatnie.length >= LIMIT) return true;
  zgloszeniaZIp.set(ip, [...ostatnie, teraz]);
  return false;
}

// Tylko nagłówki, które hosting sam nadpisuje. X-Forwarded-For i X-Real-IP
// poza Vercelem może podać nadawca, więc nie są brane pod uwagę.
function adresIp(request: Request) {
  return request.headers.get(process.env.VERCEL ? "x-vercel-forwarded-for" : "cf-connecting-ip");
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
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
    imie: wiersz(dane, "imie", 120),
    telefon: wiersz(dane, "telefon", 40),
    email: wiersz(dane, "email", 200),
  };
  const bledne = [
    !zgloszenie.sytuacja && "sytuacja",
    !zgloszenie.miejscowosc && "miejscowosc",
    !zgloszenie.imie && "imie",
    zgloszenie.telefon.replace(/\D/g, "").length < 9 && "telefon",
    zgloszenie.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(zgloszenie.email) && "email",
  ].filter(Boolean);
  if (bledne.length) {
    return Response.json({ ok: false, bledne }, { status: 400 });
  }

  const ip = adresIp(request);
  if (ip && przekroczonyLimit(ip)) {
    return Response.json({ ok: false }, { status: 429 });
  }

  const klucz = process.env.RESEND_API_KEY;
  if (!klucz) {
    if (process.env.NODE_ENV === "development") {
      console.log("[wycena] zgłoszenie (bez wysyłki):", zgloszenie);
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
        `Imię i nazwisko: ${zgloszenie.imie}`,
        `Telefon: ${zgloszenie.telefon}`,
        `E-mail: ${zgloszenie.email || "nie podano"}`,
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
