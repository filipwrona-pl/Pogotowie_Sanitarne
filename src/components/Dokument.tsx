import type { ReactNode } from "react";
import { klasyKrojow } from "@/lib/kroje";
import { statystyki } from "@/lib/pomiar";
import { Zgoda } from "./Zgoda";
import "@/app/globals.css";

// Znaczniki html i body z krojami pisma, wspólne dla układu strony i strony 404.
export function Dokument({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${klasyKrojow} antialiased`}
    >
      <body className="min-h-screen">
        {children}
        {statystyki ? <Zgoda /> : null}
      </body>
    </html>
  );
}
