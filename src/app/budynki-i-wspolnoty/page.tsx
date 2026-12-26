import { budynkiIWspolnoty } from "@/podstrony/budynki-i-wspolnoty/dane";
import { BudynkiIWspolnoty } from "@/podstrony/budynki-i-wspolnoty/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(budynkiIWspolnoty);

export default function Strona() {
  return (
    <Szkielet p={budynkiIWspolnoty}>
      <BudynkiIWspolnoty />
    </Szkielet>
  );
}
