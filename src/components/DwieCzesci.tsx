import { bezSierot } from "@/lib/tekst";

// Długi nagłówek: na telefonie część po znaku „|” jest mniejsza i stoi pod spodem, od 640 px całość ma jedną wielkość.
export function DwieCzesci({ tekst }: { tekst: string }) {
  const [glowna, dalsza] = tekst.split("|");
  if (!dalsza) return bezSierot(tekst);
  return (
    <>
      {bezSierot(glowna)}{" "}
      <span className="max-sm:mt-3 max-sm:block max-sm:text-[22px] max-sm:leading-snug">{bezSierot(dalsza)}</span>
    </>
  );
}
