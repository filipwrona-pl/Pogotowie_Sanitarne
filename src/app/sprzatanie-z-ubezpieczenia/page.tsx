import { sprzatanieZUbezpieczenia } from "@/podstrony/sprzatanie-z-ubezpieczenia/dane";
import { SprzatanieZUbezpieczenia } from "@/podstrony/sprzatanie-z-ubezpieczenia/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(sprzatanieZUbezpieczenia);

export default function Strona() {
  return (
    <Szkielet p={sprzatanieZUbezpieczenia}>
      <SprzatanieZUbezpieczenia />
    </Szkielet>
  );
}
