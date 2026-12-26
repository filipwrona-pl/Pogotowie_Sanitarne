import { dezynfekcja } from "@/podstrony/dezynfekcja/dane";
import { Dezynfekcja } from "@/podstrony/dezynfekcja/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(dezynfekcja);

export default function Strona() {
  return (
    <Szkielet p={dezynfekcja}>
      <Dezynfekcja />
    </Szkielet>
  );
}
