import s from "./style.module.css";

// Sylwetki gołębia. Kolory przez zmienne --cialo, --skrzydlo, --szyja i --pasek.
export const Stoi = () => (
  <>
    <path className={s.nogi} d="M59 82V96M59 96l8 1M59 96l-5 1M67 81V96M67 96l8 1" />
    <path
      className={s.cialo}
      d="M94 19C92 12 87 9 82 9C75 9 70 13 69 21C67 30 60 36 50 42C36 50 20 60 3 74L1 79L12 80C22 78 32 76 40 78C47 83 58 86 68 84C85 80 95 68 94 53C94 44 90 38 90 31C90 28 93 26 94 24Z"
    />
    <path className={s.szyja} d="M69 21C67 30 62 35 55 39C66 47 83 48 93.300 45C92 39 90 36 90 31C83 34 74 31 69 21Z" />
    <path className={s.skrzydlo} d="M93.500 18L102 22L93.500 24Z" />
    <path className={s.skrzydlo} d="M80 47C70 41 56 43 45 50C33 58 20 67 5 76C20 77 38 76 53 72C70 67 82 59 80 47Z" />
    <path className={s.pasek} d="M50 53C52 60 51 66 46 73M39 60C41 65 40 70 36 74.500" />
    <circle className={s.oko} cx="85" cy="17.500" r="1.800" />
  </>
);
