import { GliwiceDzielnice, GliwiceLokale } from "@/components/MiastoSekcje";
import { gliwice } from "@/lib/podstronyMiast";
import { metadaneMiasta, StronaMiasta } from "@/lib/stronaMiasta";

export const metadata = metadaneMiasta(gliwice);

export default function StronaGliwice() {
  return (
    <StronaMiasta m={gliwice} dzielnice={<GliwiceDzielnice />}>
      <GliwiceLokale />
    </StronaMiasta>
  );
}
