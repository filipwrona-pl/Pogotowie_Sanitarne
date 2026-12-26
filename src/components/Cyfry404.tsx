const CZTERY = "M422 0V164H27V274L401 700H559V279H645V164H559V0ZM187 279H422V546Z";
const ZERO =
  "M342 -11Q251 -11 181.5 34.5Q112 80 73.5 161.5Q35 243 35 350Q35 458 73.5 539.0Q112 620 181.5 665.5Q251 711 342 711Q434 711 503.5 665.5Q573 620 611.5 539.0Q650 458 650 350Q650 243 611.5 161.5Q573 80 503.5 34.5Q434 -11 342 -11ZM342 108Q396 108 435.0 137.5Q474 167 495.0 221.5Q516 276 516 350Q516 425 495.0 479.0Q474 533 435.0 562.5Q396 592 342 592Q289 592 250.0 562.5Q211 533 190.0 479.0Q169 425 169 350Q169 276 190.0 221.5Q211 167 250.0 137.5Q289 108 342 108Z";

// Kształty cyfr z kroju nagłówków (Red Hat Display 800) i ich miejsca w rzędzie.
const cyfry = [
  { d: CZTERY, x: -27 },
  { d: ZERO, x: 618 },
  { d: CZTERY, x: 1276 },
];

// Ozdobny numer błędu; treść strony jest w nagłówku obok.
export function Cyfry404() {
  return (
    <svg viewBox="0 -11 1921 722" className="cyfry-404" fill="currentColor" aria-hidden="true">
      {cyfry.map((c) => (
        <g key={c.x}>
          <path transform={`matrix(1 0 0 -1 ${c.x} 700)`} d={c.d} />
        </g>
      ))}
    </svg>
  );
}
