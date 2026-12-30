// Ile waży 30 cm śniegu na 1 m² (kg). Masa 1 m³: świeży 100–200, osiadły 200–350, mokry 400–800 kg.
export const GRUBOSC = 30;
export const SNIEG = [
  { id: "swiezy", nazwa: "Świeży", opis: "dopiero spadł", kg: 60 },
  { id: "osiadly", nazwa: "Osiadły", opis: "leży kilka dni", kg: 105 },
  { id: "mokry", nazwa: "Mokry", opis: "po odwilży", kg: 240 },
] as const;
