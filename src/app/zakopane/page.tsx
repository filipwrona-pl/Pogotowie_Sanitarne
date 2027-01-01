import { ZakopaneDom } from "@/components/MiastoSekcje";
import { zakopane } from "@/lib/podstronyMiast";
import { metadaneMiasta, StronaMiasta } from "@/lib/stronaMiasta";
import { ZakopanePodhale } from "@/podstrony/zakopane/Sekcje";
import { Giewont } from "@/podstrony/zakopane/Giewont";

export const metadata = metadaneMiasta(zakopane);

export default function StronaZakopane() {
  return (
    <StronaMiasta m={zakopane} panorama rysunek={<Giewont />} dzielnice={<ZakopanePodhale />}>
      <ZakopaneDom />
    </StronaMiasta>
  );
}
