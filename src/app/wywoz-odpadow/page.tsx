import { wywozOdpadow } from "@/podstrony/wywoz-odpadow/dane";
import { WywozOdpadow } from "@/podstrony/wywoz-odpadow/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(wywozOdpadow);

export default function Strona() {
  return (
    <Szkielet p={wywozOdpadow}>
      <WywozOdpadow />
    </Szkielet>
  );
}
