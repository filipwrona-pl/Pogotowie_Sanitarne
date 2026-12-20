// Ostatnie wysłane zgłoszenie dla strony z podziękowaniem. Tylko w pamięci karty przeglądarki:
// danych nie ma w adresie ani w pamięci trwałej, a po odświeżeniu strony znikają.
export type Wyslane = {
  sprawa: string;
  miejscowosc: string;
  telefon: string;
  oddzwonimy: string;
};

let ostatnie: Wyslane | null = null;

export function zapamietajZgloszenie(z: Wyslane) {
  ostatnie = z;
}

export function ostatnieZgloszenie() {
  return ostatnie;
}
