import type { ReactNode } from "react";
import { Naglowek } from "./Naglowek";
import { PasekMobilny } from "./PasekMobilny";
import { ZdjeciaWTle } from "./klient/ZdjeciaWTle";
import { Stopka } from "./Stopka";

// Wspólna oprawa stron: nagłówek, treść, stopka, dolny pasek na telefonie i dane strukturalne.
export function Oprawa({ sciezka, dane, pasek = true, children }: { sciezka: string; dane?: object; pasek?: boolean; children: ReactNode }) {
  return (
    <>
      <Naglowek sciezka={sciezka} />
      <main id="tresc">{children}</main>
      <Stopka />
      {pasek && <PasekMobilny />}
      <ZdjeciaWTle />
      {dane && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dane).replace(/</g, "\\u003c") }}
        />
      )}
    </>
  );
}
