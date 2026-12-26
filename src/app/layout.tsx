import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { Zgoda } from "@/components/Zgoda";
import { pomiar, statystyki } from "@/lib/pomiar";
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
  title: "Sprzątanie po zgonie, zalaniu i pożarze | Gliwice, Katowice",
  description:
    "Sprzątanie po zgonie, zalaniu i pożarze, także z ubezpieczenia. Gliwice, Katowice, Wrocław, Zakopane i cała Polska. Od 2009 roku. Tel. 508 924 141.",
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
  return (
    <html
      lang="pl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${display.variable} ${tekst.variable} antialiased`}
    >
      <body className="min-h-screen">
        {children}
        {statystyki ? <Zgoda /> : null}
      </body>
    </html>
  );
}
