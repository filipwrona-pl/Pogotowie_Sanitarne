import s from "./style.module.css";

// Trzy domy z dachami w stylu zakopiańskim: stromy dach z naczółkiem, wysunięty okap, pazdur na szczycie, kamienna podmurówka.
// Rysunek stoi na linii y = 0, w górę wartości ujemne.

function Szczytowy() {
  return (
    <g>
      <path className="plaszczyzna" d="M-46 0V-52L-66 -46L0 -140L66 -46L46 -52V0Z" />
      {/* połać i okap */}
      <path d="M-66 -46Q-54 -56 -44 -70L0 -140L44 -70Q54 -56 66 -46M-58 -44Q-48 -54 -38 -68L0 -128L38 -68Q48 -54 58 -44M-66 -46L-58 -44M66 -46L58 -44" />
      <path d="M0 -140V-154M-4 -148H4" />
      {/* ściany, podmurówka, belki */}
      <path d="M-46 -57V0M46 -57V0M-46 -14H46M-38 -68H38" />
      <g className="belki">
        <path d="M-46 -23H-28M-46 -32H-28M-46 -41H-28M-46 -50H-28M28 -23H46M28 -32H46M28 -41H46M28 -50H46M-10 -23H10M-10 -32H10M-10 -41H10M-10 -50H10" />
        <path d="M-24 -90V-68M-16 -102V-68M16 -102V-68M24 -90V-68M0 -126V-104M-8 -114V-100M8 -114V-100" />
      </g>
      <path d="M-26 -50H-12V-24H-26ZM-19 -50V-24M12 -50H26V-24H12ZM19 -50V-24M-10 -76V-90Q0 -102 10 -90V-76ZM0 -96V-76" />
    </g>
  );
}

function Kalenicowy() {
  return (
    <g>
      <path className="plaszczyzna" d="M-84 0V-44L-102 -38L-62 -104H62L102 -38L84 -44V0Z" />
      {/* komin i dach z naczółkami */}
      <path d="M36 -104V-124H50V-104M33 -124H53" />
      <path d="M-102 -38Q-90 -46 -82 -58L-62 -104H62L82 -58Q90 -46 102 -38ZM-62 -104V-114M62 -104V-114" />
      <path d="M-84 -38V0M84 -38V0M-84 -13H84" />
      <g className="belki">
        <path d="M-84 -21H-64M-84 -29H-64M-40 -21H-12M-40 -29H-12M12 -21H40M12 -29H40M64 -21H84M64 -29H84" />
        <path d="M-88 -52H-32M-81 -64H-30M-75 -76H-24M-70 -88H-12M88 -52H32M81 -64H30M75 -76H24M70 -88H12" />
      </g>
      {/* wygląd w połaci */}
      <path className="plaszczyzna" d="M-26 -52V-66L0 -100L26 -66V-52Z" />
      <path d="M-34 -58Q-28 -62 -24 -68L0 -100L24 -68Q28 -62 34 -58M-22 -66V-46H22V-66M0 -100V-109M-9 -50V-68H9V-50ZM0 -68V-50" />
      <path d="M-60 -34H-44V-17H-60ZM-52 -34V-17M44 -34H60V-17H44ZM52 -34V-17M-8 0V-32H8V0" />
    </g>
  );
}

function Swierk({ x, h }: { x: number; h: number }) {
  const w = h * 0.2;
  const galezie = [0.86, 0.7, 0.54, 0.38, 0.22].map((c, i) => {
    const p = w * (0.32 + i * 0.17);
    return `M${(x - p).toFixed(1)} ${(-h * (c - 0.1)).toFixed(1)}L${x} ${(-h * c).toFixed(1)}L${(x + p).toFixed(1)} ${(-h * (c - 0.1)).toFixed(1)}`;
  });
  return <path d={`M${x} 0V${-h}${galezie.join("")}`} />;
}

export function Domy() {
  return (
    <g className={s.grupa}>
      <g className="belki">
        <Swierk x={838} h={104} />
        <Swierk x={866} h={76} />
      </g>
      {/* na telefonie kadr kończy się na drugim domu */}
      <g className={s.dalszyDom}>
        <g className="belki">
          <Swierk x={1234} h={92} />
          <Swierk x={1262} h={120} />
          <Swierk x={1290} h={70} />
        </g>
        <g transform="translate(1174 0) scale(.72)">
          <Szczytowy />
        </g>
      </g>
      <g transform="translate(1040 0) scale(.92)">
        <Kalenicowy />
      </g>
      <g transform="translate(918 0) scale(.86)">
        <Szczytowy />
      </g>
    </g>
  );
}
