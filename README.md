# Pogotowie Sanitarne

Strona internetowa pogotowiesanitarne.pl.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.

## Uruchomienie

Wymagany Node.js 20.9.0 lub nowszy.

```bash
npm install
npm run dev
```

Strona działa pod adresem http://localhost:3000.

| Polecenie | Działanie |
|---|---|
| `npm run dev` | serwer deweloperski |
| `npm run build` | wersja produkcyjna |
| `npm start` | uruchomienie wersji produkcyjnej |
| `npm run lint` | kontrola kodu |

## Zmienne środowiskowe

Formularz wysyła zgłoszenia przez Resend. Lokalnie zmienne wpisuje się w pliku `.env.local`.

| Zmienna | Opis |
|---|---|
| `RESEND_API_KEY` | klucz API, wymagany na produkcji |
| `WYCENA_OD` | nadawca, domyślnie `Strona <formularz@pogotowiesanitarne.pl>` |
| `ZA_CLOUDFLARE` | `1`, gdy strona działa za Cloudflare (limit zgłoszeń liczony wtedy z adresu IP) |
| `WYCENA_DO` | odbiorca, domyślnie `biuro@pogotowiesanitarne.pl` |

Bez klucza zgłoszenie trafia lokalnie do logu serwera, a na produkcji formularz zwraca błąd 503.

## Struktura

| Ścieżka | Zawartość |
|---|---|
| `src/app` | strona główna, style globalne, API formularza |
| `src/components` | sekcje i elementy strony |
| `src/lib/dane.ts` | dane firmy, usługi, miasta, realizacje, opinie, FAQ |
| `src/zdjecia` | zdjęcia i grafiki |
