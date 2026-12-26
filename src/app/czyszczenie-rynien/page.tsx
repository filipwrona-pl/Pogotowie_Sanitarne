import { czyszczenieRynien } from "@/podstrony/czyszczenie-rynien/dane";
import { CzyszczenieRynien } from "@/podstrony/czyszczenie-rynien/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(czyszczenieRynien);

export default function Strona() {
  return (
    <Szkielet p={czyszczenieRynien}>
      <CzyszczenieRynien />
    </Szkielet>
  );
}
