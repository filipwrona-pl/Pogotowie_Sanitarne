import { oproznianieMieszkanIPustostanow } from "@/podstrony/oproznianie-mieszkan-i-pustostanow/dane";
import { OproznianieMieszkanIPustostanow } from "@/podstrony/oproznianie-mieszkan-i-pustostanow/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(oproznianieMieszkanIPustostanow);

export default function Strona() {
  return (
    <Szkielet p={oproznianieMieszkanIPustostanow}>
      <OproznianieMieszkanIPustostanow />
    </Szkielet>
  );
}
