import { sprzataniePoZbieraczach } from "@/podstrony/sprzatanie-po-zbieraczach/dane";
import { SprzataniePoZbieraczach } from "@/podstrony/sprzatanie-po-zbieraczach/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(sprzataniePoZbieraczach);

export default function Strona() {
  return (
    <Szkielet p={sprzataniePoZbieraczach}>
      <SprzataniePoZbieraczach />
    </Szkielet>
  );
}
