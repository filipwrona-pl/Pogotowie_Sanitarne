const wyliczenie = (l: string[]) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} i\u00a0${l.at(-1)}`);

export function zdanie(miejsca: { biernik: string; rzeczy: string[] }[]) {
  if (!miejsca.length) return "Zaznacz choć jedno miejsce, a tutaj pojawi się gotowe zdanie.";
  const rzeczy = miejsca.flatMap((m) => (miejsca.length > 3 ? m.rzeczy.slice(0, 1) : m.rzeczy));
  return `„Dzień dobry, mam do opróżnienia ${wyliczenie(miejsca.map((m) => m.biernik))}. Są tam między innymi ${wyliczenie(rzeczy)}.”`;
}
