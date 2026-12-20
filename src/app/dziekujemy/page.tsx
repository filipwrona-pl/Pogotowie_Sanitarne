import type { Metadata } from "next";
import { Naglowek } from "@/components/Naglowek";
import { Podziekowanie } from "@/components/Podziekowanie";
import { Pojawianie } from "@/components/Pojawianie";
import { Stopka } from "@/components/Stopka";
import { Uslugi } from "@/components/Uslugi";

export const metadata: Metadata = {
  title: "Dziękujemy za zgłoszenie | Pogotowie Sanitarne",
  description: "Zgłoszenie zostało wysłane.",
  alternates: { canonical: "/dziekujemy" },
  robots: { index: false, follow: false },
};

export default function Dziekujemy() {
  return (
    <>
      <Naglowek />
      <main id="tresc">
        <Podziekowanie />
        <Uslugi />
      </main>
      <Stopka />
      <Pojawianie />
    </>
  );
}
