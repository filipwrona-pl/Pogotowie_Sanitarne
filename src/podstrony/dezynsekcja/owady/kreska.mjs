const n = (v) => `${Math.round(v * 10) / 10}`;
const pkt = ([x, y]) => `${n(x)} ${n(y)}`;
// Gładka krzywa przez podane punkty.
export function krzywa(p, zamknieta = false) {
    const ile = p.length;
    const w = (i) => (zamknieta ? p[(i + ile) % ile] : p[Math.max(0, Math.min(ile - 1, i))]);
    let d = `M${pkt(p[0])}`;
    for (let i = 0; i < (zamknieta ? ile : ile - 1); i++) {
        const [a, b, c, e] = [w(i - 1), w(i), w(i + 1), w(i + 2)];
        d += `C${pkt([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${pkt([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${pkt(c)}`;
    }
    return zamknieta ? `${d}Z` : d;
}
export const lamana = (p) => p.map((q, i) => `${i ? "L" : "M"}${pkt(q)}`).join("");
export const kolo = (x, y, r, ry = r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(ry)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(ry)} 0 1 0 ${n(-2 * r)} 0Z`;
export const odbij = (p) => p.map(([x, y]) => [-x, y]);
// Stały ciąg liczb zamiast losowych, żeby rysunek był zawsze taki sam.
export function ziarno(s) {
    return () => {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
    };
}
function probki(p, co = 14) {
    const wynik = [];
    for (let i = 0; i < p.length - 1; i++) {
        const [a, b, c, e] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]];
        for (let k = 0; k < co; k++) {
            const t = k / co;
            const s = (o) => 0.5 * (2 * b[o] + (c[o] - a[o]) * t + (2 * a[o] - 5 * b[o] + 4 * c[o] - e[o]) * t * t + (3 * b[o] - a[o] - 3 * c[o] + e[o]) * t ** 3);
            wynik.push([s(0), s(1)]);
        }
    }
    return [...wynik, p[p.length - 1]];
}
// Symetryczna część ciała: punkty prawej połowy od góry do dołu.
export function bryla(prawa) {
    const pr = probki(prawa);
    const szer = (y) => {
        for (let i = 1; i < pr.length; i++) {
            const [a, b] = [pr[i - 1], pr[i]];
            if (y <= b[1])
                return Math.max(0, a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1] || 1));
        }
        return 0;
    };
    const srodek = prawa.filter(([x]) => x > 0.01);
    const obrys = krzywa([...prawa, ...odbij(srodek).reverse()], true);
    // Poprzeczna krawędź segmentu, wygięta ku tyłowi (k > 0) albo ku głowie.
    const luk = (y, k, do_ = 1) => krzywa(Array.from({ length: 9 }, (_, i) => {
        const t = (i / 4 - 1) * do_;
        const yy = y - k * t * t;
        return [t * szer(yy), yy];
    }));
    // Kreski biegną wzdłuż ciała, przy bokach dłuższe i gęstsze, po prawej ciemniej.
    const cien = (ya, yb, o = {}) => {
        const { k = 0, co = 4, baza = 0.18, bok = 0.6, s = 7 } = o;
        const los = ziarno(s + Math.round(ya * 13));
        const ile = Math.max(4, Math.round((2 * szer((ya + yb) / 2)) / co));
        let d = "";
        for (let i = 0; i < ile; i++) {
            const u = -1 + (2 * (i + 0.5)) / ile;
            const t = 0.97 * Math.sin((u * Math.PI) / 2);
            const y0 = ya - k * t * t;
            const dl = (yb - ya) * Math.min(0.94, (baza + bok * Math.abs(t) ** 1.8 * (t > 0 ? 1.2 : 0.85)) * (0.72 + 0.5 * los()));
            if (dl < 2.5)
                continue;
            d += lamana([0, 0.5, 1].map((q) => [t * szer(y0 + dl * q), y0 + dl * q]));
        }
        return d;
    };
    return { obrys, szer, luk, cien };
}
const wzdluz = (a, b) => {
    const dl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const k = [(b[0] - a[0]) / dl, (b[1] - a[1]) / dl];
    return { dl, k, pr: [-k[1], k[0]] };
};
const obok = (p, v, o) => [p[0] + v[0] * o, p[1] + v[1] * o];
export const miedzy = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// Pojedynczy człon: grubość na początku, w środku i na końcu.
export function czlon(a, b, wa, ws, wb) {
    const { pr } = wzdluz(a, b);
    const s = miedzy(a, b, 0.45);
    const g = 2 * ws - (wa + wb) / 2;
    return `M${pkt(obok(a, pr, wa))}Q${pkt(obok(s, pr, g))} ${pkt(obok(b, pr, wb))}Q${pkt(obok(b, wzdluz(a, b).k, wb))} ${pkt(obok(b, pr, -wb))}Q${pkt(obok(s, pr, -g))} ${pkt(obok(a, pr, -wa))}Z`;
}
// Noga owada: udo, goleń, stopa z kilku członów i dwa pazurki.
export function noga({ p: [biodro, kolano, kostka, koniec], w: [udo, golen], kolce = 0, stopa = 4, wlosy = true }) {
    const w = [];
    const st = wzdluz(kostka, koniec);
    for (let i = stopa - 1; i >= 0; i--)
        w.push({ r: "ksztalt", d: czlon(miedzy(kostka, koniec, i / stopa), miedzy(kostka, koniec, (i + 1) / stopa), golen * 0.5, golen * 0.62, golen * 0.55) });
    w.push({
        r: "linia",
        d: [1, -1].map((z) => krzywa([koniec, obok(obok(koniec, st.k, 5), st.pr, z * 3.5), obok(obok(koniec, st.k, 8), st.pr, z * 2)])).join(""),
    });
    const go = wzdluz(kolano, kostka);
    const uu = wzdluz(biodro, kolano);
    let kol = "";
    for (let i = 1; i <= kolce; i++) {
        const z = i % 2 ? 1 : -1;
        const s = obok(miedzy(kolano, kostka, 0.12 + (0.86 * i) / kolce), go.pr, z * golen * 0.8);
        kol += lamana([s, obok(obok(s, go.pr, z * 6.5), go.k, 8)]);
    }
    if (kol)
        w.push({ r: "linia", d: kol });
    w.push({ r: "ksztalt", d: czlon(kolano, kostka, golen * 0.75, golen, golen * 0.8) });
    w.push({ r: "ksztalt", d: czlon(biodro, kolano, udo * 0.7, udo, udo * 0.55) });
    // Cień po jednej stronie uda i goleni.
    let c = "";
    const ile = Math.round(uu.dl / 3.4);
    for (let i = 1; i < ile; i++) {
        const t = i / ile;
        const gr = udo * (0.62 + 0.38 * Math.sin(Math.PI * t)) * 0.92;
        const s = miedzy(biodro, kolano, t);
        c += lamana([obok(s, uu.pr, gr * 0.95), obok(obok(s, uu.pr, gr * 0.2), uu.k, 2.5)]);
    }
    c += lamana([obok(miedzy(kolano, kostka, 0.06), go.pr, golen * 0.3), obok(miedzy(kolano, kostka, 0.94), go.pr, golen * 0.35)]);
    w.push({ r: "kreska", d: c });
    if (wlosy) {
        let h = "";
        const ileW = Math.round(go.dl / 7);
        for (let i = 1; i < ileW; i++) {
            const s = obok(miedzy(kolano, kostka, i / ileW), go.pr, (i % 2 ? 1 : -1) * golen * 0.85);
            h += lamana([s, obok(obok(s, go.pr, (i % 2 ? 1 : -1) * 3), go.k, 4)]);
        }
        w.push({ r: "kreska", d: h });
    }
    return w;
}
// Długi czułek zwężający się ku końcowi, z drobnymi pierścieniami.
export function czulek(p, w0, w1, co = 5) {
    const s = probki(p, 10);
    const bok = (z) => s.filter((_, i) => i % 3 === 0 || i === s.length - 1).map((q, i, t) => {
        const { pr } = wzdluz(t[Math.max(0, i - 1)], t[Math.min(t.length - 1, i + 1)]);
        return obok(q, pr, z * (w0 + ((w1 - w0) * i) / (t.length - 1)));
    });
    let ring = "";
    let droga = 0;
    for (let i = 1; i < s.length; i++) {
        const { dl, pr } = wzdluz(s[i - 1], s[i]);
        droga += dl;
        if (droga >= co) {
            droga = 0;
            const g = w0 + ((w1 - w0) * i) / s.length;
            ring += lamana([obok(s[i], pr, g), obok(s[i], pr, -g)]);
        }
    }
    const lewy = bok(1);
    return [
        { r: "ksztalt", d: `${krzywa(lewy)}${krzywa(bok(-1).reverse()).replace("M", "L")}Z` },
        { r: "kreska", d: ring },
    ];
}
export const lustro = (f) => [...f(([x, y]) => [-x, y]), ...f((p) => p)];
