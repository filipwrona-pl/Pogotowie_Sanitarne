import { sprzatanieSpecjalistyczne } from "@/podstrony/sprzatanie-specjalistyczne/dane";
import { SprzatanieSpecjalistyczne } from "@/podstrony/sprzatanie-specjalistyczne/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(sprzatanieSpecjalistyczne);

export default function Strona() {
  return (
    <Szkielet p={sprzatanieSpecjalistyczne}>
      <SprzatanieSpecjalistyczne />
    </Szkielet>
  );
}
