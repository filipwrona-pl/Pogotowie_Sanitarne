import { zabezpieczeniePrzedPtactwem } from "@/podstrony/zabezpieczenie-przed-ptactwem/dane";
import { ZabezpieczeniePrzedPtactwem } from "@/podstrony/zabezpieczenie-przed-ptactwem/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(zabezpieczeniePrzedPtactwem);

export default function Strona() {
  return (
    <Szkielet p={zabezpieczeniePrzedPtactwem}>
      <ZabezpieczeniePrzedPtactwem />
    </Szkielet>
  );
}
