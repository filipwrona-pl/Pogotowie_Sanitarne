import { ArrowRight, Phone } from "lucide-react";
import type { ReactNode } from "react";

// Jeden przycisk na całą stronę (.odslon-lewo
// w globals.css). Ikona stoi po lewej napisu, po najechaniu ucieka w lewo, a jej kopia
// wjeżdża z prawej do kafelka. Czerwony zawsze z telefonem, obrys i jasny (na czarnym tle) ze strzałką.
// Jedna wielkość w treści (56 px); mniejszy (maly) tylko w nagłówku i pasku na telefonie.
export function PrzyciskOdslon({
  href,
  wariant = "alarm",
  maly = false,
  className = "",
  tabIndex,
  children,
}: {
  href: string;
  wariant?: "alarm" | "obrys" | "jasny";
  maly?: boolean;
  className?: string;
  tabIndex?: number;
  children: ReactNode;
}) {
  const Ikona = wariant === "alarm" ? Phone : ArrowRight;
  return (
    <a
      href={href}
      tabIndex={tabIndex}
      className={`odslon odslon-${wariant} odslon-lewo ${maly ? "odslon-maly" : ""} ${className}`}
    >
      <span className="odslon-ikona-start" aria-hidden="true">
        <Ikona />
      </span>
      <span className="odslon-tekst">{children}</span>
      <span className="odslon-ikona" aria-hidden="true">
        <Ikona />
      </span>
    </a>
  );
}
