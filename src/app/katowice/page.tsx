import { KatowiceOpinie } from "@/components/MiastoSekcje";
import { katowice } from "@/lib/podstronyMiast";
import { metadaneMiasta, StronaMiasta } from "@/lib/stronaMiasta";
import { KatowiceDzielnice } from "@/podstrony/katowice/Dzielnice";
import { KatowiceUslugi } from "@/podstrony/katowice/Uslugi";
import { Spodek } from "@/podstrony/katowice/Spodek";

export const metadata = metadaneMiasta(katowice);

export default function StronaKatowice() {
  return (
    <StronaMiasta m={katowice} panorama rysunek={<Spodek />} uslugi={<KatowiceUslugi />} dzielnice={<KatowiceDzielnice />}>
      <KatowiceOpinie />
    </StronaMiasta>
  );
}
