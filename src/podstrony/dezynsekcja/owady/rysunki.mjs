import { bryla, czlon, czulek, kolo, krzywa, lamana, lustro, miedzy, noga, ziarno } from "./kreska.mjs";
// Sześć owadów w polu 400 × 430, oś ciała na x = 0. Kolejność warstw: nogi, czułki, ciało, szczegóły.
const nogi = (lista) => lustro((z) => lista.flatMap((l) => noga({ ...l, p: l.p.map(z) })));
function pluskwa() {
    const odwlok = bryla([[0, 142], [50, 146], [82, 166], [104, 204], [114, 248], [111, 294], [92, 342], [60, 380], [28, 399], [0, 405]]);
    const przedplecze = bryla([[0, 90], [22, 90], [36, 80], [50, 77], [64, 90], [69, 108], [63, 126], [44, 135], [0, 137]]);
    const glowa = bryla([[0, 36], [9, 38], [14, 50], [22, 62], [26, 76], [22, 92], [0, 98]]);
    const segmenty = [192, 226, 259, 291, 322, 350, 375];
    const pokrywa = (z) => krzywa([[4, 136], [30, 133], [58, 134], [73, 146], [76, 164], [64, 178], [40, 181], [16, 172], [5, 156]].map(z), true);
    const los = ziarno(41);
    let wlosy = "";
    for (let y = 196; y < 398; y += 7) {
        const s = odwlok.szer(y);
        for (const z of [-1, 1])
            wlosy += lamana([[z * s, y], [z * (s + 5 + los() * 2), y + 5]]);
    }
    let kropki = "";
    for (let i = 0; i < 130; i++) {
        const y = 98 + los() * 32;
        const t = los() * 2 - 1;
        kropki += lamana([[t * 54, y], [t * 54 + 0.6, y + 2.4]]);
    }
    let naPokrywach = "";
    for (let i = 0; i < 90; i++) {
        const x = 14 + los() * 52;
        const y = 140 + los() * 34;
        if (((x - 40) / 32) ** 2 + ((y - 157) / 20) ** 2 > 1)
            continue;
        for (const z of [-1, 1])
            naPokrywach += lamana([[z * x, y], [z * (x + 1), y + 3.2]]);
    }
    return [
        ...nogi([
            { p: [[74, 172], [154, 214], [178, 302], [182, 330]], w: [11, 4.6], stopa: 3 },
            { p: [[66, 142], [142, 140], [176, 192], [183, 216]], w: [10, 4.3], stopa: 3 },
            { p: [[52, 116], [116, 92], [148, 46], [157, 24]], w: [10, 4.2], stopa: 3 },
        ]),
        ...lustro((z) => [
            { r: "ksztalt", d: czlon(z([82, 14]), z([112, 24]), 1.6, 2, 1.4) },
            { r: "ksztalt", d: czlon(z([52, 18]), z([82, 14]), 1.8, 2.2, 1.9) },
            { r: "ksztalt", d: czlon(z([28, 40]), z([52, 18]), 2.6, 3.6, 2.6) },
            { r: "ksztalt", d: czlon(z([16, 52]), z([28, 40]), 3.4, 4.6, 3.4) },
        ]),
        { r: "ksztalt", d: odwlok.obrys },
        { r: "ton", d: odwlok.obrys, ton: 0.1 },
        { r: "kreska", d: wlosy },
        { r: "kreska", d: [178, ...segmenty].map((y, i, t) => odwlok.cien(y, t[i + 1] ?? 402, { k: 9, co: 3.4, baza: 0.22, bok: 0.62 })).join("") },
        { r: "linia", d: segmenty.map((y) => odwlok.luk(y, 9)).join("") },
        { r: "kreska", d: segmenty.map((y) => odwlok.luk(y - 3, 9, 0.98)).join("") },
        ...lustro((z) => [{ r: "ksztalt", d: pokrywa(z) }]),
        { r: "kreska", d: naPokrywach },
        { r: "ksztalt", d: krzywa([[-24, 135], [0, 134], [24, 135], [14, 150], [0, 164], [-14, 150]], true) },
        { r: "kreska", d: bryla([[24, 135], [14, 150], [0, 164]]).cien(137, 162, { co: 3.5, baza: 0.3 }) },
        { r: "ksztalt", d: przedplecze.obrys },
        { r: "linia", d: krzywa([[48, 84], [57, 100], [54, 120], [44, 130]]) + krzywa([[-48, 84], [-57, 100], [-54, 120], [-44, 130]]) },
        { r: "kreska", d: kropki + przedplecze.cien(96, 132, { co: 4, baza: 0.05, bok: 0.5 }) },
        { r: "ksztalt", d: glowa.obrys },
        { r: "kreska", d: glowa.cien(56, 92, { co: 3, baza: 0.12, bok: 0.6 }) },
        { r: "linia", d: krzywa([[-9, 40], [-7, 58], [0, 64], [7, 58], [9, 40]]) },
        ...lustro((z) => {
            const [x, y] = z([27, 72]);
            return [
                { r: "ksztalt", d: kolo(x, y, 7.5, 9) },
                { r: "tusz", d: kolo(x, y + 0.6, 5.2, 6.6) },
            ];
        }),
    ];
}
// Prusak i karaluch mają tę samą budowę, różnią się proporcjami, skrzydłami i rysunkiem przedplecza.
function prusak() {
    const tarcza = bryla([[0, 74], [26, 77], [46, 92], [55, 116], [52, 140], [36, 152], [0, 156]]);
    const cialo = bryla([[0, 148], [40, 150], [57, 172], [63, 220], [62, 280], [55, 336], [38, 376], [16, 392], [0, 394]]);
    const zyly = (z) => {
        let d = "";
        for (let i = 0; i < 9; i++) {
            const [od, do_, t] = [158 + i * 3, 384 - i * 13, 0.1 + i * 0.095];
            d += krzywa([0, 0.3, 0.65, 1].map((q) => {
                const y = od + (do_ - od) * q;
                return [z * (q ? cialo.szer(y) * t : 7 + i * 3), y];
            }));
        }
        return d;
    };
    return [
        ...lustro((z) => czulek([[9, 66], [26, 34], [62, 10], [108, 10], [150, 40], [176, 96], [186, 160]].map(z), 2.4, 0.7, 5)),
        ...nogi([
            { p: [[44, 222], [104, 268], [140, 356], [156, 398]], w: [9.5, 4.4], kolce: 12, stopa: 5, wlosy: false },
            { p: [[46, 176], [112, 188], [152, 246], [166, 280]], w: [9, 4], kolce: 10, stopa: 5, wlosy: false },
            { p: [[40, 134], [92, 116], [118, 70], [124, 44]], w: [8.5, 3.6], kolce: 8, stopa: 5, wlosy: false },
        ]),
        ...lustro((z) => czulek([[20, 380], [34, 398], [44, 420]].map(z), 4, 1, 4)),
        { r: "ksztalt", d: bryla([[0, 54], [12, 56], [22, 66], [24, 80], [0, 92]]).obrys },
        ...lustro((z) => { const [x, y] = z([19, 70]); return [{ r: "tusz", d: kolo(x, y, 4, 6.5) }]; }),
        { r: "ksztalt", d: cialo.obrys },
        { r: "kreska", d: zyly(1) + zyly(-1) },
        { r: "kreska", d: cialo.cien(158, 390, { co: 4, baza: 0, bok: 0.62 }) },
        { r: "linia", d: krzywa([[0, 156], [-3, 190], [-12, 250], [-20, 320], [-22, 384]]) + krzywa([[46, 156], [44, 210], [42, 270], [34, 330]]) + krzywa([[-46, 156], [-44, 210], [-42, 270], [-34, 330]]) },
        { r: "ksztalt", d: tarcza.obrys },
        { r: "kreska", d: tarcza.cien(80, 150, { co: 4, baza: 0.04, bok: 0.6 }) },
        ...lustro((z) => [
            { r: "tusz", d: krzywa([[12, 88], [25, 92], [31, 112], [29, 134], [20, 146], [11, 142], [14, 120]].map(z), true) },
        ]),
    ];
}
function karaluch() {
    const tarcza = bryla([[0, 72], [34, 76], [62, 94], [76, 120], [74, 142], [50, 152], [0, 155]]);
    const cialo = bryla([[0, 146], [56, 148], [78, 172], [90, 216], [92, 262], [84, 312], [64, 354], [36, 380], [0, 388]]);
    const seg = [204, 229, 254, 279, 304, 328, 352];
    const skrzydlo = (z) => krzywa([[14, 150], [50, 147], [72, 156], [74, 184], [58, 202], [34, 196], [18, 172]].map(z), true);
    return [
        ...lustro((z) => czulek([[11, 62], [34, 30], [76, 8], [124, 14], [164, 52], [186, 112], [190, 166]].map(z), 2.8, 0.8, 5)),
        ...nogi([
            { p: [[64, 226], [122, 268], [156, 356], [168, 402]], w: [11.5, 5], kolce: 14, stopa: 5, wlosy: false },
            { p: [[62, 184], [130, 192], [166, 252], [178, 292]], w: [10.5, 4.6], kolce: 12, stopa: 5, wlosy: false },
            { p: [[56, 138], [110, 116], [132, 70], [138, 42]], w: [10, 4.2], kolce: 8, stopa: 5, wlosy: false },
        ]),
        ...lustro((z) => czulek([[34, 370], [52, 388], [64, 412]].map(z), 5.5, 1.2, 4)),
        { r: "ksztalt", d: bryla([[0, 50], [14, 52], [26, 64], [28, 80], [0, 92]]).obrys },
        ...lustro((z) => { const [x, y] = z([22, 68]); return [{ r: "tusz", d: kolo(x, y, 4.4, 7.5) }]; }),
        { r: "ksztalt", d: cialo.obrys },
        { r: "ton", d: cialo.obrys, ton: 0.4 },
        { r: "kreska", d: [178, ...seg].map((y, i, t) => cialo.cien(y, t[i + 1] ?? 385, { k: 7, co: 2.3, baza: 0.5, bok: 0.5 })).join("") },
        { r: "linia", d: seg.map((y) => cialo.luk(y, 7)).join("") },
        ...lustro((z) => [
            { r: "ksztalt", d: skrzydlo(z) },
            { r: "ton", d: skrzydlo(z), ton: 0.26 },
            {
                r: "kreska",
                d: Array.from({ length: 11 }, (_, i) => krzywa([[20 + i * 2.6, 152], [24 + i * 4, 170], [32 + i * 3.6, 190 - Math.abs(i - 5) * 1.4]].map(z))).join(""),
            },
        ]),
        { r: "ksztalt", d: tarcza.obrys },
        { r: "ton", d: tarcza.obrys, ton: 0.4 },
        { r: "kreska", d: tarcza.cien(76, 114, { co: 2.4, baza: 0.45, bok: 0.4 }) + tarcza.cien(116, 152, { co: 2.4, baza: 0.45, bok: 0.4, s: 19 }) },
        { r: "linia", d: tarcza.luk(147, 10, 0.96) },
    ];
}
function rybik() {
    const cialo = bryla([[0, 100], [30, 102], [43, 116], [48, 142], [47, 172], [42, 202], [34, 236], [25, 268], [15, 294], [0, 304]]);
    const glowa = bryla([[0, 72], [15, 74], [26, 86], [29, 100], [22, 110], [0, 114]]);
    const seg = [132, 160, 186, 202, 218, 233, 247, 260, 272, 283, 293];
    const los = ziarno(17);
    // Łuski: drobne łuczki ułożone rzędami.
    let luski = "";
    for (let y = 112; y < 296; y += 6.5) {
        const s = cialo.szer(y) * 0.94;
        for (let x = -s + (y % 13 ? 3 : 0); x < s; x += 6.5) {
            if (Math.abs(x) < s * 0.42 && los() > 0.3)
                continue;
            luski += krzywa([[x - 2.6, y], [x, y + 2.6], [x + 2.6, y]]);
        }
    }
    let szczecinki = "";
    for (const y of seg)
        for (const z of [-1, 1])
            szczecinki += lamana([[z * cialo.szer(y), y - 3], [z * (cialo.szer(y) + 8), y + 5]]) + lamana([[z * cialo.szer(y), y - 5], [z * (cialo.szer(y) + 5), y + 5]]);
    return [
        ...lustro((z) => czulek([[13, 78], [30, 52], [60, 28], [98, 14], [146, 12]].map(z), 2.4, 0.5, 4.5)),
        ...lustro((z) => czulek([[8, 296], [30, 330], [66, 366], [112, 396]].map(z), 2.6, 0.5, 4.5)),
        ...czulek([[0, 298], [1, 340], [-1, 385], [1, 426]], 2.8, 0.5, 4.5),
        ...nogi([
            { p: [[38, 174], [70, 192], [90, 226], [96, 244]], w: [8, 3.2], stopa: 3 },
            { p: [[42, 148], [78, 152], [102, 176], [110, 192]], w: [8, 3.2], stopa: 3 },
            { p: [[36, 120], [68, 108], [92, 82], [100, 68]], w: [8, 3], stopa: 3 },
        ]),
        { r: "ksztalt", d: cialo.obrys },
        { r: "kreska", d: luski + szczecinki },
        { r: "kreska", d: seg.map((y, i, t) => cialo.cien(y, t[i + 1] ?? 302, { k: 5, co: 3, baza: 0.12, bok: 0.7 })).join("") + cialo.cien(104, 132, { co: 3, baza: 0.05, bok: 0.7 }) },
        { r: "linia", d: seg.map((y) => cialo.luk(y, 5)).join("") },
        { r: "ksztalt", d: glowa.obrys },
        { r: "kreska", d: glowa.cien(82, 110, { co: 3, baza: 0.1, bok: 0.6 }) },
        ...lustro((z) => { const [x, y] = z([24, 93]); return [{ r: "tusz", d: kolo(x, y, 3.2, 4.6) }]; }),
        ...lustro((z) => czulek([[8, 74], [15, 60], [28, 56]].map(z), 1.8, 1, 5)),
    ];
}
function mrowka() {
    const glowa = bryla([[0, 72], [20, 74], [36, 88], [42, 110], [39, 134], [26, 149], [0, 151]]);
    const tulow = bryla([[0, 152], [14, 154], [27, 168], [30, 186], [23, 206], [18, 217], [21, 232], [17, 250], [0, 256]]);
    const wezel1 = bryla([[0, 254], [8, 256], [14, 266], [10, 278], [0, 281]]);
    const wezel2 = bryla([[0, 278], [10, 280], [18, 291], [13, 303], [0, 306]]);
    const odwlok = bryla([[0, 302], [20, 304], [44, 320], [56, 346], [54, 374], [36, 400], [14, 415], [0, 419]]);
    const seg = [366, 385, 400];
    const los = ziarno(5);
    let wlosy = "";
    for (let i = 0; i < 34; i++) {
        const y = 312 + los() * 92;
        const t = los() * 1.7 - 0.85;
        const x = t * odwlok.szer(y);
        wlosy += lamana([[x, y], [x * 1.05, y + 8]]);
    }
    const bicz = [[84, 78], [96, 68], [103, 61], [110, 54], [116, 47], [122, 40], [128, 33], [134, 26]];
    return [
        ...nogi([
            { p: [[18, 236], [86, 270], [122, 348], [140, 400]], w: [8, 3.6], stopa: 5 },
            { p: [[22, 204], [108, 204], [148, 256], [166, 298]], w: [7.6, 3.4], stopa: 5 },
            { p: [[22, 176], [88, 158], [128, 114], [146, 84]], w: [7.6, 3.4], stopa: 5 },
        ]),
        ...lustro((z) => [
            { r: "ksztalt", d: czlon(z([134, 26]), z([154, 6]), 5, 6.4, 3) },
            { r: "ksztalt", d: czlon(z([125, 36]), z([136, 24]), 3.8, 5.2, 4.6) },
            ...bicz.slice(0, -2).map((a, i) => ({ r: "ksztalt", d: czlon(z(a), z(bicz[i + 1]), 2.4, 3.4, 2.8) })).reverse(),
            { r: "ksztalt", d: czlon(z([14, 84]), z([84, 78]), 2.6, 3.4, 4) },
        ]),
        ...lustro((z) => [
            { r: "ksztalt", d: krzywa([[22, 76], [26, 62], [18, 50], [4, 46], [3, 52], [11, 60], [9, 73]].map(z), true) },
            { r: "linia", d: lamana([[4, 47], [7, 52], [6, 53], [10, 57]].map(z)) },
        ]),
        { r: "ksztalt", d: odwlok.obrys },
        { r: "kreska", d: odwlok.cien(306, 364, { co: 3, baza: 0.12, bok: 0.75 }) + seg.map((y, i, t) => odwlok.cien(y, t[i + 1] ?? 417, { k: 9, co: 2.4, baza: 0.65, bok: 0.4 })).join("") },
        { r: "linia", d: seg.map((y) => odwlok.luk(y, 9)).join("") },
        { r: "kreska", d: wlosy },
        { r: "ksztalt", d: wezel2.obrys },
        { r: "kreska", d: wezel2.cien(281, 303, { co: 3, baza: 0.15, bok: 0.7 }) },
        { r: "ksztalt", d: wezel1.obrys },
        { r: "kreska", d: wezel1.cien(256, 279, { co: 3, baza: 0.15, bok: 0.7 }) },
        { r: "ksztalt", d: tulow.obrys },
        { r: "kreska", d: tulow.cien(158, 206, { co: 3, baza: 0.08, bok: 0.75 }) + tulow.cien(213, 253, { co: 3, baza: 0.12, bok: 0.75 }) },
        { r: "linia", d: tulow.luk(211, 5) },
        { r: "ksztalt", d: glowa.obrys },
        { r: "kreska", d: glowa.cien(92, 148, { co: 3, baza: 0.05, bok: 0.75 }) },
        { r: "linia", d: krzywa([[-16, 76], [-10, 88], [0, 91], [10, 88], [16, 76]]) + lamana([[0, 92], [0, 112]]) },
        ...lustro((z) => { const [x, y] = z([35, 105]); return [{ r: "ksztalt", d: kolo(x, y, 4.6, 6.4) }, { r: "tusz", d: kolo(x, y, 3, 4.6) }]; }),
    ];
}
// Pchła z boku, głową w lewo, bo jej ciało jest spłaszczone z boków.
function pchla() {
    const p = (l) => l.map(([x, y]) => [x - 200, y]);
    const obrys = p([[58, 196], [66, 166], [88, 143], [118, 132], [154, 116], [198, 95], [246, 84], [294, 90], [334, 118], [356, 162], [354, 208], [334, 246], [300, 276], [254, 291], [208, 288], [166, 268], [126, 248], [92, 238], [66, 222]]);
    // Krawędzie segmentów: góra, dół, wygięcie ku tyłowi.
    const luki = [
        [[116, 133], [114, 243], 14], [[138, 123], [140, 254], 18], [[162, 112], [170, 269], 20], [[190, 99], [200, 284], 22],
        [[220, 88], [230, 291], 24], [[250, 84], [260, 290], 25], [[280, 86], [289, 281], 25], [[306, 97], [312, 266], 23], [[329, 113], [331, 249], 18],
    ];
    const na = ([a, b, w], t) => {
        const [x, y] = miedzy(a, b, t);
        return [x + w * 4 * t * (1 - t) - 200, y];
    };
    const los = ziarno(23);
    let cien = "";
    let szczecina = "";
    luki.forEach((l, i) => {
        const dal = luki[i + 1];
        for (let k = 1; k < 46; k++) {
            const t = k / 46;
            const a = na(l, t);
            const b = dal ? na(dal, t) : [a[0] + 18 * Math.sin(Math.PI * t) + 3, a[1]];
            const m = Math.min(0.92, (0.14 + 0.75 * Math.abs(2 * t - 0.85) ** 2) * (0.7 + 0.5 * los()));
            cien += lamana([a, miedzy(a, b, m)]);
        }
        if (i > 0)
            for (let k = 1; k < 9; k++) {
                const [x, y] = na(l, k / 9.4);
                szczecina += krzywa([[x - 7, y], [x + 4, y + 2], [x + 15, y + 7]]);
            }
    });
    const zeby = (od, do_, ile, l, dl) => Array.from({ length: ile }, (_, i) => {
        const [x, y] = na(l, od + ((do_ - od) * i) / (ile - 1));
        return `M${x} ${y - 2.6}Q${x + dl * 0.6} ${y - 1.6} ${x + dl} ${y + 2.5}Q${x + dl * 0.4} ${y + 3} ${x} ${y + 2.6}Z`;
    }).join("");
    const nogaPchly = (biodro, krag, kolano, kostka, koniec, w, dalsza = false) => [
        ...noga({ p: p([krag, kolano, kostka, koniec]), w: [w, w * 0.44], kolce: dalsza ? 6 : 10, stopa: 5, wlosy: false }),
        { r: "ksztalt", d: czlon(p([biodro])[0], p([krag])[0], w * 1.15, w * 1.3, w * 0.7) },
        { r: "kreska", d: Array.from({ length: 9 }, (_, i) => { const [x, y] = miedzy(p([biodro])[0], p([krag])[0], 0.3 + i * 0.08); return lamana([[x + w, y], [x + w * 0.1, y + 3]]); }).join("") },
    ];
    return [
        ...nogaPchly([222, 280], [236, 322], [296, 300], [336, 352], [386, 376], 13, true),
        ...nogaPchly([150, 256], [128, 296], [98, 334], [104, 372], [70, 398], 9, true),
        ...nogaPchly([118, 240], [86, 272], [52, 286], [42, 324], [16, 346], 8, true),
        ...nogaPchly([192, 272], [204, 334], [274, 322], [300, 382], [360, 414], 16),
        ...nogaPchly([162, 262], [160, 316], [150, 358], [176, 394], [218, 420], 10.5),
        ...nogaPchly([124, 244], [110, 290], [76, 316], [74, 356], [44, 380], 9),
        { r: "ksztalt", d: czlon(p([[84, 234]])[0], p([[74, 272]])[0], 3, 3.4, 1.4) },
        { r: "linia", d: krzywa(p([[76, 230], [66, 246], [66, 262]])) + krzywa(p([[92, 238], [90, 256], [84, 268]])) },
        { r: "ksztalt", d: krzywa(obrys, true) },
        { r: "ton", d: krzywa(obrys, true), ton: 0.1 },
        { r: "kreska", d: cien },
        { r: "linia", d: luki.map((l) => krzywa([0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => na(l, t)))).join("") + szczecina },
        { r: "tusz", d: zeby(0.06, 0.62, 9, luki[1], 15) },
        { r: "tusz", d: Array.from({ length: 7 }, (_, i) => { const x = 72 + i * 6.4 - 200; const y = 219 + i * 2.6; return `M${x - 2.4} ${y}Q${x + 2} ${y + 9} ${x + 8} ${y + 13}Q${x + 5} ${y + 4} ${x + 2.4} ${y}Z`; }).join("") },
        { r: "tusz", d: kolo(-112, 186, 6.5) },
        { r: "linia", d: krzywa(p([[106, 166], [98, 178], [101, 196], [110, 200], [114, 186]])) + krzywa(p([[74, 172], [84, 160], [98, 152]])) },
        { r: "kreska", d: [0, 1, 2, 3, 4].map((i) => lamana(p([[101 + i, 180 + i * 4], [111, 179 + i * 4]]))).join("") },
        { r: "linia", d: [[340, 128], [350, 148], [355, 172], [355, 196], [346, 224]].map(([x, y]) => krzywa(p([[x, y], [x + 12, y + 3], [x + 22, y + 10]]))).join("") },
    ];
}
export const rysunki = {
    pluskwa: pluskwa(),
    prusak: prusak(),
    karaluch: karaluch(),
    pchla: pchla(),
    rybik: rybik(),
    mrowka: mrowka(),
};
