"use client";

import type { ChangeEvent, FieldsetHTMLAttributes } from "react";

// Liczy zaznaczone pola w [data-przed]. Gdy są wszystkie, pokazuje [data-komplet].
function policz(e: ChangeEvent<HTMLFieldSetElement>) {
  const pola = [...e.currentTarget.querySelectorAll<HTMLInputElement>("[data-przed] input")];
  const ile = pola.filter((p) => p.checked).length;
  const komplet = ile === pola.length;
  e.currentTarget.querySelector("[data-licznik]")!.textContent = komplet ? "Masz komplet" : `${ile} z ${pola.length}`;
  e.currentTarget.querySelector<HTMLElement>("[data-komplet]")!.hidden = !komplet;
}

export const Komplet = (p: FieldsetHTMLAttributes<HTMLFieldSetElement>) => <fieldset onChange={policz} {...p} />;
