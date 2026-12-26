import { ZakopaneDom } from "@/components/MiastoSekcje";
import { zakopane } from "@/lib/podstronyMiast";
import { metadaneMiasta, StronaMiasta } from "@/lib/stronaMiasta";
import { ZakopanePodhale, ZakopaneUslugi } from "@/podstrony/zakopane/Sekcje";

export const metadata = metadaneMiasta(zakopane);

export default function StronaZakopane() {
  return (
    <StronaMiasta m={zakopane} uslugi={<ZakopaneUslugi />} dzielnice={<ZakopanePodhale />}>
      <ZakopaneDom />
    </StronaMiasta>
  );
}
