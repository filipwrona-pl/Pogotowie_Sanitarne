export type Zrodlo = {
  nazwa: string;
  gdzie: string;
  najpierw: string;
  ozon: string;
  link?: { napis: string; href: string };
};

export const zrodla: Zrodlo[] = [
  {
    nazwa: "Dym papierosowy",
    gdzie: "W żółtym osadzie na ścianach i suficie, w zasłonach, dywanach i tapicerce.",
    najpierw: "Zmyć osad ze ścian, sufitu i drzwi. Wyprać zasłony, a stary dywan wynieść.",
    ozon: "Gdy osad jest zmyty, a zapach został w tkaninach i szczelinach.",
    link: { napis: "Specjalistyczne doczyszczanie", href: "/specjalistyczne-doczyszczanie" },
  },
  {
    nazwa: "Spalenizna",
    gdzie: "W sadzy, także tej za szafkami, w szufladach i kratkach wentylacyjnych.",
    najpierw: "Zebrać sadzę, wynieść spalone rzeczy i umyć całe pomieszczenie.",
    ozon: "Na samym końcu. Dopóki gdzieś leży sadza, spalenizna będzie wracać.",
    link: { napis: "Sprzątanie po pożarach", href: "/sprzatanie-po-pozarze" },
  },
  {
    nazwa: "Zwierzęta",
    gdzie: "W moczu, który wsiąkł w wykładzinę, jej podkład, fugi albo deski.",
    najpierw: "Znaleźć i doczyścić zabrudzone miejsca. Przesiąkniętą wykładzinę wynieść razem z podkładem.",
    ozon: "Gdy plam już nie ma, a czuć jeszcze resztki zapachu w powietrzu i tkaninach.",
  },
  {
    nazwa: "Wilgoć i ścieki",
    gdzie: "Pod panelami, w tynku, za meblami, czasem w samym odpływie.",
    najpierw: "Zatrzymać przeciek, usunąć wodę i zniszczone materiały. Po ściekach umyć i zdezynfekować podłogę.",
    ozon: "Dopiero w suchym pomieszczeniu. Ozon nie wysuszy ściany.",
    link: { napis: "Sprzątanie po zalaniach", href: "/sprzatanie-po-zalaniu" },
  },
  {
    nazwa: "Zapach po zmarłym",
    gdzie: "W materacu, tapicerce i podłodze, jeśli wsiąkły w nie płyny.",
    najpierw: "Usunąć zabrudzone rzeczy, posprzątać i zdezynfekować pokój. Nie rób tego samodzielnie.",
    ozon: "Po sprzątaniu i dezynfekcji, jeśli zapach przeszedł na inne rzeczy i pokoje.",
    link: { napis: "Sprzątanie po zgonach", href: "/sprzatanie-po-zgonie" },
  },
  {
    nazwa: "Stare meble i wykładziny",
    gdzie: "W gąbce kanap, w materacach, dywanach i w kleju pod wykładziną.",
    najpierw: "Wynieść to, czego nie da się wyprać. Możemy zabrać meble i opróżnić mieszkanie.",
    ozon: "W pustych pokojach, gdy zapach przeszedł już na ściany i szafy.",
    link: { napis: "Opróżnianie mieszkań", href: "/oproznianie-mieszkan-i-pustostanow" },
  },
];
