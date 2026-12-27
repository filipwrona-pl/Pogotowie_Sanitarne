import { BiezacyRozdzial } from "@/components/klient/BiezacyRozdzial";

// Spis treści obok artykułu lub dokumentu. Zaznacza rozdział, który jest teraz pod nagłówkiem strony.
export function SpisTresci({
  rozdzialy,
  naglowek = "W tym artykule",
}: {
  rozdzialy: { id: string; tytul: string }[];
  naglowek?: string;
}) {
  return (
    <nav aria-label="Spis treści" className="blog-spis">
      <p className="font-semibold">{naglowek}</p>
      <BiezacyRozdzial>
        {rozdzialy.map((r, i) => (
          <li key={r.id}>
            <a href={`#${r.id}`} aria-current={i === 0 ? "location" : undefined}>
              {r.tytul}
            </a>
          </li>
        ))}
      </BiezacyRozdzial>
    </nav>
  );
}
