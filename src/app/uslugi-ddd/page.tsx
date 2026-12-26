import { uslugiDdd } from "@/podstrony/uslugi-ddd/dane";
import { UslugiDdd } from "@/podstrony/uslugi-ddd/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(uslugiDdd);

export default function Strona() {
  return (
    <Szkielet p={uslugiDdd}>
      <UslugiDdd />
    </Szkielet>
  );
}
