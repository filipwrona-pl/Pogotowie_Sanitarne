import { specjalistyczneDoczyszczanie } from "@/podstrony/specjalistyczne-doczyszczanie/dane";
import { SpecjalistyczneDoczyszczanie } from "@/podstrony/specjalistyczne-doczyszczanie/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(specjalistyczneDoczyszczanie);

export default function Strona() {
  return (
    <Szkielet p={specjalistyczneDoczyszczanie}>
      <SpecjalistyczneDoczyszczanie />
    </Szkielet>
  );
}
