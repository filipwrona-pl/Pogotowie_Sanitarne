// Cyfry numeru bez kierunkowego Polski (+48, 0048 albo samo 48 przed dziewięcioma cyframi).
function cyfryNumeru(wpis: string) {
  const cyfry = wpis.replace(/\D/g, "");
  if (cyfry.startsWith("0048")) return cyfry.slice(4);
  if (cyfry.startsWith("48") && (/^\D*\+/.test(wpis) || cyfry.length > 9)) return cyfry.slice(2);
  return cyfry;
}

// Numery zagraniczne mają najwyżej 15 cyfr.
export function pelnyNumer(wpis: string) {
  const ile = cyfryNumeru(wpis).length;
  return ile >= 9 && ile <= 15;
}

// Liczba cyfr polskiego numeru, jeśli jest inna niż 9. Numer z obcym kierunkowym (+ albo 00) nie jest sprawdzany.
export function zlaLiczbaCyfr(wpis: string) {
  const obcy = /^\D*(\+|00)/.test(wpis) && !/^\D*(\+|00)\s*48/.test(wpis);
  const ile = cyfryNumeru(wpis).length;
  return obcy || !pelnyNumer(wpis) || ile === 9 ? 0 : ile;
}

export const pelnyEmail = (wpis: string) => /^[^\s@,;:<>()"]+@[^\s@,;:<>()"]+\.[^\s@,;:<>()"]+$/.test(wpis);
