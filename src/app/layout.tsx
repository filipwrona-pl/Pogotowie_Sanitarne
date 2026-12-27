import type { Metadata, Viewport } from "next";
import { Dokument } from "@/components/Dokument";
import { ADRES } from "@/lib/daneStrukturalne";
import { pomiar } from "@/lib/pomiar";

export const metadata: Metadata = {
  metadataBase: new URL(ADRES),
  title: "Sprzątanie po zgonie, zalaniu i pożarze | Pogotowie Sanitarne",
  description:
    "Pogotowie Sanitarne: sprzątanie po zgonie, zalaniu i pożarze, także z ubezpieczenia. Gliwice, Katowice, Wrocław, Zakopane i okolice. Tel. 508 924 141.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Pogotowie Sanitarne",
    url: "/",
    title: "Sprzątanie po zgonie, zalaniu i pożarze",
    description:
      "Codziennie 8–20, od 2009 roku. Gliwice, Katowice, Wrocław, Zakopane i cała Polska.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false },
  ...(pomiar.searchConsole ? { verification: { google: pomiar.searchConsole } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <Dokument>{children}</Dokument>;
}
