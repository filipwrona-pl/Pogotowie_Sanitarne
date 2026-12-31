import Image from "@/components/Zdjecie";
import { KontaktHero } from "@/components/KontaktHero";
import { zeZnacznikami } from "@/components/artykuly/Czesci";
import { bezSierot } from "@/lib/tekst";
import dezynfekcja from "@/zdjecia/dezynfekcja-mieszkania.jpg";
import { Okruszki, PytaniaPodstrony } from "../Czesci";
import { MiastaGrupy, OpiniaHero, WiecejOUsludze } from "../CzesciGrup";
import { sprzataniePoPozarze as p } from "./dane";
import { miasta, opiniaNaStart, wiecej } from "./tresc";
import { Pokoj } from "./Pokoj";
import { PokojWSadzy } from "./PokojWSadzy";
import styl from "./style.module.css";

const PORADNIK = "/blog/mieszkanie-po-pozarze-od-czego-zaczac";

const rzeczy = [
  ["Ubrania i pościel", "Nie pierz ich od razu, bo woda wciśnie sadzę w materiał. Włóż je do worków.", "To, co nie jest nadpalone, często da się uratować praniem."],
  ["Kanapa i materac", "Nie siadaj na nich i nie szczotkuj. Szczotka wciera pył głębiej.", "Jeśli zapach zostaje, możemy je wynieść i wywieźć."],
  ["Szafki i stoły", "Nie przestawiaj ich i nie otwieraj szuflad bez potrzeby.", "Usuwamy sadzę z wierzchu, z tyłu i ze środka."],
  ["Spalone rzeczy", "Zrób zdjęcia i zapytaj ubezpieczyciela, czy można je wynieść.", "Zabieramy je z mieszkania i wywozimy."],
];

// Pasma rozmazanej sadzy: początek i koniec każdego, w tysięcznych szerokości.
const SMUGI = [
  [22, 902], [9, 938], [4, 921], [12, 966], [2, 949], [7, 912], [0, 978], [5, 990], [3, 931], [9, 957], [1, 1000], [6, 943],
  [0, 919], [8, 984], [3, 962], [5, 925], [2, 971], [10, 994], [4, 936], [0, 953], [7, 915], [3, 975], [11, 941], [18, 907],
];

export function SprzataniePoPozarze() {
  return (
    <>
      <section aria-labelledby="h1" data-bez-pojaw className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="hero-kolej overflow-clip rounded-2xl bg-czern text-white">
          <div className="wrap hero-rozpusc grid gap-x-12 gap-y-5 pt-4 pb-8 sm:gap-y-7 sm:pt-10 sm:pb-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:pt-12 xl:items-end xl:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <Okruszki slug="sprzatanie-po-pozarze" nazwa={p.nazwa} className="text-na-czarnym [&_a]:text-white" />
              <h1 id="h1" className="mt-1 text-[clamp(36px,10.3vw,46px)] leading-[1.06] sm:mt-3 sm:text-[52px] lg:text-[44px] xl:text-[64px] xl:leading-[1.03]">
                {bezSierot(p.h1)}
              </h1>
              <p className="mt-4 max-w-[560px] sm:text-lg text-na-czarnym sm:mt-5 xl:text-[22px] xl:leading-normal">
                {bezSierot("Usuwamy sadzę i zapach spalenizny, a spalone rzeczy wywozimy. Po pożarze sprzątamy też pokoje, do których doszedł tylko dym.")}
              </p>
            </div>
            <div className="hero-rozpusc">
              <KontaktHero ciemne className="max-sm:mt-5" />
              <OpiniaHero o={opiniaNaStart} ciemne className="lg:max-w-[440px] mt-5 border-t border-white/20 pt-5 sm:mt-6 sm:pt-6" />
            </div>
          </div>
          <PokojWSadzy pokoj={<Pokoj />} />
        </div>
      </section>

      <section aria-labelledby="wejscie-h2" className="jasna py-11 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[920px] px-5 md:px-8">
          <h2 id="wejscie-h2" className="naglowek-sekcji">
            {bezSierot("Kiedy można zacząć sprzątanie po pożarze?")}
          </h2>
          <p className="mt-6 text-[22px] leading-normal lg:mt-8 lg:text-[28px]">
            {bezSierot("Do środka wchodzi się dopiero za zgodą straży pożarnej. Prąd sprawdza elektryk, gaz gazownik. Gdy w mieszkaniu znów pojawi się dym albo żar, wyjdź i dzwoń pod 112.")}
          </p>
          <p className={`mt-5 text-lg text-tekst-2 linki-tekst`}>
            {zeZnacznikami(`Co zrobić w pierwszych godzinach, opisujemy w poradniku [Mieszkanie po pożarze: od czego zacząć](${PORADNIK}).`)}
          </p>
        </div>
      </section>

      <section aria-labelledby="pasma-h2" className="px-3 sm:px-4">
        <div className={styl.pasma}>
          <div className={styl.pasmo}>
            <h2 id="pasma-h2" className="naglowek-sekcji max-w-[760px]">
              {bezSierot("Sadza po pożarze brudzi też inne pokoje")}
            </h2>
            <div className="mt-8 grid gap-x-16 gap-y-3 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pr-16">
              <h3 className="text-[28px] leading-[1.1] lg:text-[44px]">{bezSierot("Pokój, w którym się paliło")}</h3>
              <p className="text-lg text-na-zielonym lg:text-[22px] lg:leading-normal">
                {bezSierot("Tu pracy jest najwięcej. Wynosimy spalone rzeczy i usuwamy sadzę z sufitu, ścian, podłogi i mebli. Jeśli zapach nie schodzi, na końcu ozonujemy pokój.")}
              </p>
            </div>
          </div>
          <div className={styl.pasmo}>
            <div className="grid gap-x-12 gap-y-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <h3 className="text-[28px] leading-[1.1] lg:text-[36px]">Pokoje obok</h3>
              <p className="text-lg">
                {bezSierot("Ogień tu nie doszedł, a na ścianach i drzwiach i tak jest szary nalot. Czyścimy je i sprawdzamy szafy, szuflady oraz kratki. Zapach często siedzi właśnie tam.")}
              </p>
            </div>
          </div>
          <div className={styl.pasmo}>
            <h3 className="text-[22px] leading-tight lg:text-[28px]">Klatka schodowa po&nbsp;pożarze</h3>
            <p className="mt-2 max-w-[600px] text-lg text-tekst-2">
              {bezSierot("Dym wychodzi przez otwarte drzwi i brudzi sufit nad schodami. O sprzątanie części wspólnej pytaj zarządcę budynku.")}
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Dlaczego nie wycierać sadzy na mokro" className="jasna overflow-clip pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-36 lg:pb-28">
        <div className="wrap">
          <p className={styl.zdanie}>
            Nie wycieraj sadzy{" "}
            <span className={styl.rozmazane}>
              <svg aria-hidden="true" viewBox="0 0 1000 120" preserveAspectRatio="none" className={styl.smuga} fill="currentColor">
                <rect x="22" y="1" width="880" height="119" />
                {SMUGI.map(([x1, x2], i) => (
                  <rect key={i} x={x1} y={i * 5} width={x2 - x1} height="6.5" rx="3" />
                ))}
              </svg>
              mokrą szmatką.
            </span>
          </p>
          <p className={`mt-8 max-w-[600px] text-lg text-tekst-2 lg:mt-12 lg:ml-auto lg:text-[22px] lg:leading-normal linki-tekst`}>
            {zeZnacznikami(`Sadza po meblach i plastiku jest tłusta. Z wodą zmienia się w maź, która wchodzi w farbę i zostawia smugi. Zostaw ściany do naszego przyjazdu albo zobacz, [jak zebrać mały osad na sucho](${PORADNIK}#sadza).`)}
          </p>
        </div>
      </section>

      <section aria-labelledby="rzeczy-h2" className="px-3 sm:px-4">
        <div className="rounded-2xl wyspa-czern py-11 sm:py-20 lg:py-24">
          <div className="wrap">
            <h2 id="rzeczy-h2" className="naglowek-sekcji">
              {bezSierot("Co zrobić z meblami i ubraniami po pożarze?")}
            </h2>
            <table className={`${styl.rzeczy} mt-6 text-lg md:mt-6`}>
              <thead>
                <tr>
                  <td />
                  <th scope="col" className="font-semibold">
                    Zanim przyjedziemy
                  </th>
                  <th scope="col" className="font-semibold text-zielony-ciemny">
                    Potem
                  </th>
                </tr>
              </thead>
              <tbody>
                {rzeczy.map(([co, przed, potem]) => (
                  <tr key={co}>
                    <th scope="row" className="font-display text-[22px] leading-tight font-extrabold tracking-tight md:w-[27%] lg:text-[28px]">
                      {bezSierot(co)}
                    </th>
                    <td className="text-tekst-2">{bezSierot(przed)}</td>
                    <td className="md:w-[35%]">
                      <strong className="font-semibold md:hidden">Potem: </strong>
                      {bezSierot(potem)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <WiecejOUsludze {...wiecej} />

      <section aria-labelledby="szkoda-h2" className="jasna pt-11 sm:pt-20 lg:pt-28 pb-16 sm:pb-24 lg:pb-32">
        <div className="wrap grid items-center gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
          <Image
            src={dezynfekcja}
            alt="Pracownik w kombinezonie ochronnym z zamgławiaczem w salonie"
            sizes="(min-width: 1280px) 549px, (min-width: 1024px) 45vw, 95vw"
            placeholder="blur"
            className="aspect-[3/2] w-full rounded-xl object-cover"
          />
          <div className="linki-tekst">
            <h2 id="szkoda-h2" className="naglowek-sekcji">
              {bezSierot("Sprzątanie po pożarze z ubezpieczenia")}
            </h2>
            <p className="mt-6 text-lg">
              {zeZnacznikami("Zgłoś pożar ubezpieczycielowi i poczekaj na zgodę na sprzątanie. Gdy ją dostaniesz, zadzwoń i ustalimy, od którego pokoju zacząć. Więcej piszemy na stronie [sprzątanie z ubezpieczenia](/sprzatanie-z-ubezpieczenia).")}
            </p>
            <p className="mt-4 text-lg">
              {bezSierot("Cena zależy od tego, w ilu pokojach jest sadza, co się spaliło, które to piętro i czy w mieszkaniu jest prąd oraz woda.")}
            </p>
            <p className="mt-4 text-lg text-tekst-2">
              {zeZnacznikami("Gdy mieszkanie zalała woda z gaszenia, pomagamy też w [sprzątaniu po zalaniu](/sprzatanie-po-zalaniu). Jeśli w pożarze ktoś zginął, zajmujemy się [sprzątaniem po zgonie](/sprzatanie-po-zgonie).")}
            </p>
          </div>
        </div>
      </section>

      <MiastaGrupy {...miasta} />

      <PytaniaPodstrony p={p} linia={false} />
    </>
  );
}
