# Pogotowie Sanitarne

Strona internetowa pogotowiesanitarne.pl.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.

## Uruchomienie

Wymagany Node.js 22.19 lub nowszy.

```bash
npm install
npm run dev
```

Strona działa pod adresem http://localhost:3000.

| Polecenie | Działanie |
|---|---|
| `npm run dev` | serwer deweloperski |
| `npm run build` | wersja produkcyjna i zmniejszone zdjęcia |
| `npm start` | uruchomienie wersji produkcyjnej |
| `npm run lint` | kontrola kodu |
| `npm run cf:build` | wersja na Cloudflare Workers |
| `npm run cf:preview` | podgląd tej wersji na http://localhost:8787 |
| `npm run cf:deploy` | wdrożenie na Cloudflare |

## Statystyki

Identyfikatory Google Analytics, Cloudflare Web Analytics i Search Console wpisuje się w `src/lib/pomiar.ts`. Skrypty uruchamiają się dopiero po zgodzie, a puste pole wyłącza narzędzie.

## Zmienne środowiskowe

Formularz wysyła zgłoszenia przez Resend. Lokalnie zmienne wpisuje się w pliku `.env.local`.

| Zmienna | Opis |
|---|---|
| `RESEND_API_KEY` | klucz API, wymagany na produkcji |
| `WYCENA_OD` | nadawca, domyślnie `Strona <formularz@pogotowiesanitarne.pl>` |
| `ZA_CLOUDFLARE` | `1`, gdy strona działa za Cloudflare (limity zgłoszeń); ustawiona w `wrangler.jsonc` |
| `WYCENA_DO` | odbiorca, domyślnie `biuro@pogotowiesanitarne.pl` |

Bez klucza zgłoszenie trafia lokalnie do logu serwera, a na produkcji formularz zwraca błąd 503.

## Cloudflare

Strona działa na Cloudflare Workers przez adapter OpenNext. Ustawienia są w `wrangler.jsonc`.
W Workers Builds: polecenie budowania `npm run cf:build`, wdrożenia `npm run cf:deploy`.
Klucz `RESEND_API_KEY` dodaje się w panelu jako sekret Workera, a lokalnie w pliku `.dev.vars`.

## Bezpieczeństwo

`npm run build` zapisuje skróty skryptów każdej strony w `cloudflare/skroty-skryptow.json` (plik poza repozytorium), a Worker wstawia je do nagłówka Content-Security-Policy (`cloudflare/naglowki.mjs`). Nowy zewnętrzny skrypt trzeba dopisać w `next.config.ts`. Formularz przyjmuje zgłoszenia tylko z własnej strony i ma limity liczone na serwerze.

## Struktura

| Ścieżka | Zawartość |
|---|---|
| `cloudflare/worker.mjs` | wejście Workera i licznik zgłoszeń z formularza |
| `src/app` | strona główna, style globalne, API formularza |
| `src/components` | sekcje i elementy strony |
| `src/lib/dane.ts` | dane firmy, usługi, miasta, realizacje, opinie, FAQ |
| `src/zdjecia` | zdjęcia i grafiki |
