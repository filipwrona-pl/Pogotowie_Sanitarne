import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";

const display = Red_Hat_Display({
  variable: "--font-rh-display",
  subsets: ["latin", "latin-ext"],
  weight: ["800"],
});

const tekst = Red_Hat_Text({
  variable: "--font-rh-text",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pogotowiesanitarne.pl"),
  title: "Sprzątanie po zgonie, zalaniu i pożarze, DDD | Pogotowie Sanitarne",
  description:
    "Sprzątanie po zgonach, zalaniach i pożarach, także z ubezpieczenia. Dezynfekcja, dezynsekcja i deratyzacja. Gliwice, Katowice, Wrocław, Zakopane i cała Polska.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Pogotowie Sanitarne",
    title: "Sprzątanie po zgonach, zalaniach i pożarach",
    description:
      "Codziennie 8–20, od 2009 roku. Gliwice, Katowice, Wrocław, Zakopane i cała Polska.",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      suppressHydrationWarning
      className={`${display.variable} ${tekst.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
