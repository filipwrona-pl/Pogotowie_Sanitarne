import { deratyzacja } from "@/podstrony/deratyzacja/dane";
import { Deratyzacja } from "@/podstrony/deratyzacja/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(deratyzacja);

export default function Strona() {
  return (
    <Szkielet p={deratyzacja}>
      <Deratyzacja />
    </Szkielet>
  );
}
