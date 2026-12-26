// Terminy prac w kolejnych miesiącach. Zgodne z podstronami usług: rynny marzec–kwiecień i listopad–początek
// grudnia, gniazda innych ptaków od 16 października do końca lutego, okna bez mrozu, graffiti od razu.
export const MIESIACE = [
  "Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec",
  "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień",
];

export type Termin = { kiedy: string; opis: string; teraz: boolean };
export type Praca = { slug: string; termin: (m: number) => Termin };

const miedzy = (m: number, od: number, doM: number) => m >= od && m <= doM;

// Miesiące od 1 do 12.
export const PRACE: Praca[] = [
  {
    slug: "odsniezanie-dachow",
    termin: (m) => {
      if (m === 3) return { teraz: true, kiedy: "teraz", opis: "W odwilż lecą z dachu sople i resztki śniegu. Odgrodź przejście pod okapem." };
      if (m <= 2 || m === 12) return { teraz: true, kiedy: "teraz", opis: "Zleć przed odwilżą i deszczem, bo mokry śnieg jest dużo cięższy." };
      if (m >= 10) return { teraz: false, kiedy: "od pierwszego śniegu", opis: "Sprawdź przed zimą, którędy wchodzi się na dach i gdzie można zrzucić śnieg." };
      return { teraz: false, kiedy: "zimą", opis: "Do zimy nie musisz tu nic robić." };
    },
  },
  {
    slug: "czyszczenie-rynien",
    termin: (m) => {
      if (miedzy(m, 3, 4)) return { teraz: true, kiedy: "teraz", opis: "Po zimie zostały w nich piasek i gałązki." };
      if (m === 11) return { teraz: true, kiedy: "teraz", opis: "Drzewa są już gołe, więc liście wybierzemy za jednym razem." };
      if (m === 12) return { teraz: true, kiedy: "początek grudnia", opis: "Zdąż przed mrozem. Rynny pełnej lodu się nie czyści." };
      if (m === 10) return { teraz: false, kiedy: "w listopadzie", opis: "Liście jeszcze spadają. Umów termin, a przyjedziemy, gdy skończą." };
      if (m <= 2) return { teraz: false, kiedy: "w marcu", opis: "Lodu nie rozbijaj. Poczekaj, aż rynna odmarznie." };
      return { teraz: false, kiedy: "w listopadzie", opis: "Dzwoń wcześniej, jeśli w deszcz woda leje się po ścianie." };
    },
  },
  {
    slug: "zabezpieczenie-przed-ptactwem",
    termin: (m) => {
      if (m === 10) return { teraz: true, kiedy: "od 16 października", opis: "Od tego dnia można zwykle usuwać także gniazda innych ptaków." };
      if (m >= 11 || m <= 2) return { teraz: true, kiedy: "teraz", opis: "Do końca lutego można zwykle usunąć także gniazda innych ptaków." };
      return { teraz: true, kiedy: "cały rok", opis: "Siatkę założymy, jeśli w gnieździe nie ma jaj ani piskląt. Z gniazdami innych ptaków poczekaj do 16 października." };
    },
  },
  {
    slug: "mycie-okien-nieotwieranych",
    termin: (m) => {
      if (m === 4) return { teraz: true, kiedy: "teraz", opis: "Mrozy mijają, można zmyć brud po zimie." };
      if (miedzy(m, 5, 9)) return { teraz: true, kiedy: "teraz", opis: "Najlepszy jest pochmurny dzień bez wiatru. W słońcu zostają smugi." };
      if (m === 10) return { teraz: true, kiedy: "teraz", opis: "Dobry termin przed zimą, póki nie ma mrozu." };
      return { teraz: false, kiedy: "w dzień bez mrozu", opis: "Na mrozie woda zamarza na szybie." };
    },
  },
  {
    slug: "usuwanie-graffiti",
    termin: () => ({ teraz: true, kiedy: "od razu", opis: "Tu pora roku ma mniejsze znaczenie. Świeża farba schodzi łatwiej." }),
  },
];
