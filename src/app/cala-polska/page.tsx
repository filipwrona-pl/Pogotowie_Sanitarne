import { calaPolska } from "@/podstrony/cala-polska/dane";
import { CalaPolska } from "@/podstrony/cala-polska/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(calaPolska);

export default function Strona() {
  return (
    <Szkielet p={calaPolska}>
      <CalaPolska />
    </Szkielet>
  );
}
