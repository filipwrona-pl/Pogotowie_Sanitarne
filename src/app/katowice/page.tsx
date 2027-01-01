import { KatowiceOpinie } from "@/components/MiastoSekcje";
import { katowice } from "@/lib/podstronyMiast";
import { metadaneMiasta, StronaMiasta } from "@/lib/stronaMiasta";
import { KatowiceDzielnice } from "@/podstrony/katowice/Dzielnice";
import { Spodek } from "@/podstrony/katowice/Spodek";

export const metadata = metadaneMiasta(katowice);

export default function StronaKatowice() {
  return (
    <StronaMiasta m={katowice} panorama rysunek={<Spodek />} dzielnice={<KatowiceDzielnice />}>
      <KatowiceOpinie />
    </StronaMiasta>
  );
}
