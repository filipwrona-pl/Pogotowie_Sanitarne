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

export async function POST(request: Request) {
  const dane = await request.formData();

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
  });

  return Response.json({ ok: odp.ok }, { status: odp.ok ? 200 : 502 });
}
