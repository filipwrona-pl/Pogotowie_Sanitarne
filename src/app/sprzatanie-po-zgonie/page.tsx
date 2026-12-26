import { sprzataniePoZgonie } from "@/podstrony/sprzatanie-po-zgonie/dane";
import { SprzataniePoZgonie } from "@/podstrony/sprzatanie-po-zgonie/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(sprzataniePoZgonie);

export default function Strona() {
  return (
    <Szkielet p={sprzataniePoZgonie}>
      <SprzataniePoZgonie />
    </Szkielet>
  );
}
