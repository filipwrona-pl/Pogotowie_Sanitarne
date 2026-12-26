import { odsniezanieDachow } from "@/podstrony/odsniezanie-dachow/dane";
import { OdsniezanieDachow } from "@/podstrony/odsniezanie-dachow/Strona";
import { metadanePodstrony, Szkielet } from "@/podstrony/Szkielet";

export const metadata = metadanePodstrony(odsniezanieDachow);

export default function Strona() {
  return (
    <Szkielet p={odsniezanieDachow}>
      <OdsniezanieDachow />
    </Szkielet>
  );
}
