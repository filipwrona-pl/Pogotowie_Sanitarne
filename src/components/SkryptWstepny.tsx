"use client";

// Skrypt wykonywany przy wczytaniu HTML, przed pierwszym malowaniem. Przy przejściu z innej podstrony
// przeglądarka i tak go nie uruchamia, więc dostaje wtedy typ zwykłego tekstu i React nie zgłasza błędu.
export function SkryptWstepny({ kod }: { kod: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: kod }}
    />
  );
}
