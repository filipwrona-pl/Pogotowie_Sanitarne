import { ozonowanieIDezodoryzacja } from "@/podstrony/ozonowanie-i-dezodoryzacja/dane";
import { OzonowanieIDezodoryzacja } from "@/podstrony/ozonowanie-i-dezodoryzacja/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(ozonowanieIDezodoryzacja);

export default function Strona() {
  return (
    <Szkielet p={ozonowanieIDezodoryzacja}>
      <OzonowanieIDezodoryzacja />
    </Szkielet>
  );
}
