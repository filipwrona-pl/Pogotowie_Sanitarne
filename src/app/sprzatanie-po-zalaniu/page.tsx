import { sprzataniePoZalaniu } from "@/podstrony/sprzatanie-po-zalaniu/dane";
import { SprzataniePoZalaniu } from "@/podstrony/sprzatanie-po-zalaniu/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(sprzataniePoZalaniu);

export default function Strona() {
  return (
    <Szkielet p={sprzataniePoZalaniu}>
      <SprzataniePoZalaniu />
    </Szkielet>
  );
}
