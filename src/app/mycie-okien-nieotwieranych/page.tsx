import { mycieOkienNieotwieranych } from "@/podstrony/mycie-okien-nieotwieranych/dane";
import { MycieOkienNieotwieranych } from "@/podstrony/mycie-okien-nieotwieranych/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(mycieOkienNieotwieranych);

export default function Strona() {
  return (
    <Szkielet p={mycieOkienNieotwieranych}>
      <MycieOkienNieotwieranych />
    </Szkielet>
  );
}
