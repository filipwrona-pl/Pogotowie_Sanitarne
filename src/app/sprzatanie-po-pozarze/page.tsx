import { sprzataniePoPozarze } from "@/podstrony/sprzatanie-po-pozarze/dane";
import { SprzataniePoPozarze } from "@/podstrony/sprzatanie-po-pozarze/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(sprzataniePoPozarze);

export default function Strona() {
  return (
    <Szkielet p={sprzataniePoPozarze}>
      <SprzataniePoPozarze />
    </Szkielet>
  );
}
