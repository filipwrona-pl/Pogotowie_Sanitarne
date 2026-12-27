// Plan mapy Polski (mapa-teren.webp) w jednostkach 105 x 100: prostokąt ZACHOD–WSCHOD x POLUDNIE–POLNOC.
// Obraz terenu wystaje poza niego (OBRAZ).
const ZACHOD = 14.1;
const WSCHOD = 24.2;
const POLNOC = 54.9;
const POLUDNIE = 48.95;
export const OBRAZ = { zachod: 9, wschod: 27, polnoc: 56, poludnie: 47.5 };

export const x = (dl: number) => ((dl - ZACHOD) / (WSCHOD - ZACHOD)) * 100;
export const y = (szer: number) => ((POLNOC - szer) / (POLNOC - POLUDNIE)) * 100;
