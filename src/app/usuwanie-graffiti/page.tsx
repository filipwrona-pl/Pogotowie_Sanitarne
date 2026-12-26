import { usuwanieGraffiti } from "@/podstrony/usuwanie-graffiti/dane";
import { UsuwanieGraffiti } from "@/podstrony/usuwanie-graffiti/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(usuwanieGraffiti);

export default function Strona() {
  return (
    <Szkielet p={usuwanieGraffiti}>
      <UsuwanieGraffiti />
    </Szkielet>
  );
}
