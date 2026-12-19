"use client";

import { useEffect, useState } from "react";
import { opinie } from "@/lib/dane";

// Pod paskiem liczb w hero: jedna krótka, prawdziwa opinia z Fixly jako zwykły cytat, bez karty
// i kropek. Zmienia się co 6 s; stoi pod kursorem i przy ograniczonym ruchu.
const krotkie = opinie.filter((o) => o.tresc.length <= 80);
const ODSTEP = 6000;

export function OpinieHero() {
  const [i, setI] = useState(0);
  const [wstrzymane, setWstrzymane] = useState(false);
  const [ograniczonyRuch, setOgraniczonyRuch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ustaw = () => setOgraniczonyRuch(mq.matches);
    ustaw();
    mq.addEventListener("change", ustaw);
    return () => mq.removeEventListener("change", ustaw);
  }, []);

  useEffect(() => {
    if (wstrzymane || ograniczonyRuch) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % krotkie.length), ODSTEP);
    return () => window.clearInterval(id);
  }, [wstrzymane, ograniczonyRuch]);

  const o = krotkie[i];

  return (
    <div
      className="mt-6 min-h-[4.5rem]"
      onPointerEnter={() => setWstrzymane(true)}
      onPointerLeave={() => setWstrzymane(false)}
    >
      <figure key={i} className="animate-wejscie">
        <blockquote className="text-[17px] leading-snug text-pretty">„{o.tresc}”</blockquote>
        <figcaption className="mt-1.5 text-sm text-tekst-2">
          {o.autor}, {o.miasto}, opinia z Fixly
        </figcaption>
      </figure>
    </div>
  );
}
