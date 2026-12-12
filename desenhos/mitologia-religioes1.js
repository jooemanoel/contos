// Gerador dos SVGs do primeiro lote de mitologia e religiões. Uso: node desenhos/mitologia-religioes1.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, pessoa, chao, estrela, estrelas, lua, agua, flor, gato, rato } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const brilho = (x, y, r = 6) => estrela(x, y, r);
// Pessoa sentada no chão, de pernas cruzadas. Base em (0,0), topo da cabeça em -106 (adulto).
const sentado = ({ cabelo = "curto", extra = "", topo = "", bracos = `<path d="M-13 -70 Q-34 -44 -26 -22 M13 -70 Q34 -44 26 -22"/>` } = {}) => {
  const cab = p.cabeloDe(cabelo, 14, -92);
  return `<path d="M-44 0 Q-66 -14 -34 -22 H34 Q66 -14 44 0 Z" ${B}/><path d="M-20 -10 q20 -11 40 0"/><path d="M-13 -77 L-24 -20 Q0 -12 24 -20 L13 -77 Z" ${B}/>${bracos}<circle cx="0" cy="-92" r="14" ${B}/>${cab}<circle cx="-5.4" cy="-92" r="1.6" ${C}/><circle cx="5.4" cy="-92" r="1.6" ${C}/><path d="M-4 -86 q4 4 8 0"/>${topo}${extra}`;
};
const coluna = (x, y, alt) => `<path d="M${x - 11} ${y} V${y - alt} H${x + 11} V${y} Z M${x - 16} ${y - alt} h32 v-8 h-32 Z M${x - 16} ${y} h32 v-7 h-32 Z" ${B}/><path d="M${x - 4} ${y - 12} V${y - alt + 5} M${x + 4} ${y - 12} V${y - alt + 5}"/>`;

// ---------- Rei Midas ----------
const MI = pasta("o-rei-midas");
const midas = (o = {}) => pessoa({ cabelo: "curto", chapeu: "coroa", barba: true, roupa: "manto", braco: "frente", ...o });
const filha = (o = {}) => pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", ...o });
const roseira = (x, y, s = 1) =>
  g(x, y, `<path d="M0 0 V-26"/><path d="M0 -20 C-34 -18 -36 -56 -10 -58 C0 -74 26 -70 28 -52 C44 -40 30 -18 0 -20 Z" ${B}/>${[[-14, -38], [6, -52], [16, -34], [-2, -30]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" ${B}/><path d="M${a - 3} ${b} q3 -5 5 0 q-2 4 -4 1"/>`).join("")}`, s !== 1 ? `scale(${s})` : "");
svg(MI + "1.svg", "O rei Midas no jardim, tocando nas rosas, que viram ouro", `
${sol(40, 38)}
${coluna(300, 200, 130)}${coluna(372, 200, 130)}<path d="M276 62 H396 V50 H276 Z" ${B}/><path d="M276 50 L336 22 L396 50 Z" ${B}/>
${chao(206, 4)}
${g(130, 244, midas())}
${roseira(212, 244, 1.25)}${roseira(320, 248, 1)}${roseira(48, 248, 1)}
${brilho(180, 132, 7)}${brilho(206, 140, 5)}${brilho(250, 152, 7)}${brilho(232, 132, 4)}${brilho(264, 180, 5)}${brilho(176, 190, 5)}
`);
svg(MI + "2.svg", "O rei Midas ajoelhado, triste, diante da filha que virou estátua de ouro", `
${coluna(40, 232, 180)}${coluna(360, 232, 180)}<path d="M16 44 H384"/>
${chao(236, 0)}
<path d="M222 250 h76 v-14 h-76 Z" ${B}/>
${g(260, 236, filha({ braco: "frenteEsq" }), "scale(1.25)")}
${[[214, 120], [308, 112], [318, 170], [290, 92], [212, 178]].map(([x, y], i) => brilho(x, y, i % 2 ? 5 : 7)).join("")}
<path d="M112 250 Q108 206 134 188 H156 Q172 214 170 236 H190 V250 Z" ${B}/><path d="M122 220 q22 8 46 0"/>
<path d="M152 196 Q176 196 192 176"/><circle cx="194" cy="173" r="3.5" ${B}/>
<circle cx="146" cy="170" r="14" ${B}/>
<path d="M133 172 Q132 194 146 200 Q160 194 159 172 Q153 178 146 177 Q139 178 133 172 Z" ${B}/>
<path d="M134 160 L134 146 L140 153 L146 142 L152 153 L158 146 L158 160 Z" ${B}/>
<circle cx="141" cy="168" r="1.6" ${C}/><circle cx="152" cy="168" r="1.6" ${C}/><path d="M137 163 l6 -2 M156 163 l-6 -2"/><path d="M156 172 q3 5 0 7 q-3 -2 0 -7"/>
`);
svg(MI + "capa.svg", "O rei Midas com a mão estendida para uma maçã dourada", `
${coluna(42, 282, 210)}${coluna(358, 282, 210)}<path d="M14 56 H386"/>
${chao(284, 0)}
${g(150, 288, midas(), "scale(1.6)")}
<path d="M240 282 V206 H330 V282 M230 206 H340 V196 H230 Z" ${B}/>
<path d="M278 196 q-20 0 -20 -20 q0 -18 20 -13 q20 -5 20 13 q0 20 -20 20 Z" ${B}/><path d="M278 164 q0 -8 5 -12 M279 158 q10 -8 16 -2 q-8 7 -16 2"/>
${brilho(246, 142, 8)}${brilho(312, 152, 8)}${brilho(276, 132, 6)}${brilho(318, 182, 5)}${brilho(224, 120, 5)}
`, 300);

// ---------- Thor ----------
const TH = pasta("o-martelo-de-thor");
const martelo = (x, y, s = 1, giro = 0) => g(x, y, `<path d="M-4 0 V-34 H4 V0 Z" ${B}/><path d="M-22 -32 V-56 H22 V-32 Z" ${B}/><path d="M-14 -32 v-24 M14 -32 v-24 M-4 -8 h8 M-4 -16 h8"/>`, `rotate(${giro}) scale(${s})`);
const raio = (x, y, s = 1) => g(x, y, `<path d="M0 0 L-16 34 L-3 32 L-14 64 L16 24 L3 26 L14 0 Z" ${B}/>`, `scale(${s})`);
const bravo = `<path d="M-10 -119 l7 3 M10 -119 l-7 3"/>`;
const capa = `<path d="M-14 -95 L-34 -10 L34 -10 L14 -95 Z" ${B}/>`;
const thor = (o = {}) => capa + pessoa({ cabelo: "comprido", barba: true, roupa: "tunica", ...o });
// Noiva: véu atrás, grinalda de flores, a barba escapando e o colar.
const noiva = (braco = "cintura") => pessoa({ cabelo: "veu", barba: true, roupa: "vestido", braco, extra: `${bravo}<path d="M-18 -112 Q-40 -60 -34 -10 M18 -112 Q40 -60 34 -10"/>${[[-11, -124], [0, -128], [11, -124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" ${B}/><circle cx="${x}" cy="${y}" r="1" ${C}/>`).join("")}<path d="M-20 -20 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0"/>` });
const loki = (braco = "baixo") => pessoa({ cabelo: "nenhum", chapeu: "capuz", roupa: "vestido", braco, extra: `<path d="M-9 -44 h18 v28 h-18 Z" ${B}/><path d="M-8 -118 q3 -3 6 0 M2 -118 q3 -3 6 0"/>` });
svg(TH + "1.svg", "Thor emburrado, de vestido de noiva e véu, ao lado de Loki vestido de criada", `
<path d="M0 40 H400 M30 40 V236 M370 40 V236"/>
<path d="M56 70 h50 v60 h-50 Z M81 70 v60 M56 100 h50"/><path d="M60 126 l14 -18 l10 12 l8 -8 l12 14"/>
<path d="M300 236 V92 Q330 62 360 92 V236 Z" ${B}/><path d="M308 228 V98 Q330 76 352 98 V228 Z"/><path d="M318 120 l12 -14 M318 140 l22 -26"/>
${chao(238, 0)}
${g(170, 246, noiva(), "scale(1.25)")}
${g(258, 246, loki("frenteEsq"), "scale(1.05)")}
`);
const pratoPeixe = (x, y) => `<path d="M${x - 24} ${y} h48 l-6 6 h-36 Z" ${B}/><path d="M${x - 14} ${y - 5} h26 M${x - 8} ${y - 10} v10 M${x - 1} ${y - 11} v12 M${x + 6} ${y - 10} v10 M${x - 14} ${y - 5} l-7 -5 v10 Z"/><circle cx="${x + 15}" cy="${y - 5}" r="4" ${B}/>`;
const barril = (x, y) => `<path d="M${x - 14} ${y} Q${x - 20} ${y - 18} ${x - 14} ${y - 36} H${x + 14} Q${x + 20} ${y - 18} ${x + 14} ${y} Z" ${B}/><path d="M${x - 17} ${y - 10} h34 M${x - 17} ${y - 26} h34"/>`;
svg(TH + "2.svg", "No banquete, o gigante Thrym se espanta com a noiva, que comeu o boi e os salmões", `
<path d="M0 30 L60 16 M400 30 L340 16 M60 16 H340"/>
${g(292, 262, pessoa({ cabelo: "espetado", barba: true, roupa: "manto", braco: "cima", extra: `<path d="M-10 -121 q4 -5 8 -1 M2 -122 q4 -4 8 1"/>` }), "scale(1.5)")}
${g(136, 254, noiva("baixo"), "scale(1.15)")}
${g(48, 254, loki("frente"), "scale(1)")}
<path d="M96 196 H384 V208 H96 Z M112 208 V252 M368 208 V252" ${B}/>
${pratoPeixe(126, 190)}${pratoPeixe(186, 190)}${pratoPeixe(246, 190)}
<path d="M318 196 q-3 -24 14 -24 q18 0 14 24 Z" ${B}/><path d="M338 176 l14 -14 M350 158 a4 4 0 1 1 6 6"/>
${barril(180, 252)}${barril(222, 252)}${barril(264, 252)}
<path d="M0 254 H400"/>
`);
svg(TH + "capa.svg", "Thor, de barba e capa, erguendo o martelo entre raios e nuvens", `
${nuvem(50, 70, 1.5)}${nuvem(290, 66, 1.5)}
${raio(80, 84, 1.1)}${raio(340, 74, 1.1)}
<path d="M0 260 L60 190 L110 236 L170 180 M240 190 L300 230 L350 176 L400 240"/>
${chao(282, 8)}
${martelo(237, 120, 1.15, 12)}
${g(200, 284, thor({ braco: `<path d="M-14 -90 L-28 -70 L-15 -56 M14 -90 Q30 -94 25 -110"/><circle cx="25" cy="-113" r="4" ${B}/>` }), "scale(1.55)")}
`, 300);

// ---------- Barco do Sol ----------
const RA = pasta("o-barco-do-sol");
const piramide = (x, y, s) => `<path d="M${x - 60 * s} ${y} L${x} ${y - 80 * s} L${x + 60 * s} ${y} Z" ${B}/><path d="M${x} ${y - 80 * s} L${x + 22 * s} ${y} M${x - 45 * s} ${y - 20 * s} H${x - 20 * s} M${x - 28 * s} ${y - 42 * s} H${x - 8 * s}"/>`;
const barco = `<path d="M-120 -52 Q-112 0 -64 0 H64 Q112 0 120 -52 Q104 -20 62 -18 H-62 Q-104 -20 -120 -52 Z" ${B}/><path d="M-120 -52 q-8 -12 4 -16 M120 -52 q8 -12 -4 -16 M-84 -15 l4 13 M-50 -18 v18 M50 -18 v18 M84 -15 l-4 13"/>`;
const ra = (braco = "frente") =>
  pessoa({
    cabelo: "nenhum", roupa: "tunica", braco,
    extra: `<path d="M-18 -84 V-112 Q-18 -133 3 -133 Q20 -132 24 -120 Q36 -116 33 -103 Q28 -110 20 -108 Q18 -97 10 -96 L12 -84 Z" ${B}/><path d="M24 -120 Q18 -114 20 -108 M-11 -86 V-110 M-4 -86 V-104"/><circle cx="10" cy="-117" r="2.4" ${C}/><path d="M3 -117 q7 -8 14 -2 M10 -113 q-1 6 -6 8"/><circle cx="2" cy="-148" r="15" ${B}/><path d="M2 -169 v-6 M-19 -148 h-6 M23 -148 h6 M-13 -163 l-5 -5 M17 -163 l5 -5"/>`,
  });
const junco = (x, y) => `<path d="M${x} ${y} q-2 -22 -6 -36 M${x} ${y} v-44 M${x} ${y} q2 -22 8 -34"/><path d="M${x - 8} ${y - 48} a8 8 0 0 1 16 0 Z" ${B}/>`;
svg(RA + "1.svg", "Merit e o avô sentados na beira do Nilo, vendo o Sol se pôr atrás das pirâmides", `
<circle cx="250" cy="112" r="34"/><path d="M250 66 v-12 M204 112 h-12 M296 112 h12 M217 79 l-9 -9 M283 79 l9 -9"/>
${piramide(190, 150, 1)}${piramide(310, 150, 0.8)}
<path d="M0 150 H400 M190 172 q16 -5 32 0 q16 5 32 0 M290 166 q16 -5 32 0 q16 5 32 0 M240 192 q16 -5 32 0 q16 5 32 0"/>
<path d="M0 206 Q110 190 210 214 Q300 232 400 222 V260 H0 Z" ${B}/>
${g(78, 250, sentado({ cabelo: "careca", bracos: `<path d="M-13 -70 Q-34 -44 -26 -22 M13 -70 Q34 -62 50 -44"/>` }), "scale(1.05)")}
${g(156, 252, sentado({ cabelo: "comprido", bracos: `<path d="M-13 -70 Q-34 -44 -26 -22 M13 -70 Q34 -74 42 -96"/><circle cx="43" cy="-99" r="4" ${B}/>` }), "scale(0.78)")}
${junco(340, 244)}${junco(368, 248)}${junco(300, 248)}
`);
const apofis = `<path d="M400 226 Q372 244 350 222 Q330 200 344 170 Q362 136 336 112 Q318 96 296 104 Q276 108 268 122 Q290 134 306 130 Q320 130 314 152 Q298 196 320 232 Q346 270 400 254 Z" ${B}/><circle cx="300" cy="112" r="2.6" ${C}/><path d="M268 122 l-14 4 l-7 -5 M254 126 l-5 7"/><path d="M324 124 l12 -6 M326 144 l16 0 M318 168 l20 4 M312 192 l20 2 M320 216 l18 -8 M340 238 l10 -14 M368 248 l4 -16"/>`;
svg(RA + "2.svg", "O barco de Rá no rio escuro, com os amigos a bordo, diante da serpente Apófis", `
${estrelas([[24, 24], [70, 44], [196, 22], [250, 50], [376, 30], [330, 60], [110, 18]])}
<path d="M0 206 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0"/>
${g(64, 200, pessoa({ cabelo: "curto", roupa: "tunica", braco: "frente" }), "scale(0.72)")}
<path d="M96 128 L70 236"/><path d="M74 218 L64 240 L76 242 Z" ${B}/>
${g(126, 202, ra("baixo"), "scale(0.85)")}
${g(188, 200, pessoa({ cabelo: "curto", roupa: "tunica", braco: "frente", sorriso: true }), "scale(0.78)")}
${apofis}
<path d="M222 136 Q252 168 300 160 M222 136 Q250 182 304 184 M250 160 l-4 12 M274 162 l-4 18 M292 161 l-2 22"/>
${g(130, 222, barco)}
<path d="M0 238 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0"/>
`);
svg(RA + "capa.svg", "Rá, com cabeça de falcão e o disco do Sol, navegando pelo céu sobre as pirâmides", `
${nuvem(30, 66, 1.2)}${nuvem(330, 90, 1.2)}${passaro(86, 100)}${passaro(310, 44)}
${g(196, 186, ra("frente"), "scale(0.98)")}
${g(132, 182, gato, "scale(0.95)")}
${g(200, 202, barco, "scale(1.3)")}
${nuvem(20, 232, 1.2)}${nuvem(120, 240, 1.2)}${nuvem(230, 238, 1.2)}${nuvem(330, 230, 1.2)}
${piramide(90, 290, 0.6)}${piramide(200, 290, 0.5)}${piramide(310, 290, 0.65)}
<path d="M0 290 H400"/>
`, 300);

// ---------- Ganesha ----------
const GA = pasta("ganesha-e-a-volta-ao-mundo");
const maosJuntas = `<path d="M-15 -56 Q-30 -40 -4 -38 M15 -56 Q30 -40 4 -38"/><path d="M-4 -34 L0 -48 L4 -34 Z" ${B}/>`;
const bracosGa = `<path d="M-15 -56 Q-34 -46 -30 -30 M15 -56 Q34 -46 30 -30"/><circle cx="-30" cy="-27" r="3.5" ${B}/><circle cx="30" cy="-27" r="3.5" ${B}/>`;
const ganesha = (bracos = bracosGa) => `
<path d="M-10 -18 L-12 0 M10 -18 L12 0 M-19 1 h9 M10 1 h9"/>
<path d="M-15 -64 Q-36 -40 -26 -12 H26 Q36 -40 15 -64 Z" ${B}/><path d="M-30 -30 Q0 -16 30 -30 M-8 -22 L-4 -12 M8 -22 L4 -12"/>
${bracos}
<path d="M-15 -98 Q-50 -116 -48 -84 Q-46 -62 -16 -74 Z M15 -98 Q50 -116 48 -84 Q46 -62 16 -74 Z" ${B}/><path d="M-22 -92 Q-42 -100 -40 -82 M22 -92 Q42 -100 40 -82"/>
<circle cx="0" cy="-86" r="21" ${B}/>
<path d="M-15 -101 L-17 -118 L-7 -110 L0 -128 L7 -110 L17 -118 L15 -101 Q0 -108 -15 -101 Z" ${B}/><circle cx="0" cy="-112" r="2"/>
<circle cx="-9" cy="-90" r="1.8" ${C}/><circle cx="9" cy="-90" r="1.8" ${C}/><path d="M0 -100 v6"/>
<path d="M-9 -74 q-8 4 -9 12 q8 -1 12 -8 Z M9 -74 q5 2 6 5 l-8 1 Z" ${B}/>
<path d="M-7 -84 Q-9 -58 1 -50 Q14 -46 18 -58 Q11 -54 8 -60 Q5 -68 7 -84" ${B}/><path d="M-6 -74 h11 M-6 -66 h12"/>`;
const pena = (a, r) => {
  const x = -12 + r * Math.cos((a * Math.PI) / 180), y = -24 - r * Math.sin((a * Math.PI) / 180);
  return `<path d="M-12 -24 L${x.toFixed(1)} ${y.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" ${B}/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3"/>`;
};
const pavao = (pernas = true) => `${[195, 175, 155, 135, 115].map((a) => pena(a, 62)).join("")}
${pernas ? `<path d="M-2 -10 V0 M8 -10 V0 M-6 1 h8 M4 1 h8"/>` : `<path d="M-6 -12 l-12 8 M2 -11 l-12 9"/>`}
<path d="M-22 -24 Q-14 -40 6 -38 Q20 -40 22 -60 Q22 -72 32 -72 Q41 -72 40 -62 Q38 -30 22 -16 Q0 -2 -22 -24 Z" ${B}/><path d="M40 -66 l10 4 l-10 3"/><circle cx="33" cy="-65" r="1.6" ${C}/><path d="M30 -72 l-4 -10 M33 -72 v-11 M36 -71 l5 -9"/><circle cx="26" cy="-84" r="2"/><circle cx="33" cy="-85" r="2"/><circle cx="42" cy="-82" r="2"/><path d="M-14 -26 Q2 -34 12 -22 Q0 -14 -14 -26"/>`;
const kartikeya = (o = {}) => pessoa({ crianca: true, cabelo: "curto", chapeu: "coroa", roupa: "tunica", ...o });
const nevadas = (y) => `<path d="M-10 ${y} L60 ${y - 90} L110 ${y - 30} L200 ${y - 130} L290 ${y - 30} L340 ${y - 84} L410 ${y}"/><path d="M42 ${y - 67} l10 8 l8 -8 l10 10 l12 -10 M174 ${y - 101} l12 10 l14 -12 l12 12 l14 -10 M324 ${y - 66} l8 8 l8 -8 l8 8 l8 -8"/>`;
const manga = (x, y, s = 1) => g(x, y, `<path d="M0 0 Q-16 -4 -14 -18 Q-12 -32 4 -30 Q18 -26 15 -12 Q12 2 0 0 Z" ${B}/><path d="M4 -30 q0 -6 4 -8 M6 -35 q10 -6 14 2 q-8 4 -14 -2"/>`, `scale(${s})`);
svg(GA + "1.svg", "Kartikeya saindo voando no pavão, enquanto Ganesha olha, ao lado do ratinho", `
${nevadas(206)}
${nuvem(40, 60, 1.1)}${nuvem(340, 130, 0.9)}
${chao(236, 6)}
${g(256, 108, kartikeya({ braco: "frente" }), "scale(0.85)")}
${g(270, 130, pavao(false), "rotate(-10) scale(1.1)")}
${g(110, 248, ganesha(), "scale(1.05)")}
${g(212, 246, rato, "scale(1.25)")}
`);
const shiva = sentado({ cabelo: "coque", extra: `<path d="M9 -112 a7 7 0 1 0 8 8 a6 6 0 0 1 -8 -8 Z" ${B}/><path d="M0 -102 v5 M-11 -75 Q0 -56 11 -75"/>` });
const parvati = sentado({ cabelo: "comprido", topo: `<path d="M-12 -101 L-13 -116 L-6 -109 L0 -120 L6 -109 L13 -116 L12 -101 Z" ${B}/>`, extra: `<path d="M-11 -75 Q0 -62 11 -75 M11 -72 Q-12 -50 -20 -22"/><circle cx="0" cy="-99" r="1.3" ${C}/>` });
svg(GA + "2.svg", "Ganesha e o ratinho andando em volta de Shiva e Parvati, que estão sentados lado a lado", `
${nevadas(180)}
${chao(206, 4)}
<ellipse cx="200" cy="222" rx="184" ry="30" stroke-dasharray="7 7"/>
<path d="M86 218 Q82 196 108 194 H290 Q316 196 312 218 Z" ${B}/>
${g(150, 200, shiva, "scale(1.05)")}${g(248, 200, parvati)}
${g(346, 254, ganesha(maosJuntas), "scale(0.9)")}
${g(270, 256, rato, "scale(1.1)")}
<path d="M66 252 l-12 -9 l14 -5"/>
`);
svg(GA + "capa.svg", "Ganesha sorrindo, com a manga dourada e o ratinho ao lado", `
${nevadas(230)}
${sol(350, 50)}
${chao(280, 6)}
${flor(50, 288, 1.1)}${flor(82, 292, 0.9)}${flor(362, 290, 1.1)}
${g(190, 286, ganesha(`<path d="M-15 -56 Q-34 -46 -30 -30 M15 -56 Q40 -40 58 -52"/><circle cx="-30" cy="-27" r="3.5" ${B}/><circle cx="60" cy="-53" r="3.5" ${B}/>`), "scale(1.75)")}
${manga(295, 192, 1.4)}
${brilho(330, 138, 7)}${brilho(334, 176, 5)}${brilho(292, 128, 5)}
${g(304, 284, rato, "scale(1.7)")}
`, 300);

// ---------- Sidarta ----------
const SI = pasta("sidarta-e-o-cisne");
const cisne = (atadura = false) => `
<path d="M-42 -24 Q-22 -38 4 -32 Q24 -28 22 -12 Q12 0 -10 0 Q-34 -2 -42 -24 Z" ${B}/>
<path d="M4 -24 Q24 -36 16 -54 Q10 -76 27 -78 Q39 -78 39 -68 Q30 -70 28 -60 Q38 -36 20 -12" ${B}/>
<path d="M38 -73 l12 5 l-12 3 Z" ${B}/><circle cx="31" cy="-71" r="1.6" ${C}/>
<path d="M-34 -22 Q-10 -36 10 -20 Q-6 -6 -34 -22 Z" ${B}/><path d="M-22 -21 q12 -5 22 1"/>
${atadura ? `<path d="M-14 -31 L-4 -9 L6 -13 L-4 -32 Z" ${B}/><path d="M-11 -24 l10 -4 M-8 -17 l10 -4"/>` : ""}`;
const cisneVoando = (x, y, s = 1) => g(x, y, `<path d="M-24 2 Q0 -10 22 -4 Q40 -14 54 -10 Q60 -8 56 -3 Q44 -4 26 5 Q0 14 -24 2 Z" ${B}/><path d="M58 -8 l9 2 l-10 3"/><circle cx="53" cy="-7" r="1" ${C}/><path d="M-8 -4 Q-30 -30 -18 -46 Q4 -34 12 -4 Z" ${B}/><path d="M-12 -34 Q-2 -22 2 -6"/><path d="M4 -5 Q6 -32 24 -40 Q26 -20 16 -4"/>`, s !== 1 ? `scale(${s})` : "");
const sidarta = (o = {}) => pessoa({ crianca: true, cabelo: "coque", roupa: "tunica", ...o });
const arvorao = `<path d="M44 236 Q60 190 50 130 H82 Q78 190 98 236 Z" ${B}/><path d="M62 150 Q60 190 66 226"/><path d="M66 136 C0 146 -16 90 18 74 C10 30 60 12 86 30 C120 6 166 30 152 66 C184 92 152 140 104 132 C92 144 78 142 66 136 Z" ${B}/><path d="M30 92 q7 -6 14 0 M70 60 q7 -6 14 0 M110 88 q7 -6 14 0 M60 112 q7 -6 14 0 M116 50 q7 -6 14 0"/>`;
svg(SI + "1.svg", "Sidarta sentado debaixo da árvore, com o cisne machucado no colo", `
${cisneVoando(250, 52, 0.6)}${cisneVoando(310, 78, 0.55)}${cisneVoando(326, 36, 0.5)}
${arvorao}
${chao(234, 4)}
<path d="M150 250 Q130 238 160 230 H228 Q258 238 238 250 Z" ${B}/><path d="M176 240 q18 -10 36 0"/>
<path d="M180 172 L170 232 H218 L208 172 Z" ${B}/>
<circle cx="194" cy="134" r="6" ${B}/><circle cx="194" cy="156" r="16" ${B}/><path d="M178 154 Q180 136 194 138 Q208 136 210 154"/><circle cx="188" cy="158" r="1.7" ${C}/><circle cx="201" cy="158" r="1.7" ${C}/><path d="M190 164 q5 4 10 0"/>
${g(206, 240, cisne(true), "scale(1.05)")}
<path d="M182 184 Q164 206 178 220 M206 182 Q222 192 218 206"/><circle cx="180" cy="222" r="4" ${B}/><circle cx="217" cy="209" r="4" ${B}/>
${flor(368, 246)}${flor(22, 252, 0.9)}${grama([[268, 252], [366, 252], [120, 252]])}
<path d="M286 238 L340 226 M286 238 l8 -6 M286 238 l9 3 M334 222 l8 -4 M336 230 l9 0"/>
`);
svg(SI + "2.svg", "Na sala do palácio, a sábia mais velha fala, entre Sidarta com o cisne e Devadatta com o arco", `
${coluna(26, 226, 180)}${coluna(374, 226, 180)}
<path d="M40 38 Q110 84 200 38 Q290 84 360 38 M0 38 H400"/>
${g(124, 208, pessoa({ cabelo: "turbante", barba: true, roupa: "manto" }), "scale(0.72)")}${g(276, 208, pessoa({ cabelo: "turbante", roupa: "manto" }), "scale(0.72)")}
${chao(230, 0)}
${g(200, 240, pessoa({ cabelo: "coque", roupa: "manto", braco: "acenando", oculos: false, extra: `<path d="M-7 -118 q2 -2 4 0 M4 -118 q2 -2 4 0"/>` }), "scale(1.08)")}
<path d="M176 178 V244 M176 178 q-2 -10 -10 -6"/>
${g(86, 250, sidarta({ braco: `<path d="M-10 -60 Q-22 -46 -8 -34 M10 -60 Q24 -50 20 -36"/>` }), "scale(1.05)")}
${g(92, 236, cisne(true), "scale(0.72)")}
${g(296, 250, pessoa({ crianca: true, cabelo: "curto", roupa: "tunica", sorriso: false, braco: "frente", extra: `<path d="M-9 -84 l6 2 M9 -84 l-6 2"/>` }), "scale(1.05)")}
<path d="M338 140 Q366 184 338 228 M338 140 V228"/>
`);
svg(SI + "capa.svg", "O príncipe Sidarta de braços abertos, soltando o cisne, que voa", `
${sol(60, 56)}${nuvem(300, 120, 1.1)}
<path d="M0 220 L70 150 L120 190 L190 124 L270 196 L330 152 L400 214"/>
${chao(280, 6)}
${cisneVoando(224, 100, 1.8)}
${g(150, 286, sidarta({ braco: "cima" }), "scale(1.75)")}
${flor(300, 286, 1.2)}${flor(340, 290)}${flor(52, 288, 1.1)}${grama([[250, 290], [92, 290], [372, 290]])}
`, 300);

// ---------- Obaluaê ----------
const OB = pasta("obaluae-e-a-chuva-de-pipoca");
const pipoca = (x, y, s = 1) => g(x, y, `<path d="M-6 3 q-6 -5 0 -9 q1 -7 7 -4 q7 -2 6 4 q6 4 0 8 q-1 6 -7 3 q-5 3 -6 -2 Z" ${B}/><path d="M-1 -2 q2 2 4 0"/>`, `scale(${s}) rotate(${(x * 7) % 90})`);
const franja = (x1, y1, x2, y2, n) => Array.from({ length: n + 1 }, (_, i) => `M${(x1 + ((x2 - x1) * i) / n).toFixed(1)} ${y1} L${(x1 * 1.15 + ((x2 - x1) * 1.15 * i) / n).toFixed(1)} ${y2}`).join(" ");
// Roupa de palha: capuz comprido que cobre a cabeça e o corpo, com a saia de palha embaixo.
const palha = (mao = "") => `
<path d="M-9 -24 L-9 0 M9 -24 L9 0 M-17 1 h8 M9 1 h8"/>
<path d="M-18 -64 L-36 -16 L-28 -20 L-21 -13 L-14 -19 L-7 -12 L0 -19 L7 -12 L14 -19 L21 -13 L28 -20 L36 -16 L18 -64 Z" ${B}/><path d="${franja(-14, -56, 14, -24, 5)}"/>
${mao}
<path d="M0 -134 Q-24 -126 -28 -52 L-21 -58 L-14 -50 L-7 -57 L0 -49 L7 -57 L14 -50 L21 -58 L28 -52 Q24 -126 0 -134 Z" ${B}/>
<path d="M-18 -104 Q0 -96 18 -104 M-15 -96 L-18 -66 M-8 -93 L-9 -64 M0 -92 V-62 M8 -93 L9 -64 M15 -96 L18 -66 M0 -126 V-106 M-7 -122 L-10 -108 M7 -122 L10 -108"/>
<path d="M0 -134 l-7 -12 M0 -134 v-14 M0 -134 l7 -12"/>`;
const conta = (y) => `<path d="M-10 ${y} Q0 ${y + 16} 10 ${y}"/><circle cx="0" cy="${y + 8}" r="2.2" ${B}/><circle cx="-6" cy="${y + 5}" r="2" ${B}/><circle cx="6" cy="${y + 5}" r="2" ${B}/>`;
const iansa = (o = {}) => pessoa({ cabelo: "crespo", chapeu: "coroa", roupa: "vestido", extra: conta(-95) + `<path d="M-22 -18 q6 6 11 0 q6 6 11 0 q6 6 11 0 q6 6 11 0"/>`, ...o });
const tambor = (x, y, s = 1) => g(x, y, `<path d="M-13 -50 L-8 0 H8 L13 -50 Z" ${B}/><ellipse cx="0" cy="-50" rx="13" ry="5" ${B}/><path d="M-12 -38 L-4 -30 L4 -38 L11 -30 M-10 -14 h20"/>`, `scale(${s})`);
const bandeirinhas = (y) => `<path d="M0 ${y} Q100 ${y + 22} 200 ${y} Q300 ${y + 22} 400 ${y}"/>` + [30, 66, 102, 138, 172, 230, 266, 302, 338, 372].map((x) => { const t = (x % 200) / 200; const yy = y + 44 * t * (1 - t); return `<path d="M${x - 7} ${yy.toFixed(1)} h14 l-7 14 Z" ${B}/>`; }).join("");
const vento = (x, y, s = 1) => g(x, y, `<path d="M0 0 q40 -14 70 0 q18 10 6 20 q-12 4 -12 -8 M-10 16 q30 -8 52 2"/>`, `scale(${s})`);
svg(OB + "1.svg", "Ogum entregando a Obaluaê a roupa de palha, do lado de fora da festa", `
${estrelas([[30, 30], [80, 54], [170, 26], [130, 74]])}${lua(210, 48, 14)}
<path d="M262 236 V90 H400 V236 Z" ${B}/><path d="M246 94 L330 34 L414 94 Z" ${B}/><path d="M270 86 l20 -24 M300 86 l14 -34 M330 86 V44 M360 86 l-14 -34"/>
<path d="M296 236 V130 H366 V236 Z" ${B}/>${g(326, 234, iansa({ braco: "cima" }), "scale(0.6)")}${tambor(354, 235, 0.6)}
<path d="M384 120 q5 -3 5 -12 M384 120 a4 3 0 1 1 -5 -3 a4 3 0 0 1 5 3 M250 128 q5 -3 5 -12 M250 128 a4 3 0 1 1 -5 -3 a4 3 0 0 1 5 3"/>
${chao(236, 0)}
${g(62, 246, pessoa({ cabelo: "crespo", roupa: "bermuda", braco: "frente", sorriso: true, extra: `<path d="M-8 -82 h2 M6 -74 h2 M-4 -64 h2 M9 -58 h2 M-11 -56 h2 M0 -86 h2"/>` }), "scale(1.02)")}
${g(200, 246, pessoa({ cabelo: "curto", chapeu: "coroa", roupa: "tunica", barba: true, braco: "frenteEsq", extra: `<path d="M-14 -90 L16 -54"/>` }), "scale(1.08)")}
<path d="M134 136 Q112 142 112 206 L119 199 L126 207 L133 199 L140 207 L147 199 L154 206 Q156 142 134 136 Z" ${B}/><path d="M118 168 Q134 174 150 168 M122 174 L120 194 M130 176 V194 M138 176 V194 M146 174 L148 194 M134 136 l-5 -9 M134 136 v-10 M134 136 l5 -9"/>
`);
svg(OB + "2.svg", "Iansã e Obaluaê dançando no vento, debaixo da chuva de pipoca", `
${bandeirinhas(14)}
${chao(236, 0)}
${tambor(36, 242, 1.1)}${tambor(70, 248, 0.95)}${tambor(368, 246, 1.1)}
${vento(84, 92, 1)}${vento(236, 74, 1.1)}${vento(270, 190, 0.9)}${vento(80, 190, 0.7)}
${g(158, 248, iansa({ braco: `<path d="M-14 -90 Q-34 -100 -38 -118 M14 -90 L40 -84"/><circle cx="-39" cy="-121" r="3.5" ${B}/>` }), "scale(1.15)")}
${g(250, 248, pessoa({ cabelo: "crespo", roupa: "tunica", braco: `<path d="M-14 -90 L-39 -84 M14 -90 Q34 -100 38 -118"/><circle cx="39" cy="-121" r="3.5" ${B}/><circle cx="-41" cy="-84" r="3.5" ${B}/>`, extra: conta(-95) + `<path d="${franja(-18, -44, 18, -14, 8)}"/>` }), "scale(1.15)")}
${[[110, 60], [146, 80], [204, 52], [236, 66], [282, 60], [326, 66], [350, 96], [204, 96], [60, 110], [96, 136], [318, 124], [336, 160], [58, 160], [204, 184], [30, 76], [374, 140], [172, 46], [308, 92], [112, 240], [204, 244], [316, 244], [300, 220]].map(([x, y], i) => pipoca(x, y, i % 3 ? 1 : 1.25)).join("")}
`);
svg(OB + "capa.svg", "Obaluaê com a roupa de palha, rodeado de pipocas que caem como flores", `
${bandeirinhas(20)}
${chao(282, 4)}
${tambor(60, 288, 1.4)}${tambor(340, 288, 1.4)}
${g(200, 286, palha(`<path d="M-18 -84 L-44 -70 M18 -84 L44 -70"/><circle cx="-46" cy="-69" r="4" ${B}/><circle cx="46" cy="-69" r="4" ${B}/>`), "scale(1.5)")}
${[[50, 90], [96, 70], [132, 110], [80, 140], [112, 168], [40, 180], [270, 80], [312, 100], [350, 76], [288, 138], [336, 150], [366, 190], [120, 236], [284, 232], [150, 78], [250, 62], [110, 284], [290, 284], [20, 130], [380, 120]].map(([x, y], i) => pipoca(x, y, i % 2 ? 1.3 : 1.7)).join("")}
`, 300);
