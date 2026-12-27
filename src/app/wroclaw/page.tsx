import { WroclawNajem } from "@/components/MiastoSekcje";
import { wroclaw } from "@/lib/podstronyMiast";
import { metadaneMiasta, StronaMiasta } from "@/lib/stronaMiasta";
import { Brzegi } from "@/podstrony/wroclaw/Brzegi";
import { Uslugi } from "@/podstrony/wroclaw/Uslugi";
import { MostHero } from "@/podstrony/wroclaw/Most";

export const metadata = metadaneMiasta(wroclaw);

export default function StronaWroclaw() {
  return (
    <StronaMiasta m={wroclaw} panorama rysunek={<MostHero />} uslugi={<Uslugi />} dzielnice={<Brzegi />}>
      <WroclawNajem />
    </StronaMiasta>
  );
}
