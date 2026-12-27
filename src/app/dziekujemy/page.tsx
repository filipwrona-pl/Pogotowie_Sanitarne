import type { Metadata } from "next";
import { Oprawa } from "@/components/Oprawa";
import { Podziekowanie } from "@/components/Podziekowanie";
import { Uslugi } from "@/components/Uslugi";

export const metadata: Metadata = {
  title: "Dziękujemy za zgłoszenie | Pogotowie Sanitarne",
  description: "Zgłoszenie zostało wysłane.",
  alternates: { canonical: "/dziekujemy" },
  robots: { index: false, follow: false },
};

export default function Dziekujemy() {
  return (
    <Oprawa sciezka="/dziekujemy" pasek={false}>
      <Podziekowanie />
      <Uslugi />
    </Oprawa>
  );
}
