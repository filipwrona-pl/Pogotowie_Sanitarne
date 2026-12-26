import { Fragment } from "react";

// Zdanie z linkami do czterech głównych usług i czterech miast.
const uslugi = [
  ["po zgonie", "/sprzatanie-po-zgonie"],
  ["po zalaniu", "/sprzatanie-po-zalaniu"],
  ["po pożarze", "/sprzatanie-po-pozarze"],
  ["z ubezpieczenia", "/sprzatanie-z-ubezpieczenia"],
];
const miasta = [
  ["Gliwic", "/gliwice"],
  ["Katowic", "/katowice"],
  ["Wrocławia", "/wroclaw"],
  ["Zakopanego", "/zakopane"],
];

function Lista({ pozycje }: { pozycje: string[][] }) {
  return pozycje.map(([nazwa, href], i) => (
    <Fragment key={href}>
      {i > 0 && (i === pozycje.length - 1 ? " i\u00a0" : ", ")}
      <a href={href} className="font-semibold whitespace-nowrap underline decoration-1 underline-offset-4 hover:decoration-2">
        {nazwa}
      </a>
    </Fragment>
  ));
}

export function LinkiLokalne({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      Sprzątamy <Lista pozycje={uslugi} />. Przyjeżdżamy do <Lista pozycje={miasta} /> oraz do miejscowości
      w&nbsp;okolicy.
    </p>
  );
}
