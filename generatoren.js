// LuSchu Übungsecke – Aufgaben-Generatoren
// Aufgaben mit {"typ":"gen","gen":"<name>"} in einer Themen-Datei werden bei jeder Runde neu erzeugt.
(() => {
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const near = (n, min, max, k = 2) => shuffle([n - 1, n + 1, n - 2, n + 2, n + 10, n - 10].filter(x => x >= min && x <= max && x !== n)).slice(0, k);
const zahl = (frage, loesung, tipp, text, bild) => ({ typ: "zahl", frage, loesung, tipp, ...(text ? { text } : {}), ...(bild ? { bild } : {}) });
const wahl = (frage, loesung, falsche, tipp, extra = {}) => ({ typ: "auswahl", frage, optionen: shuffle([loesung, ...falsche]), loesung, tipp, ...extra });
const vgl = (a, b, tipp) => { const r = a > b ? ">" : a < b ? "<" : "="; return wahl(`Welches Zeichen passt? ${a} ☐ ${b}`, r, ["<", ">", "="].filter(x => x !== r), tipp, { bild: "🐊" }); };
const digits = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
const ZD = [["🍎", "Äpfel"], ["🐟", "Fische"], ["⭐", "Sterne"], ["🚗", "Autos"], ["🌷", "Blumen"], ["🐤", "Küken"], ["🎈", "Luftballons"], ["🍓", "Erdbeeren"], ["⚽", "Bälle"], ["🐞", "Marienkäfer"], ["🍪", "Kekse"], ["🐸", "Frösche"]];
const DICE = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const TAG = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const CLOCK_FULL = ["🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚", "🕛"];
const CLOCK_HALF = ["🕜", "🕝", "🕞", "🕟", "🕠", "🕡", "🕢", "🕣", "🕤", "🕥", "🕦", "🕧"];
const SACH_PLUS = [["🚌", "Im Bus sitzen {a} Kinder. {b} Kinder steigen ein. Wie viele Kinder sind jetzt im Bus?"], ["🍬", "Lena hat {a} Bonbons. Sie bekommt {b} dazu. Wie viele hat sie jetzt?"], ["🐟", "Im Teich schwimmen {a} Fische. {b} kommen dazu. Wie viele sind es jetzt?"], ["📚", "Im Regal stehen {a} Bücher. Papa stellt {b} dazu. Wie viele Bücher stehen jetzt im Regal?"], ["🌰", "Tim sammelt {a} Kastanien, Mia sammelt {b}. Wie viele sind es zusammen?"]];
const SACH_MINUS = [["🎈", "Auf dem Fest gibt es {a} Luftballons. {b} fliegen weg. Wie viele sind noch da?"], ["🍪", "In der Dose sind {a} Kekse. Die Kinder essen {b}. Wie viele sind noch in der Dose?"], ["🚌", "Im Bus sitzen {a} Kinder. {b} steigen aus. Wie viele sitzen noch im Bus?"], ["🖍️", "In der Schachtel sind {a} Stifte. {b} sind kaputt. Wie viele sind noch gut?"]];
const SACH_MAL = [["🐞", "Ein Marienkäfer hat 6 Beine. Wie viele Beine haben {a} Marienkäfer?", 6], ["🚲", "Ein Fahrrad hat 2 Räder. Wie viele Räder haben {a} Fahrräder?", 2], ["🖐️", "Eine Hand hat 5 Finger. Wie viele Finger haben {a} Hände?", 5], ["📦", "In einer Packung sind 10 Stifte. Wie viele Stifte sind in {a} Packungen?", 10], ["🧦", "Ein Paar sind 2 Socken. Wie viele Socken sind {a} Paar?", 2], ["🍦", "Eine Kugel Eis kostet 2 Euro. Wie viel Euro kosten {a} Kugeln?", 2], ["🌟", "An jedem Zweig hängen 5 Sterne. Wie viele Sterne hängen an {a} Zweigen?", 5]];
const SACH_ADD = [["🦁", "Am Samstag kommen {a} Besucher in den Zoo, am Sonntag {b}. Wie viele sind es zusammen?"], ["📖", "Lena liest {a} Seiten, ihr Bruder {b} Seiten. Wie viele Seiten sind das zusammen?"], ["🚂", "Ein Zug hat unten {a} Plätze und oben {b} Plätze. Wie viele Plätze sind es insgesamt?"], ["🚗", "Papa fährt am Montag {a} km und am Dienstag {b} km. Wie viele Kilometer sind das?"]];
const SACH_SUB = [["💶", "Lea hat {a} Euro gespart. Ein Fahrrad kostet {b} Euro. Wie viel Geld bleibt übrig?"], ["📖", "Ein Buch hat {a} Seiten. Tim hat {b} Seiten gelesen. Wie viele fehlen noch?"], ["🏟️", "Im Stadion sind {a} Plätze. {b} sind besetzt. Wie viele sind noch frei?"], ["🧩", "Ein Puzzle hat {a} Teile. {b} Teile sind gelegt. Wie viele fehlen noch?"]];
const fill = (s, a, b) => s.replace("{a}", a).replace("{b}", b);
const KOMBI = [["👖", "Hosen", "👕", "T-Shirts"], ["🍦", "Eissorten", "🧇", "Waffeln"], ["🧢", "Mützen", "🧣", "Schals"], ["🥪", "Brotsorten", "🧀", "Beläge"], ["🎈", "Farben", "🔷", "Formen"]];
const VW = ["Banane", "Tomate", "Sofa", "Igel", "Ente", "Mond", "Fisch", "Kerze", "Lampe", "Nudel", "Rakete", "Apfel", "Hose", "Esel", "Limo", "Kino", "Pirat", "Oma", "Uhu", "Salami"];
const VOK = "aeiouäöü";
const UNITS = [["m", "cm", 100, "1 m = 100 cm"], ["km", "m", 1000, "1 km = 1000 m"], ["kg", "g", 1000, "1 kg = 1000 g"], ["t", "kg", 1000, "1 t = 1000 kg"], ["h", "min", 60, "1 h = 60 min"], ["min", "s", 60, "1 min = 60 s"], ["cm", "mm", 10, "1 cm = 10 mm"]];
const addTip = "Rechne stellengerecht von rechts: erst die Einer, dann die Zehner, dann die Hunderter. Ist ein Ergebnis 10 oder mehr, schreib den Übertrag in die nächste Spalte.";
const subTip = "Rechne stellengerecht von rechts: Einer, Zehner, Hunderter. Reicht es nicht, hilft der Übertrag – genau wie im Unterricht.";
function add3(carry) { for (;;) { const a = ri(100, 799), b = ri(100, 899); const c = (a % 10) + (b % 10) >= 10 || (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) >= 10; if (a + b <= 999 && c === carry) return [a, b]; } }
function sub3(carry) { for (;;) { const a = ri(300, 999), b = ri(100, a - 50); const c = (a % 10) < (b % 10) || (Math.floor(a / 10) % 10) < (Math.floor(b / 10) % 10); if (c === carry) return [a, b]; } }

const G = {
  /* Klasse 2: Zahlenraum 100 */
  "plus-ohne": () => { const z = ri(1, 8) * 10, e = ri(1, 5), b = ri(1, 9 - e); return zahl(`${z + e} + ${b} = ?`, z + e + b, "Rechne nur die Einer zusammen, der Zehner bleibt gleich."); },
  "minus-ohne": () => { const z = ri(2, 9) * 10, e = ri(4, 9), b = ri(1, e - 1); return zahl(`${z + e} − ${b} = ?`, z + e - b, "Nimm nur bei den Einern weg, der Zehner bleibt gleich."); },
  "ze-plus": () => { const a = ri(1, 5) * 10 + ri(1, 4), b = ri(1, 4) * 10 + ri(1, 5); return zahl(`${a} + ${b} = ?`, a + b, "Zehner plus Zehner, Einer plus Einer."); },
  "plus-mit": () => { const a = ri(1, 8) * 10 + ri(5, 9), b = ri(10 - (a % 10) + 1, 9); return zahl(`${a} + ${b} = ?`, a + b, `Rechne erst bis zum Zehner: ${a} + ${10 - a % 10} = ${a + 10 - a % 10}, dann den Rest dazu.`); },
  "minus-mit": () => { const a = ri(2, 9) * 10 + ri(1, 4), b = ri(a % 10 + 1, 9); return zahl(`${a} − ${b} = ?`, a - b, `Rechne erst bis zum Zehner zurück: ${a} − ${a % 10} = ${a - a % 10}, dann den Rest weg.`); },
  "vgl-100": () => { const a = ri(11, 99); return vgl(a, Math.random() < .2 ? a : ri(11, 99), "Vergleiche zuerst die Zehner, dann die Einer. Das Krokodil frisst immer die größere Zahl."); },
  "zehner-nach": () => { const a = ri(1, 9) * 10 + ri(1, 9); return zahl(`Der nächste Zehner nach ${a} ist ?`, Math.ceil(a / 10) * 10, "Welche Zehnerzahl kommt als Nächstes? 10, 20, 30 …"); },
  "sach-plus": () => { const [e, s] = pick(SACH_PLUS), a = ri(12, 60), b = ri(3, 30); return zahl(`${a} + ${b} = ?`, a + b, "Rechne in Schritten: erst die Zehner, dann die Einer.", fill(s, a, b), e); },
  "sach-minus": () => { const [e, s] = pick(SACH_MINUS), a = ri(25, 90), b = ri(3, 20); return zahl(`${a} − ${b} = ?`, a - b, "Rechne in Schritten: erst bis zum Zehner, dann weiter.", fill(s, a, b), e); },
  /* Einmaleins */
  "mal-kern": () => { const a = pick([2, 5, 10]), b = ri(1, 10); return Math.random() < .5 ? zahl(`${a} · ${b} = ?`, a * b, `Zähle in ${a}er-Schritten.`) : zahl(`${b} · ${a} = ?`, a * b, `Tauschaufgabe: ${b} · ${a} = ${a} · ${b}.`); },
  "mal-alle": () => { const a = ri(2, 10), b = ri(2, 10); return zahl(`${a} · ${b} = ?`, a * b, `Hilfe: Nimm eine Kernaufgabe (mal 2, 5 oder 10) und rechne weiter.`); },
  "mal-luecke": () => { const a = ri(2, 10), b = ri(2, 10); return Math.random() < .5 ? zahl(`${a} · ? = ${a * b}`, b, `Wie oft passt die ${a} in ${a * b}? Zähle in ${a}er-Schritten.`) : zahl(`? · ${b} = ${a * b}`, a, `Wie oft passt die ${b} in ${a * b}?`); },
  "sach-mal": () => { const [e, s, f] = pick(SACH_MAL), a = ri(2, 9); return zahl(`${a} · ${f} = ?`, a * f, `${a}-mal ${f}.`, fill(s, a), e); },
  "kombi": () => { const [e1, x, e2, y] = pick(KOMBI), a = ri(2, 4), b = ri(2, 4); return zahl(`${a} · ${b} = ?`, a * b, `Kombiniere jedes der ${a} ${x} mit allen ${b} ${y}.`, `Du hast ${a} ${x} und ${b} ${y}. Wie viele verschiedene Kombinationen gibt es?`, e1.repeat(a) + " " + e2.repeat(b)); },
  /* Klasse 3: Zahlen bis 1000 */
  "hze": () => { const [h, z, e] = [ri(1, 9), ri(0, 9), ri(0, 9)]; return zahl(`${h} H + ${z} Z + ${e} E = ?`, h * 100 + z * 10 + e, "Schreibe die Ziffern in die Stellenwerttafel: Hunderter, Zehner, Einer.", null, "🧮"); },
  "stelle": () => { const n = ri(101, 989), d = digits(n), k = ri(0, 2), name = ["Hunderter", "Zehner", "Einer"][k]; return zahl(`${n}: Die ${name}ziffer ist ?`, d[k], "Hunderter – Zehner – Einer: von links nach rechts.", null, "🧮"); },
  "hunderter-plus": () => { const a = ri(1, 8) * 100, b = ri(1, 9 - a / 100) * 100; return zahl(`${a} + ${b} = ?`, a + b, "Rechne mit den Hundertern wie mit Einern: 3 H + 4 H = 7 H."); },
  "hunderter-nach": () => { const n = ri(1, 9) * 100 + ri(1, 99); return zahl(`Der nächste Hunderter nach ${n} ist ?`, Math.ceil(n / 100) * 100, "Welche Hunderterzahl kommt als Nächstes?"); },
  "vgl-1000": () => { const a = ri(100, 989); let b = a + pick([-100, -10, -1, 1, 10, 100]); if (b > 999) b = a - 10; return vgl(a, b, "Vergleiche zuerst die Hunderter, dann die Zehner, dann die Einer."); },
  "minus-zehner": () => { const a = ri(2, 9) * 100 + ri(1, 9) * 10, b = ri(1, 4) * 10; return zahl(`${a} − ${b} = ?`, a - b, "Rechne nur mit den Zehnern."); },
  "nachbar": () => { const n = ri(101, 998), vor = Math.random() < .5; return zahl(vor ? `Die Zahl vor ${n} ist ?` : `Die Zahl nach ${n} ist ?`, vor ? n - 1 : n + 1, vor ? "Eins weniger." : "Eins mehr."); },
  /* schriftlich */
  "add-ohne": () => { const [a, b] = add3(false); return zahl(`${a} + ${b} = ?`, a + b, addTip); },
  "add-mit": () => { const [a, b] = add3(true); return zahl(`${a} + ${b} = ?`, a + b, addTip); },
  "sub-ohne": () => { const [a, b] = sub3(false); return zahl(`${a} − ${b} = ?`, a - b, subTip); },
  "sub-mit": () => { const [a, b] = sub3(true); return zahl(`${a} − ${b} = ?`, a - b, subTip); },
  "sach-add": () => { const [e, s] = pick(SACH_ADD), [a, b] = add3(Math.random() < .6); return zahl(`${a} + ${b} = ?`, a + b, addTip, fill(s, a, b), e); },
  "sach-sub": () => { const [e, s] = pick(SACH_SUB), [a, b] = sub3(Math.random() < .6); return zahl(`${a} − ${b} = ?`, a - b, subTip, fill(s, a, b), e); },
  /* Größen */
  "umrechnen": () => { const [g, k, f, tip] = pick(UNITS), n = ri(1, f === 1000 ? 9 : 5); return zahl(`${n} ${g} = ? ${k}`, n * f, tip + ".", null, { m: "📏", km: "🛣️", kg: "⚖️", t: "🚚", h: "🕒", min: "⏱️", cm: "📏" }[g]); },
  "umrechnen-gemischt": () => { const [g, k, f, tip] = pick(UNITS.slice(0, 3)), n = ri(1, 5), r = ri(1, f - 1); return zahl(`${n} ${g} ${r} ${k} = ? ${k}`, n * f + r, `${tip}. Also ${n} ${g} = ${n * f} ${k}, dazu ${r} ${k}.`, null, "📏"); },
  /* Uhr */
  "uhr-lesen": () => { const h = ri(1, 12), half = Math.random() < .5; const r = half ? `halb ${h === 12 ? 1 : h + 1}` : `${h} Uhr`;
    const f = half ? [`halb ${h}`, `${h} Uhr`] : [`halb ${h}`, `${h === 12 ? 1 : h + 1} Uhr`]; return wahl("Wie spät ist es?", r, f, "Großer Zeiger auf 12: volle Stunde. Großer Zeiger auf 6: halb – der kleine Zeiger ist schon auf dem Weg zur nächsten Zahl.", { bild: (half ? CLOCK_HALF : CLOCK_FULL)[h - 1] }); },
  "uhr-dauer": () => { const h = ri(7, 17), m = pick([0, 15, 30]), d = pick([15, 30, 45, 60]); const t = (x, y) => `${x}:${String(y).padStart(2, "0")}`; const e = h * 60 + m + d;
    return zahl("? Minuten", d, "Zähle in Viertelstunden: 15, 30, 45, 60 Minuten.", `Von ${t(h, m)} Uhr bis ${t(Math.floor(e / 60), e % 60)} Uhr – wie viele Minuten sind das?`, "⏱️"); },
  /* Kalender */
  "tag-nach": () => { const i = ri(0, 6), vor = Math.random() < .5, r = TAG[(i + (vor ? 6 : 1)) % 7]; return wahl(`Welcher Tag kommt ${vor ? "vor" : "nach"} ${TAG[i]}?`, r, shuffle(TAG.filter(x => x !== r && x !== TAG[i])).slice(0, 2), "Sag die Wochentage der Reihe nach auf: Montag, Dienstag, …", { bild: "📅" }); },
  "monat-nach": () => { const i = ri(0, 11), vor = Math.random() < .5, r = MON[(i + (vor ? 11 : 1)) % 12]; return wahl(`Welcher Monat kommt ${vor ? "vor" : "nach"} ${MON[i]}?`, r, shuffle(MON.filter(x => x !== r && x !== MON[i])).slice(0, 2), "Sag die Monate der Reihe nach auf: Januar, Februar, …", { bild: "🗓️" }); },
  /* Vokale */
  "vokale-zaehlen": () => { const w = pick(VW), n = [...w.toLowerCase()].filter(c => VOK.includes(c)).length; return zahl(`„${w}“ hat ? Selbstlaute.`, n, "Zeig auf jeden Buchstaben: a, e, i, o, u sind Selbstlaute. Zähle sie."); },
  "vokal-markiert": () => { const w = pick(VW), i = ri(0, w.length - 1), ch = w[i], v = VOK.includes(ch.toLowerCase()); return wahl("Ist der markierte Buchstabe ein Selbstlaut oder ein Mitlaut?", v ? "🅰️ Selbstlaut" : "🅱️ Mitlaut", [v ? "🅱️ Mitlaut" : "🅰️ Selbstlaut"], "Selbstlaute sind a, e, i, o, u (und ä, ö, ü). Alle anderen sind Mitlaute.", { satz: w.slice(0, i) + "*" + ch + "*" + w.slice(i + 1) }); },
  /* Klasse 1: Zahlenraum 20 */
  "zr20-zaehlen": () => { const n = ri(11, 20); return wahl("Wie viele Punkte sind es?", String(n), near(n, 10, 20).map(String), "Ein voller Zehner sind 10. Zähl dann die einzelnen dazu.", { bild: "🔴".repeat(5) + " " + "🔴".repeat(5) + "\n" + "🔵".repeat(Math.min(5, n - 10)) + (n > 15 ? " " + "🔵".repeat(n - 15) : "") }); },
  "zr20-vgl": () => { const a = ri(1, 20); return vgl(a, Math.random() < .2 ? a : ri(1, 20), "Welche Zahl kommt beim Zählen später? Die ist größer."); },
  "zr20-nachbar": () => { const n = ri(2, 19), vor = Math.random() < .5; return zahl(vor ? `Der Vorgänger von ${n} ist ?` : `Der Nachfolger von ${n} ist ?`, vor ? n - 1 : n + 1, vor ? "Vorgänger: eins weniger." : "Nachfolger: eins mehr.", null, "🔢"); },
  "zerlegen-10": () => { const n = ri(4, 10), a = ri(1, n - 1); return zahl(`${n} = ${a} + ?`, n - a, `Leg ${n} Plättchen hin. ${a} sind rot – wie viele sind blau?`, null, "🔴".repeat(a) + "🔵".repeat(n - a)); },
  "ergaenzen-10": () => { const a = ri(1, 9); return zahl(`${a} + ? = 10`, 10 - a, "Wie viele fehlen bis 10? Denk an die Finger beider Hände.", null, "🖐️🖐️"); },
  "plus-10": () => { const a = ri(1, 8), b = ri(1, 10 - a); return zahl(`${a} + ${b} = ?`, a + b, "Zähl von der größeren Zahl aus weiter.", null, "🍎".repeat(a) + " " + "🍏".repeat(b)); },
  "minus-10": () => { const a = ri(3, 10), b = ri(1, a - 1); return zahl(`${a} − ${b} = ?`, a - b, `Leg ${a} hin und nimm ${b} weg.`, null, "🍪".repeat(a)); },
  "plus-20-ohne": () => { const e = ri(1, 7), b = ri(1, 9 - e); return zahl(`${10 + e} + ${b} = ?`, 10 + e + b, `Rechne erst ${e} + ${b}, der Zehner bleibt.`); },
  "minus-20-ohne": () => { const e = ri(3, 9), b = ri(1, e - 1); return zahl(`${10 + e} − ${b} = ?`, 10 + e - b, `Rechne erst ${e} − ${b}, der Zehner bleibt.`); },
  "plus-20-mit": () => { const a = ri(5, 9), b = ri(11 - a, 9); return zahl(`${a} + ${b} = ?`, a + b, `Erst bis 10: ${a} + ${10 - a} = 10, dann noch ${b - (10 - a)} dazu.`); },
  "minus-20-mit": () => { const a = ri(11, 18), b = ri(a - 9, 9); return zahl(`${a} − ${b} = ?`, a - b, `Erst bis 10: ${a} − ${a - 10} = 10, dann noch ${b - (a - 10)} weg.`); },
  "verdoppeln": () => { const a = ri(1, 10); return zahl(`${a} + ${a} = ?`, 2 * a, "Verdoppeln: zweimal die gleiche Zahl. Denk an deine Hände.", null, "🦋"); },
  "halbieren": () => { const a = ri(1, 10); return zahl(`Die Hälfte von ${2 * a} ist ?`, a, "Teile gerecht auf zwei Kinder auf.", null, "🍫".repeat(Math.min(2 * a, 12))); },
  /* Vorschule */
  "zaehlen-5": () => { const [e, n] = pick(ZD), k = ri(1, 5); return wahl(`Wie viele ${n} siehst du?`, String(k), near(k, 1, 6).map(String), "Tipp jedes Bild einmal an und zähl laut mit.", { bild: e.repeat(k) }); },
  "zaehlen-10": () => { const [e, n] = pick(ZD), k = ri(6, 10); return wahl(`Wie viele ${n} siehst du?`, String(k), near(k, 1, 10).map(String), "Tipp jedes Bild einmal an und zähl laut mit.", { bild: e.repeat(k) }); },
  "zeig-menge": () => { const [e] = pick(ZD), k = ri(2, 9); return wahl(`Wo sind genau ${k}?`, e.repeat(k), near(k, 1, 10).map(x => e.repeat(x)), `Zähl in jeder Reihe. Welche hat genau ${k}?`, { bild: String(k) }); },
  "wuerfel": () => { const k = ri(1, 6); return wahl("Welche Zahl zeigt der Würfel?", String(k), near(k, 1, 6).map(String), "Schau auf die Punkte. Erkennst du das Bild ohne zu zählen?", { bild: DICE[k - 1] }); },
  "wuerfel-plus": () => { const a = ri(1, 6), b = ri(1, 6); return wahl("Wie viele Punkte sind es zusammen?", String(a + b), near(a + b, 2, 12).map(String), "Erkenne das erste Würfelbild und zähl beim zweiten weiter.", { bild: DICE[a - 1] + " " + DICE[b - 1] }); },
  "mehr-weniger": () => { const [e] = pick(ZD), a = ri(1, 5), c = a + ri(1, 3), mehr = Math.random() < .5; return wahl(mehr ? "Wo sind mehr?" : "Wo sind weniger?", e.repeat(mehr ? c : a), [e.repeat(mehr ? a : c)], "Zähl in beiden Reihen und vergleiche.", { bild: mehr ? "⬆️" : "⬇️" }); },
  "nach-vor": () => { const n = ri(2, 9), vor = Math.random() < .5, r = vor ? n - 1 : n + 1; return wahl(vor ? `Welche Zahl kommt vor ${n}?` : `Welche Zahl kommt nach ${n}?`, String(r), near(r, 1, 10).filter(x => x !== n).map(String), "Sag die Zahlenreihe laut auf: eins, zwei, drei …", { bild: "🔢" }); }
};
/* ================= Klasse 4 Erweiterungen ================= */
const K4_UNITS = [
  ["m", "cm", 100, "1 m = 100 cm"], ["km", "m", 1000, "1 km = 1000 m"], ["kg", "g", 1000, "1 kg = 1000 g"],
  ["t", "kg", 1000, "1 t = 1000 kg"], ["l", "ml", 1000, "1 l = 1000 ml"], ["cm", "mm", 10, "1 cm = 10 mm"]
];
const K4_STELLEN = ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender", "Hunderttausender"];
const k4DigitAt = (n, posFromRight) => Math.floor(n / Math.pow(10, posFromRight)) % 10;
const K4_ICON = { m: "📏", km: "🛣️", kg: "⚖️", t: "🚚", l: "🫙", cm: "📐" };

Object.assign(G, {
  "stellenwert-mio": () => {
    const n = ri(10245, 894726), pos = ri(0, 5), name = K4_STELLEN[pos];
    return zahl(`${n}: Die ${name}ziffer ist ?`, k4DigitAt(n, pos), "Von rechts nach links: Einer, Zehner, Hunderter, Tausender, Zehntausender, Hunderttausender.", null, "🧮");
  },
  "bauen-mio": () => {
    const ht = ri(1, 8), zt = ri(0, 9), t = ri(0, 9), h = ri(0, 9), z = ri(0, 9), e = ri(0, 9);
    return zahl(`${ht} HT + ${zt} ZT + ${t} T + ${h} H + ${z} Z + ${e} E = ?`, ht * 100000 + zt * 10000 + t * 1000 + h * 100 + z * 10 + e, "Setze die Stellenwerte der Reihe nach zusammen. Leere Stellen bekommen eine 0.", null, "🧮");
  },
  "runden": () => {
    const s = pick([
      { label: "Zehner", f: 10, tip: "Schau auf die Einerstelle: 0–4 abrunden, 5–9 aufrunden." },
      { label: "Hunderter", f: 100, tip: "Schau auf die Zehnerstelle: 0–4 abrunden, 5–9 aufrunden." },
      { label: "Tausender", f: 1000, tip: "Schau auf die Hunderterstelle: 0–4 abrunden, 5–9 aufrunden." }
    ]);
    const n = ri(1250, 98749);
    return zahl(`Runde ${n} auf ${s.label}: ?`, Math.round(n / s.f) * s.f, s.tip);
  },
  "schriftlich-mal": () => {
    const a = ri(112, 489), b = ri(2, 9);
    return zahl(`${a} · ${b} = ?`, a * b, `Rechne stellenweise von rechts: erst die Einer (${(a % 10) * b}), dann Zehner, dann Hunderter – Überträge merken!`);
  },
  "schriftlich-geteilt": () => {
    const b = ri(2, 9), erg = ri(112, 498), a = erg * b;
    return zahl(`${a} : ${b} = ?`, erg, `Teile stellenweise von links nach rechts durch ${b}.`);
  },
  "umrechnen-k4": () => {
    const [g, k, f, tip] = pick(K4_UNITS);
    if (Math.random() < 0.3) {
      const eur = ri(1, 25), ct = ri(1, 9) * 10;
      return zahl(`${eur},${String(ct).padStart(2, "0")} € = ? ct`, eur * 100 + ct, "1 € = 100 ct. Erst Euro in Cent umrechnen, dann Cent dazuzählen.", null, "💶");
    }
    const n = ri(1, f === 1000 ? 12 : 8);
    return zahl(`${n} ${g} = ? ${k}`, n * f, tip + ".", null, K4_ICON[g] || "📐");
  },
  "umfang-rechteck": () => {
    const a = ri(3, 18), b = ri(2, 14);
    return zahl(`Umfang = ? cm`, 2 * (a + b), `Umfang = 2 · (${a} + ${b}) oder ${a} + ${b} + ${a} + ${b}.`, `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie groß ist sein Umfang?`, "📐");
  },
  "flaeche-rechteck": () => {
    const a = ri(3, 15), b = ri(2, 12);
    return zahl(`Flächeninhalt = ? cm²`, a * b, `Flächeninhalt eines Rechtecks = Länge · Breite (${a} · ${b}).`, `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie groß ist sein Flächeninhalt?`, "🟩");
  }
});

window.LUSCHU_GEN = (t) => { const f = G[t.gen]; if (!f) return { typ: "auswahl", frage: "Aufgabe fehlt: " + t.gen, optionen: ["ok"], loesung: "ok" }; const a = f(t); a.gen = t.gen; return a; };
window.LUSCHU_GEN_NAMES = Object.keys(G);
})();
