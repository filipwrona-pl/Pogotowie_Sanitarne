import { dezynsekcja } from "@/podstrony/dezynsekcja/dane";
import { Dezynsekcja } from "@/podstrony/dezynsekcja/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(dezynsekcja);

export default function Strona() {
  return (
    <Szkielet p={dezynsekcja}>
      <Dezynsekcja />
    </Szkielet>
  );
}
