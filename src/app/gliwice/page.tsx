import { GliwiceDzielnice, GliwiceLokale } from "@/components/MiastoSekcje";
import { gliwice } from "@/lib/podstronyMiast";
import { metadaneMiasta, StronaMiasta } from "@/lib/stronaMiasta";
import { Radiostacja } from "@/components/Radiostacja";

export const metadata = metadaneMiasta(gliwice);

export default function StronaGliwice() {
  return (
    <StronaMiasta m={gliwice} rysunek={<Radiostacja />} dzielnice={<GliwiceDzielnice />}>
      <GliwiceLokale />
    </StronaMiasta>
  );
}
