import { getCloudflareContext } from "@opennextjs/cloudflare";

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

// Limity zgłoszeń: z jednego adresu IP, wspólny dla zgłoszeń bez znanego adresu
// i łączny dla wszystkich. Licznik jest w pamięci pojedynczej instancji serwera,
// dlatego na Cloudflare działają też limity wspólne dla instancji (wrangler.jsonc).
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

// Tylko nagłówki, które hosting sam nadpisuje. X-Forwarded-For i X-Real-IP
// poza Vercelem może podać nadawca, więc nie są brane pod uwagę. CF-Connecting-IP liczy się
// tylko po włączeniu ZA_CLOUDFLARE, gdy cały ruch przechodzi przez Cloudflare.
function adresIp(request: Request) {
  if (process.env.VERCEL) return request.headers.get("x-vercel-forwarded-for");
  if (process.env.ZA_CLOUDFLARE === "1") return request.headers.get("cf-connecting-ip");
  return null;
}

type Limit = { limit(opcje: { key: string }): Promise<{ success: boolean }> };

async function przekroczonyLimitCloudflare(ip: string | null) {
  if (process.env.ZA_CLOUDFLARE !== "1") return false;
  const { LIMIT_IP, LIMIT_LACZNY } = getCloudflareContext().env as unknown as Record<
    "LIMIT_IP" | "LIMIT_LACZNY",
    Limit
  >;
  if (!(await LIMIT_IP.limit({ key: ip ?? "bez-ip" })).success) return true;
  return !(await LIMIT_LACZNY.limit({ key: "razem" })).success;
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
  const zaDuzo = ip
    ? przekroczonyLimit(`ip:${ip}`, LIMIT_IP)
    : przekroczonyLimit("bez-ip", LIMIT_BEZ_IP);
  if (
    zaDuzo ||
    przekroczonyLimit("razem", LIMIT_LACZNY) ||
    (await przekroczonyLimitCloudflare(ip))
  ) {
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
