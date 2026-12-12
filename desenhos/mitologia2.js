// Gerador dos SVGs do segundo lote de mitologia. Uso: node desenhos/mitologia2.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, pessoa, chao, estrelas, estrela, lua, flor, montanhas } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const piso = (y = 240) => `<path d="M0 ${y} H400"/>`;
const coluna = (x, y, alt) => `<path d="M${x - 11} ${y} V${y - alt} H${x + 11} V${y} Z M${x - 16} ${y - alt} h32 v-8 h-32 Z M${x - 16} ${y} h32 v-7 h-32 Z" ${B}/><path d="M${x - 4} ${y - 12} V${y - alt + 5} M${x + 4} ${y - 12} V${y - alt + 5}"/>`;
const maoEm = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" ${B}/>`;
const raios = (x, y, r1, r2, n = 8) => `<path d="${Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return `M${(x + r1 * Math.cos(a)).toFixed(1)} ${(y + r1 * Math.sin(a)).toFixed(1)} L${(x + r2 * Math.cos(a)).toFixed(1)} ${(y + r2 * Math.sin(a)).toFixed(1)}`; }).join(" ")}"/>`;

// ---------- A caixa de Pandora ----------
const PA = pasta("a-caixa-de-pandora");
const faixa = `<path d="M-14 -117 Q0 -126 14 -117"/><path d="M-14 -96 L18 -50" />`;
const pandora = (o = {}) => pessoa({ cabelo: "coque", roupa: "vestido", ...o, extra: faixa + (o.extra ?? "") });
const arca = (x, y, s = 1, aberta = false) => g(x, y, `${aberta ? `<path d="M-40 -44 L-50 -84 H30 L40 -44 Z" ${B}/><path d="M-40 -72 H22"/>` : `<path d="M-44 -44 Q-44 -68 -20 -68 H20 Q44 -68 44 -44 Z" ${B}/><path d="M0 -68 V-44"/>`}<path d="M-42 0 V-44 H42 V0 Z" ${B}/><path d="M-42 -34 H42 M-42 -10 H42 M-30 -22 q5 -8 10 0 q5 8 10 0 M10 -22 q5 -8 10 0 q5 8 10 0"/>${aberta ? "" : `<path d="M-6 -50 h12 v14 h-12 Z" ${B}/><circle cx="0" cy="-44" r="1.6" ${C}/>`}`, `scale(${s})`);
const bichinho = (x, y, s = 1, bravo = true) => g(x, y, `<path d="M-6 -7 Q-18 -20 -22 -8 Q-16 -2 -7 -2 M6 -7 Q18 -20 22 -8 Q16 -2 7 -2" ${B}/><ellipse cx="0" cy="0" rx="9" ry="10" ${B}/><circle cx="-3" cy="-3" r="1.3" ${C}/><circle cx="3" cy="-3" r="1.3" ${C}/><path d="${bravo ? "M-3 4 q3 -3 6 0" : "M-3 3 h6"} M-7 -7 l4 2 M7 -7 l-4 2 M0 10 v6 M-3 -10 l-3 -5 M3 -10 l3 -5"/>`, `scale(${s})`);
svg(PA + "capa.svg", "Pandora ao lado da caixa, com a luzinha da esperança voando no alto", `
${coluna(36, 282, 220)}${coluna(364, 282, 220)}<path d="M8 50 H392"/>${piso(284)}
${g(140, 288, pandora({ braco: "acenando" }), "scale(1.7)")}
${arca(272, 284, 1.35, true)}
${raios(252, 112, 24, 36, 10)}${g(252, 112, `<path d="M-4 -4 Q-26 -22 -30 -6 Q-18 4 -4 0 M4 -4 Q26 -22 30 -6 Q18 4 4 0" ${B}/><ellipse cx="0" cy="2" rx="7" ry="11" ${B}/><circle cx="0" cy="-12" r="7" ${B}/><circle cx="-2.4" cy="-12" r="1.2" ${C}/><circle cx="2.4" cy="-12" r="1.2" ${C}/><path d="M-2.5 -8.5 q2.5 2 5 0"/>`)}
${estrelas([[214, 160], [296, 150], [270, 180]])}
`, 300);
svg(PA + "1.svg", "Pandora com o ouvido encostado na tampa da caixa enfeitada", `
<path d="M280 30 h80 v76 h-80 Z M320 30 v76"/><path d="M280 92 q10 -5 20 0 t20 0 t20 0 t20 0"/>${sol(340, 54, 9)}
${piso()}
<path d="M196 240 V186 H332 V240 M186 186 H342 V176 H186 Z" ${B}/>
${arca(264, 176, 1.2)}<path d="M214 96 q-6 -6 0 -12 M226 88 q-8 -9 0 -18 M308 96 q6 -6 0 -12"/>
<path d="M108 244 Q96 190 136 142 L164 148 Q172 196 178 244 Z" ${B}/><path d="M110 226 q8 6 17 0 t17 0 t17 0 t16 0"/><path d="M152 158 Q184 176 208 160"/>${maoEm(211, 158)}
<circle cx="172" cy="120" r="18" ${B}/><circle cx="154" cy="102" r="8" ${B}/><path d="M156 114 Q168 98 188 112 M158 108 Q170 94 184 106"/><circle cx="178" cy="122" r="1.8" ${C}/><circle cx="167" cy="120" r="1.8" ${C}/><circle cx="171" cy="130" r="2.6"/>
<path d="M190 122 q8 -5 12 2"/>
`);
svg(PA + "2.svg", "A caixa aberta, com os bichinhos cinzentos saindo pela janela, e Pandora assustada", `
<path d="M20 26 h110 v96 h-110 Z M75 26 v96"/><path d="M20 106 q14 -6 28 0 t28 0 t28 0 t26 0"/>${piso()}
${arca(214, 240, 1.35, true)}
<path d="M196 176 Q190 120 120 88 M232 176 Q240 100 150 60" stroke-dasharray="3 8"/>
${bichinho(54, 60, 1)}${bichinho(102, 84, 1.1)}${bichinho(150, 52, 1.1)}${bichinho(162, 112, 1.3)}${bichinho(214, 74, 1.2, false)}${bichinho(226, 132, 1.3)}${bichinho(270, 46, 1)}${bichinho(186, 156, 1, false)}
${g(330, 244, pandora({ sorriso: false, braco: `<path d="M-14 -90 Q-34 -84 -20 -104 M14 -90 Q34 -84 20 -104"/>${maoEm(-18, -106)}${maoEm(18, -106)}`, extra: `<circle cx="0" cy="-104" r="3.4" ${B}/>` }), "scale(1.35)")}
`);

// ---------- O fio de Ariadne ----------
const AR = pasta("o-fio-de-ariadne");
const novelo = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" ${B}/><path d="M${x - r * 0.8} ${y - r * 0.4} q${r * 0.8} ${-r * 0.5} ${r * 1.6} ${r * 0.1} M${x - r} ${y + r * 0.1} q${r} ${-r * 0.6} ${r * 2} 0 M${x - r * 0.8} ${y + r * 0.6} q${r * 0.8} ${-r * 0.6} ${r * 1.6} 0" stroke-width="1.6"/>`;
const ariadne = (o = {}) => pessoa({ cabelo: "comprido", roupa: "vestido", ...o, extra: `<path d="M-13 -119 Q0 -127 13 -119"/><path d="M-22 -16 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6"/>` + (o.extra ?? "") });
const teseu = (o = {}) => pessoa({ cabelo: "cacheado", roupa: "tunica", ...o, extra: `<path d="M-14 -94 L14 -50"/>` + (o.extra ?? "") });
// Minotauro em pé, pés em (0,0), altura ~150.
const minotauro = (bracos, triste = false) => `<path d="M-12 -44 L-14 0 M12 -44 L14 0 M-22 1 h12 M10 1 h12"/><path d="M26 -50 q18 10 12 34"/><path d="M-26 -98 Q-30 -60 -20 -42 H20 Q30 -60 26 -98 Q0 -108 -26 -98 Z" ${B}/><path d="M-20 -54 H20 L24 -30 H-24 Z" ${B}/>${bracos}
<path d="M-20 -128 Q-44 -128 -44 -152 Q-34 -140 -16 -140 M20 -128 Q44 -128 44 -152 Q34 -140 16 -140" ${B}/><path d="M-20 -124 q-16 2 -20 10 q12 4 22 -2 M20 -124 q16 2 20 10 q-12 4 -22 -2" ${B}/>
<path d="M-20 -136 Q0 -148 20 -136 Q22 -116 15 -104 Q0 -88 -15 -104 Q-22 -116 -20 -136 Z" ${B}/><ellipse cx="0" cy="-102" rx="14" ry="9" ${B}/><circle cx="-5" cy="-102" r="1.8" ${C}/><circle cx="5" cy="-102" r="1.8" ${C}/><circle cx="-8" cy="-122" r="2.2" ${C}/><circle cx="8" cy="-122" r="2.2" ${C}/>${triste ? `<path d="M-14 -128 l8 -3 M14 -128 l-8 -3 M-10 -117 q-3 5 0 7 q3 -2 0 -7"/>` : ""}<path d="M-6 -142 q3 -9 6 -2 q3 -7 6 2"/>`;
const minoCabeca = (x, y, s) => g(x, y, `<path d="M-20 -8 Q-46 -10 -44 -36 Q-34 -22 -16 -22 M20 -8 Q46 -10 44 -36 Q34 -22 16 -22" ${B}/><path d="M-20 -4 q-14 2 -18 10 q12 4 20 -2 M20 -4 q14 2 18 10 q-12 4 -20 -2" ${B}/><path d="M-20 -18 Q0 -30 20 -18 Q22 2 15 14 Q0 30 -15 14 Q-22 2 -20 -18 Z" ${B}/><ellipse cx="0" cy="16" rx="14" ry="9" ${B}/><circle cx="-5" cy="16" r="1.8" ${C}/><circle cx="5" cy="16" r="1.8" ${C}/><circle cx="-8" cy="-4" r="2.2" ${C}/><circle cx="8" cy="-4" r="2.2" ${C}/>`, `scale(${s})`);
svg(AR + "capa.svg", "O labirinto visto de cima, com o Minotauro no meio e o fio de lã marcando o caminho", `
<path d="M60 24 H340 V276 H216 M184 276 H60 V24"/><path d="M92 56 H308 V244 H216 M184 244 H92 V122 M92 90 V56"/><path d="M124 88 H276 V148 M276 180 V212 H124 V88"/>
<path d="M60 168 H92 M308 120 H340 M200 24 V56 M200 212 V244 M124 150 H140 M260 150 H276"/>
<path d="M200 296 V264 Q200 258 190 254 V234 Q190 228 184 228 H114 Q108 228 108 222 V78 Q108 72 114 72 H286 Q292 72 292 78 V158 Q292 164 286 164 H268" stroke-dasharray="7 6"/>
${minoCabeca(200, 156, 1.35)}
`, 300);
svg(AR + "1.svg", "Ariadne entregando o novelo de lã a Teseu, na porta do labirinto", `
${lua(40, 44, 16)}${estrelas([[90, 30], [130, 66], [30, 100]])}
${piso()}
<path d="M216 240 V60 H400 M232 240 V76 H400"/><path d="M262 240 V130 Q300 84 338 130 V240" ${B}/><path d="M272 240 V136 Q300 100 328 136 V240 M288 240 V160 H312 V240"/><path d="M216 100 h-0 M240 100 h22 M344 100 h30 M346 150 h24 M240 150 h14 M346 200 h30 M240 200 h16"/>${minoCabeca(300, 84, 0.5)}
${g(84, 244, ariadne({ braco: "frente" }), "scale(1.3)")}${novelo(148, 138, 12)}
${g(208, 244, teseu({ braco: "frenteEsq" }), "scale(1.3)")}<path d="M139 146 Q126 180 140 206 q10 10 2 24"/>
`);
svg(AR + "2.svg", "Teseu seguindo o fio pelos corredores do labirinto, com o Minotauro atrás", `
<path d="M0 30 H400 M0 30 V240 M400 30 V240"/>${piso()}
<path d="${[[20, 52], [70, 52], [130, 52], [190, 52], [250, 52], [310, 52], [360, 52], [40, 84], [160, 84], [220, 84], [340, 84], [16, 116], [116, 116], [376, 116], [12, 160], [120, 170], [370, 170]].map(([x, y]) => `M${x} ${y} h22`).join(" ")}"/>
<path d="M0 240 V70 M30 240 V96 Q56 66 82 96 V240" ${B}/>
${g(304, 244, minotauro(`<path d="M-26 -90 Q-46 -70 -50 -52 M26 -90 Q42 -70 34 -46"/>${maoEm(-51, -49)}${maoEm(33, -43)}`, true), "scale(1.3)")}
${g(176, 244, teseu({ braco: `<path d="M-14 -90 Q-30 -76 -36 -62 M14 -90 Q30 -76 40 -52"/>${maoEm(-37, -59)}${maoEm(41, -50)}` }), "scale(1.25)")}
<path d="M56 226 Q90 190 130 170 Q180 190 227 180 Q236 184 238 180"/>${novelo(343, 196, 9)}<path d="M240 180 Q290 214 336 200"/>
`);

// ---------- Perséfone e as estações ----------
const PE = pasta("persefone-e-as-estacoes");
const floresCabelo = (cy = -112) => [[-11, cy - 10], [0, cy - 15], [11, cy - 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" ${B}/><circle cx="${x}" cy="${y}" r="1" ${C}/>`).join("");
const persefone = (o = {}) => pessoa({ cabelo: "comprido", roupa: "vestido", ...o, extra: floresCabelo() + (o.extra ?? "") });
const trigo = (x, y, s = 1) => g(x, y, `<path d="M0 0 V-40"/><path d="M0 -40 q-5 -8 0 -14 q5 6 0 14 M0 -32 q-9 -2 -9 -10 q8 1 9 10 M0 -32 q9 -2 9 -10 q-8 1 -9 10 M0 -23 q-9 -2 -9 -10 q8 1 9 10 M0 -23 q9 -2 9 -10 q-8 1 -9 10" ${B}/>`, `scale(${s})`);
const demeter = (o = {}) => pessoa({ cabelo: "trancas", roupa: "manto", ...o, extra: `<path d="M-13 -119 Q0 -128 13 -119 M-8 -124 l-3 -8 M0 -126 v-9 M8 -124 l3 -8"/>` + (o.extra ?? "") });
const floco = (x, y, r = 7) => `<path d="${[0, 60, 120].map((a) => { const c = r * Math.cos((a * Math.PI) / 180), s = r * Math.sin((a * Math.PI) / 180); return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)} L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}`; }).join(" ")}" stroke-width="1.8"/>`;
const roma = (x, y, s = 1) => g(x, y, `<path d="M0 12 Q-16 10 -15 -4 Q-13 -16 0 -15 Q13 -16 15 -4 Q16 10 0 12 Z M-5 -15 l-3 -8 l5 3 l3 -5 l3 5 l5 -3 l-3 8" ${B}/><path d="M-8 4 Q-6 -8 2 -8 Q10 -4 8 6 Q0 10 -8 4 Z"/><circle cx="-2" cy="0" r="1.6" ${C}/><circle cx="3" cy="-3" r="1.6" ${C}/><circle cx="4" cy="3" r="1.6" ${C}/>`, `scale(${s})`);
svg(PE + "capa.svg", "Perséfone entre o inverno, com neve, e a primavera, com flores", `
${sol(346, 46, 16)}${nuvem(50, 56, 1.3)}
${[[40, 90], [84, 80], [110, 120], [30, 140], [70, 160], [120, 176], [100, 36], [34, 196], [92, 204]].map(([x, y]) => floco(x, y)).join("")}
<path d="M60 282 V190 M60 250 l-18 -20 M60 230 l18 -20 M60 210 l-14 -16 M78 210 l4 -14 M42 230 l-12 -2"/>
${arvore(340, 280, 1.55)}
<path d="M0 282 Q60 264 120 280 Q160 286 200 282 Q300 274 400 282"/>
${g(200, 288, persefone({ braco: "abertos" }), "scale(1.7)")}${roma(122, 106, 1.1)}
${flor(268, 290, 1.1)}${flor(300, 292, 0.9)}${flor(378, 290, 1)}${passaro(270, 70)}
`, 300);
const cerbero = (x, y, s = 1) => g(x, y, `<path d="M-30 -26 V0 M-18 -24 V0 M10 -24 V0 M22 -26 V0 M-36 1 h8 M-24 1 h8 M6 1 h8 M18 1 h8"/><path d="M-36 -44 q-14 -8 -8 -22"/><path d="M-38 -38 Q-34 -56 0 -56 H26 Q36 -44 30 -28 Q0 -18 -34 -26 Z" ${B}/>${[[4, -78], [52, -66], [28, -94]].map(([a, b]) => `<path d="M${a < 20 ? a + 6 : a - 8} ${b + 10} L24 -42"/><path d="M${a - 10} ${b - 8} q-9 2 -8 16 q6 2 9 -4 M${a + 10} ${b - 8} q9 2 8 16 q-6 2 -9 -4" ${B}/><circle cx="${a}" cy="${b}" r="13" ${B}/><circle cx="${a - 4}" cy="${b - 3}" r="1.6" ${C}/><circle cx="${a + 4}" cy="${b - 3}" r="1.6" ${C}/><ellipse cx="${a}" cy="${b + 3}" rx="2.6" ry="2" ${C}/><path d="M${a - 5} ${b + 7} q5 4 10 0"/>`).join("")}`, `scale(${s})`);
svg(PE + "1.svg", "Perséfone no reino debaixo da terra, com Hades e o cachorro de três cabeças", `
<path d="M0 44 L24 20 L44 52 L70 14 L96 46 L130 18 L156 40 L196 10 L228 44 L262 16 L292 48 L324 18 L356 50 L380 22 L400 42"/>
<path d="M0 226 Q200 214 400 226"/>
<path d="M24 240 V92 L44 70 L62 88 L80 62 L98 88 L116 70 L136 92 V240 Z" ${B}/>
<path d="M14 196 H146 V242 H14 Z" ${B}/>
${g(80, 232, pessoa({ cabelo: "comprido", barba: true, chapeu: "coroa", roupa: "manto", sorriso: true, braco: `<path d="M-14 -90 Q-36 -70 -42 -44 M14 -90 Q36 -70 42 -44"/>${maoEm(-42, -41)}${maoEm(42, -41)}` }), "scale(1.12)")}
${cerbero(206, 244, 1.05)}
${g(334, 246, persefone({ braco: "frenteEsq" }), "scale(1.25)")}
<path d="M160 100 l7 -10 l7 10 l-7 10 Z M376 110 l7 -10 l7 10 l-7 10 Z M276 92 l6 -8 l6 8 l-6 8 Z M158 154 l5 -7 l5 7 l-5 7 Z"/>
`);
svg(PE + "2.svg", "Deméter abraçando Perséfone, com flores se abrindo em volta", `
${sol(54, 48, 18)}${passaro(300, 50)}${passaro(330, 70)}${passaro(270, 76)}
${montanhas(190)}
<path d="M0 192 Q200 178 400 192 V260 H0 Z" ${B} stroke="none"/><path d="M0 192 Q200 178 400 192"/>
${trigo(40, 232, 1.3)}${trigo(64, 226, 1.2)}${trigo(88, 234, 1.3)}${trigo(318, 230, 1.2)}${trigo(344, 236, 1.3)}${trigo(370, 228, 1.2)}
${g(180, 246, demeter({ braco: `<path d="M-14 -90 Q-30 -66 -8 -60"/>` }), "scale(1.35)")}
${g(222, 246, persefone({ braco: `<path d="M14 -90 Q30 -66 8 -60"/>` }), "scale(1.2)")}
<path d="M192 130 Q224 146 246 166 M212 146 Q186 152 168 172"/>${maoEm(248, 168)}${maoEm(166, 174)}
${flor(120, 250, 1)}${flor(146, 254, 0.8)}${flor(262, 254, 0.9)}${flor(290, 250, 1.1)}${flor(20, 254, 0.8)}${flor(386, 256, 0.8)}
`);

// ---------- As maçãs de Iduna ----------
const ID = pasta("as-macas-de-iduna");
const maca = (x, y, s = 1) => g(x, y, `<path d="M0 -9 Q-11 -14 -11 -2 Q-10 9 0 8 Q10 9 11 -2 Q11 -14 0 -9 Z M0 -9 q0 -6 4 -8" ${B}/>`, `scale(${s})`);
const cesta = (x, y, s = 1) => g(x, y, `<path d="M-20 -16 Q0 -56 20 -16"/>${maca(-10, -20)}${maca(10, -20)}${maca(0, -25)}<path d="M-24 -16 H24 L18 8 H-18 Z" ${B}/><path d="M-22 -8 H22 M-20 0 H20 M-10 -16 L-8 8 M0 -16 V8 M10 -16 L8 8"/>`, `scale(${s})`);
const iduna = (o = {}) => pessoa({ cabelo: "trancas", roupa: "vestido", ...o, extra: `<path d="M-13 -119 Q0 -127 13 -119"/><path d="M-9 -96 V-50 M9 -96 V-50 M-9 -76 H9"/>` + (o.extra ?? "") });
// Ave de rapina voando para a direita.
const aguia = (x, y, s = 1, extra = "", garras = true) => g(x, y, `<path d="M-30 4 L-66 18 L-58 4 L-68 -6 L-30 -8 Z" ${B}/><path d="M-6 -8 Q-50 -34 -64 -84 L-46 -74 L-42 -90 L-28 -74 L-20 -90 L-10 -70 Q8 -44 18 -10 Z" ${B}/><path d="M-40 -60 L-24 -34 M-24 -62 L-12 -34 M-10 -56 L0 -32"/><path d="M-36 0 Q-14 -18 24 -16 Q40 -14 44 -4 Q30 14 -4 14 Q-28 12 -36 0 Z" ${B}/><path d="M10 -14 Q28 -70 62 -84 L58 -68 L74 -66 L58 -52 L66 -44 Q44 -32 34 -8 Z" ${B}/><circle cx="50" cy="-8" r="14" ${B}/><path d="M62 -14 Q80 -14 80 2 Q72 -2 63 0 Z" ${B}/><circle cx="54" cy="-11" r="2" ${C}/><path d="M47 -17 l11 3"/>${garras ? `<path d="M-2 14 V26 M14 12 V24 M-8 32 L-2 26 L4 32 M-2 26 V34 M8 30 L14 24 L20 30 M14 24 V32"/>` : ""}${extra}`, `scale(${s})`);
svg(ID + "capa.svg", "Iduna sorrindo, com a cesta de maçãs douradas, na frente da macieira", `
<path d="M0 150 L60 80 L110 130 L190 50 L260 126 L320 84 L400 150"/><path d="M46 97 l10 7 l8 -8 l10 8 M172 68 l12 9 l10 -10 l14 12"/>
${g(330, 282, `<path d="M-12 0 Q-6 -50 -10 -90 H10 Q8 -50 14 0 Z" ${B}/><path d="M0 -84 C-72 -80 -74 -150 -30 -154 C-24 -196 44 -196 46 -156 C84 -150 78 -80 0 -84 Z" ${B}/>${maca(-34, -112, 0.9)}${maca(0, -140, 0.9)}${maca(34, -116, 0.9)}${maca(4, -106, 0.9)}${maca(-16, -164, 0.8)}${maca(30, -158, 0.8)}`)}
${chao(282, 6)}
${g(168, 288, iduna({ braco: "frente" }), "scale(1.75)")}${cesta(244, 180, 1.35)}
${estrelas([[220, 110], [284, 120], [60, 190]])}${flor(60, 290)}${flor(96, 292, 0.8)}
`, 300);
const loki = (o = {}) => pessoa({ cabelo: "espetado", roupa: "tunica", ...o });
svg(ID + "1.svg", "A águia gigante levando Iduna e a cesta de maçãs, e Loki olhando do chão", `
${nuvem(30, 60, 1.1)}<path d="M240 206 L300 130 L336 170 L370 136 L400 170"/><path d="M356 132 v-26 h28 v26 M356 106 v-8 h7 v5 h7 v-5 h7 v5 h7 v5"/>
${chao(250, 4)}${p.pinheiro(36, 250, 1.1)}${p.pinheiro(372, 250, 0.9)}
${g(214, 232, iduna({ sorriso: false, braco: "cima" }), "scale(0.8)")}
${aguia(206, 90, 1.15)}
${cesta(250, 236, 0.75)}${maca(280, 246, 0.7)}
${g(96, 248, loki({ sorriso: false, braco: "cima" }), "scale(0.95)")}
`);
svg(ID + "2.svg", "Loki, transformado em falcão, voando com a noz, e a águia gigante logo atrás", `
${nuvem(170, 34, 1)}${nuvem(20, 210, 1.1)}
<path d="M0 246 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0"/>
<path d="M400 246 H300 V196 H400 M300 196 v-12 h14 v8 h14 v-8 h14 v8 h14 v-8 h14 v8 h14 v-8 h16 M300 220 H400 M330 196 v24 M364 196 v24 M316 220 v26 M348 220 v26 M382 220 v26"/>
${aguia(104, 150, 1.35, `<path d="M44 -20 l14 5"/>`)}
${aguia(300, 120, 0.72)}
${g(306, 152, `<path d="M0 -11 Q-13 -8 -12 3 Q-8 13 0 13 Q8 13 12 3 Q13 -8 0 -11 Z" ${B}/><path d="M0 -11 V13 M-8 -3 q4 -2 5 2 M8 -3 q-4 -2 -5 2 M-7 5 q4 -1 4 3 M7 5 q-4 -1 -4 3" stroke-width="1.6"/>`)}
<path d="M206 130 h30 M200 148 h24 M212 112 h20"/>
`);

// ---------- Quetzalcóatl e o milho ----------
const QZ = pasta("quetzalcoatl-e-o-milho");
const espiga = (x, y, s = 1, giro = 0) => g(x, y, `<path d="M0 0 Q-12 -14 -8 -34 Q0 -50 8 -34 Q12 -14 0 0 Z" ${B}/><path d="M-8 -30 H8 M-9 -22 H9 M-8 -14 H8 M-4 -40 V-8 M4 -40 V-8 M0 -44 V-6" stroke-width="1.5"/><path d="M0 2 Q-18 -6 -14 -24 Q-4 -14 0 2 Q18 -6 14 -24 Q4 -14 0 2 Z" ${B}/>`, `rotate(${giro}) scale(${s})`);
const peMilho = (x, y, h, s = 1) => `<path d="M${x} ${y} V${y - h}"/><path d="M${x} ${y - h * 0.25} Q${x - 34} ${y - h * 0.5} ${x - 44} ${y - h * 0.2} Q${x - 26} ${y - h * 0.32} ${x} ${y - h * 0.2} M${x} ${y - h * 0.4} Q${x + 34} ${y - h * 0.66} ${x + 46} ${y - h * 0.36} Q${x + 26} ${y - h * 0.48} ${x} ${y - h * 0.34} M${x} ${y - h * 0.68} Q${x - 30} ${y - h * 0.9} ${x - 40} ${y - h * 0.62} Q${x - 22} ${y - h * 0.74} ${x} ${y - h * 0.62} M${x} ${y - h * 0.84} Q${x + 24} ${y - h * 1.02} ${x + 34} ${y - h * 0.8} Q${x + 18} ${y - h * 0.88} ${x} ${y - h * 0.78}" ${B}/><path d="M${x} ${y - h} l-9 -16 M${x} ${y - h} v-20 M${x} ${y - h} l9 -16"/>${espiga(x + 6, y - h * 0.46, s, 20)}`;
const piramideAsteca = (x, y, s = 1) => g(x, y, `<path d="M-70 0 V-18 H70 V0 Z M-56 -18 V-36 H56 V-18 Z M-42 -36 V-54 H42 V-36 Z M-28 -54 V-70 H28 V-54 Z M-18 -70 V-90 H18 V-70 Z M-12 0 L-8 -70 H8 L12 0 Z" ${B}/><path d="M-11 -12 H11 M-11 -24 H11 M-10 -36 H10 M-9 -48 H9 M-9 -60 H9 M-5 -70 V-84 H5 V-70"/>`, `scale(${s})`);
// Pessoa com cocar de penas.
const cocar = Array.from({ length: 9 }, (_, i) => { const a = ((180 - i * 22.5) * Math.PI) / 180; const x = 14 * Math.cos(a), y = -116 - 12 * Math.sin(a), X = 40 * Math.cos(a), Y = -116 - 40 * Math.sin(a); return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${(X - 7 * Math.sin(a)).toFixed(1)} ${(Y + 8 - 7 * Math.cos(a)).toFixed(1)} ${X.toFixed(1)} ${Y.toFixed(1)} Q${(X + 9 * Math.sin(a)).toFixed(1)} ${(Y + 10 + 7 * Math.cos(a)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} Z" ${B}/>`; }).join("");
const quetzal = (o = {}) => cocar + pessoa({ cabelo: "nenhum", roupa: "tunica", ...o, extra: `<path d="M-14 -116 H14 V-123 Q0 -129 -14 -123 Z" ${B}/><path d="M-12 -94 Q0 -78 12 -94 M-15 -94 Q0 -70 15 -94"/><circle cx="-14" cy="-108" r="3" ${B}/><circle cx="14" cy="-108" r="3" ${B}/>` + (o.extra ?? "") });
svg(QZ + "capa.svg", "A serpente de penas Quetzalcóatl em volta de uma espiga de milho, com a pirâmide ao fundo", `
${sol(50, 46, 17)}${piramideAsteca(96, 282, 1.15)}${piso(282)}
${espiga(290, 262, 2.6)}
<path d="M392 262 Q360 292 320 262 Q290 236 236 246 Q196 250 206 218 Q220 196 280 204 Q346 210 360 178 Q366 142 320 132 Q262 126 236 108 Q216 88 236 62 L258 80 Q252 92 264 98 Q300 108 336 110 Q392 124 386 182 Q374 236 290 230 Q256 226 250 226 Q310 220 344 244 Q366 256 392 262 Z" ${B}/>
<path d="M224 84 Q196 78 176 88 Q170 72 186 62 Q210 44 244 54 Q268 64 262 84 Q244 92 224 84 Z" ${B}/><circle cx="222" cy="64" r="3" ${C}/><path d="M180 78 Q200 74 218 80 M176 88 l-12 4 M164 92 l-7 -3 M164 92 l-3 7"/>
${[[238, 50, -30], [250, 54, 0], [260, 62, 30], [266, 74, 55]].map(([x, y, r]) => g(x, y, `<path d="M0 0 Q-9 -14 0 -30 Q9 -14 0 0 Z M0 0 V-20" ${B}/>`, `rotate(${r})`)).join("")}
<path d="M296 106 l8 14 l10 -12 M330 112 l4 16 l14 -10 M366 140 l-8 12 l16 4 M374 180 l-14 6 l12 10 M346 212 l-12 -6 l0 14 M300 226 l-6 -12 l-10 10 M300 246 l8 -8 l4 14"/>
`, 300);
const formiga = (x, y, s = 1, extra = "", cheia = false) => g(x, y, `<path d="M-10 -14 L-20 0 M-2 -14 L-4 0 M8 -14 L16 0 M-6 -14 L-12 2 M4 -14 L6 2 M10 -16 L22 -2"/><ellipse cx="-22" cy="-20" rx="15" ry="10" ${cheia ? C : B}/><ellipse cx="0" cy="-17" rx="9" ry="7" ${cheia ? C : B}/><circle cx="18" cy="-23" r="10" ${B}/><circle cx="21" cy="-25" r="1.8" ${C}/><path d="M18 -18 q4 2 7 -1 M20 -33 q2 -12 12 -12 M14 -33 q-2 -12 6 -16"/>${extra}`, `scale(${s})`);
svg(QZ + "1.svg", "A formiga vermelha com um grão de milho nas costas, conversando com Quetzalcóatl", `
<path d="M0 120 L60 40 L104 96 L170 20 L236 100 L290 46 L350 110 L400 70"/><path d="M170 20 l-8 30 l10 14 l-6 22"/>
${chao(226, 6)}
<path d="M18 240 Q12 206 50 204 H96 Q124 208 118 240 Z" ${B}/>
${g(78, 246, quetzal({ braco: "frente" }), "scale(1.25)")}
${g(262, 244, formiga(0, 0, 2, `<path d="M-12 -32 Q-20 -46 -6 -56 Q8 -60 12 -46 Q12 -32 -2 -28 Z" ${B}/><path d="M-8 -42 q4 -8 12 -6"/>`), "scale(-1 1)")}
${grama([[150, 248], [340, 248], [370, 240]])}
`);
svg(QZ + "2.svg", "O menino ao lado do pé de milho mais alto do que ele, com Quetzalcóatl sorrindo", `
${sol(200, 38, 14)}${piramideAsteca(330, 206, 0.8)}<path d="M0 206 H400"/>
${peMilho(170, 244, 190, 1.1)}${peMilho(30, 236, 120, 0.8)}
${g(94, 248, pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco: "cima" }), "scale(1.25)")}
${g(268, 248, quetzal({ braco: "frenteEsq" }), "scale(1.3)")}
${grama([[130, 250], [210, 252], [350, 248]])}
`);

// ---------- Os cinco dias da Lua ----------
const LU = pasta("os-cinco-dias-da-lua");
const luaRosto = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" ${B}/><circle cx="${x - r * 0.32}" cy="${y - r * 0.12}" r="2.6" ${C}/><circle cx="${x + r * 0.32}" cy="${y - r * 0.12}" r="2.6" ${C}/><path d="M${x - r * 0.3} ${y + r * 0.28} q${r * 0.3} ${r * 0.28} ${r * 0.6} 0"/><circle cx="${x - r * 0.6}" cy="${y + r * 0.2}" r="${r * 0.12}"/><circle cx="${x + r * 0.62}" cy="${y - r * 0.5}" r="${r * 0.1}"/><circle cx="${x - r * 0.4}" cy="${y - r * 0.62}" r="${r * 0.13}"/><circle cx="${x + r * 0.6}" cy="${y + r * 0.42}" r="${r * 0.13}"/>`;
// Thoth: cabeça de íbis virada para a direita.
const thoth = (braco = "frente") =>
  pessoa({ cabelo: "nenhum", roupa: "tunica", braco, extra: `<path d="M-19 -82 V-112 Q-18 -133 3 -133 Q20 -132 23 -120 Q44 -118 50 -92 Q38 -108 20 -109 Q16 -98 10 -96 L12 -82 Z" ${B}/><path d="M23 -120 Q18 -114 20 -109 M-12 -84 V-110 M-4 -84 V-104 M-15 -94 H8"/><circle cx="10" cy="-118" r="2.4" ${C}/><path d="M-18 -120 L-30 -132 M-30 -132 l-6 -2 l2 6 Z"/>` });
svg(LU + "capa.svg", "Thoth, com cabeça de íbis, de frente para a Lua cheia, com o tabuleiro de jogo", `
${estrelas([[40, 50], [90, 100], [180, 36], [370, 180], [226, 190], [60, 180]])}
${raios(298, 96, 68, 82, 14)}${luaRosto(298, 96, 58)}
<path d="M0 282 H400 M20 282 L70 226 L120 282 M300 282 L340 238 L380 282"/>
${g(150, 288, thoth("frente"), "scale(1.65)")}
${g(268, 252, `<path d="M-56 -6 H64 L50 18 H-70 Z" ${B}/><path d="M-63 6 H57 M-32 -6 L-46 18 M-8 -6 L-22 18 M16 -6 L2 18 M40 -6 L26 18"/><path d="M-70 18 v8 H50 v-8 M50 26 L64 2 V-6"/><path d="M-30 -4 v-12 a5 5 0 1 1 8 0 v12 Z M20 8 v-12 a5 5 0 1 1 8 0 v12 Z" ${B}/>`)}
`, 300);
svg(LU + "1.svg", "Thoth, com cabeça de íbis, e a Lua jogando um jogo de tabuleiro no céu", `
${estrelas([[30, 30], [90, 20], [200, 30], [370, 24], [180, 80], [384, 110], [20, 110]])}
${nuvem(20, 246, 1.5)}${nuvem(110, 252, 1.4)}${nuvem(220, 252, 1.5)}${nuvem(320, 246, 1.5)}
${g(84, 236, thoth(`<path d="M-14 -90 Q-24 -66 -22 -52 M14 -90 Q30 -70 56 -66"/>${maoEm(58, -65)}`), "scale(1.3)")}
${raios(300, 112, 60, 70, 14)}${luaRosto(300, 112, 52)}<path d="M256 142 Q236 150 224 162 M344 142 Q360 170 340 186"/>${maoEm(222, 164)}${maoEm(337, 187)}
${g(206, 190, `<path d="M-56 -6 H64 L50 18 H-70 Z" ${B}/><path d="M-63 6 H57 M-32 -6 L-46 18 M-8 -6 L-22 18 M16 -6 L2 18 M40 -6 L26 18"/><path d="M-44 0 v-12 a5 5 0 1 1 8 0 v12 Z M-6 10 v-12 a5 5 0 1 1 8 0 v12 Z M26 0 v-12 a5 5 0 1 1 8 0 v12 Z" ${B}/><path d="M-50 18 V50 M30 18 V50"/>`)}
`);
const bebe = (x, y, s = 1) => g(x, y, `<path d="M-13 -6 Q-16 -40 0 -42 Q16 -40 13 -6 Q0 2 -13 -6 Z" ${B}/><path d="M-13 -22 L12 -10 M13 -22 L-12 -10"/><circle cx="0" cy="-34" r="10" ${B}/><circle cx="-3.5" cy="-35" r="1.3" ${C}/><circle cx="3.5" cy="-35" r="1.3" ${C}/><path d="M-3 -30 q3 3 6 0 M0 -44 q4 -5 0 -8"/>`, `scale(${s})`);
svg(LU + "2.svg", "Nut, a deusa do céu cheia de estrelas, com os cinco bebês", `
<path d="M352 238 L346 130 Q342 40 250 34 H140 Q84 40 72 84 L92 96 Q104 74 140 74 H250 Q304 78 312 130 L322 238 Z" ${B}/><path d="M316 238 h42"/>
<path d="M112 72 Q92 140 70 236" /><path d="M98 80 Q74 140 52 236"/><path d="M44 238 h32"/>
<circle cx="70" cy="76" r="23" ${B}/><path d="M50 64 Q70 40 94 64 M50 64 Q42 90 50 112 M92 80 Q84 100 88 108"/><circle cx="62" cy="80" r="2" ${C}/><circle cx="76" cy="82" r="2" ${C}/><path d="M60 89 q7 5 13 1"/>
${[[130, 54], [160, 58], [190, 50], [222, 60], [254, 52], [286, 66], [314, 92], [326, 126], [332, 160], [334, 196], [110, 60]].map(([x, y], i) => estrela(x, y, i % 2 ? 5 : 7)).join("")}
${bebe(120, 236, 1.2)}${bebe(162, 236, 1.2)}${bebe(204, 236, 1.2)}${bebe(246, 236, 1.2)}${bebe(288, 236, 1.2)}
${piso(238)}
${estrelas([[150, 130], [210, 110], [260, 140]])}
`);

// ---------- Gilgamesh e Enkidu ----------
const GI = pasta("gilgamesh-e-enkidu");
const barbaCachos = `<path d="M-13 -108 Q-14 -84 -8 -78 H8 Q14 -84 13 -108 Q0 -100 -13 -108 Z" ${B}/><path d="M-9 -98 q3 4 6 0 q3 4 6 0 q3 4 6 0 M-9 -90 q3 4 6 0 q3 4 6 0 q3 4 6 0 M-7 -83 q3 3 5 0 q3 3 5 0 q2 3 4 0"/>`;
const gilga = (o = {}) => pessoa({ cabelo: "cacheado", chapeu: "coroa", roupa: "tunica", sorriso: false, ...o, extra: barbaCachos + `<path d="M-20 -28 l5 5 l5 -5 l5 5 l5 -5 l5 5 l5 -5 l5 5 l5 -5"/>` + (o.extra ?? "") });
const pelos = `<path d="M-10 -84 l3 6 M0 -88 l2 7 M9 -82 l-2 7 M-6 -70 l3 6 M6 -66 l-2 6 M-11 -58 l3 5 M10 -56 l-2 5"/>`;
const enkidu = (o = {}) => `<path d="M-14 -112 Q-34 -100 -26 -64 L-18 -72 L-14 -60 L0 -70 L14 -60 L18 -72 L26 -64 Q34 -100 14 -112 Z" ${B}/>` + pessoa({ cabelo: "espetado", barba: true, roupa: "bermuda", ...o, extra: pelos + (o.extra ?? "") });
const muralha = (y, alt) => `<path d="M0 ${y} V${y - alt} ${Array.from({ length: 10 }, (_, i) => `M${i * 40} ${y - alt} v-14 h20 v14 h20`).join(" ")} M0 ${y - alt + 24} H400 M0 ${y - alt + 48} H400 ${Array.from({ length: 10 }, (_, i) => `M${i * 40 + 14} ${y - alt} v24 M${i * 40 + 34} ${y - alt + 24} v24`).join(" ")}"/>`;
const zigurate = (x, y, s = 1) => g(x, y, `<path d="M-80 0 L-72 -28 H72 L80 0 Z M-58 -28 L-52 -54 H52 L58 -28 Z M-36 -54 L-32 -78 H32 L36 -54 Z" ${B}/><path d="M-10 0 L-6 -78 H6 L10 0 M-9 -14 H9 M-9 -28 H9 M-8 -42 H8 M-7 -56 H7 M-7 -68 H7"/>`, `scale(${s})`);
svg(GI + "capa.svg", "Gilgamesh e Enkidu abraçados pelos ombros, com a muralha e o templo de Uruk atrás", `
${sol(54, 44, 16)}${zigurate(200, 150, 1.1)}${muralha(206, 60)}
<path d="M0 206 H400" /><path d="M0 206 H400 V300 H0 Z" ${B} stroke="none"/><path d="M0 206 H400"/>
${g(146, 288, gilga({ sorriso: true, braco: `<path d="M-14 -90 Q-30 -70 -28 -50"/>${maoEm(-28, -47)}` }), "scale(1.5)")}
${g(246, 288, enkidu({ braco: `<path d="M14 -90 Q34 -100 34 -124"/>${maoEm(34, -127)}` }), "scale(1.5)")}
<path d="M166 154 Q196 136 226 150 M226 160 Q196 150 168 170"/>${maoEm(228, 152)}${maoEm(166, 172)}
`, 300);
const gazela = (x, y, s = 1, bebendo = false) => g(x, y, `<path d="M-20 -32 L-22 0 M-12 -30 L-12 0 M12 -30 L12 0 M20 -32 L22 0"/><path d="M-28 -44 q-8 -2 -8 8"/><path d="M-28 -40 Q-24 -52 0 -50 Q24 -54 28 -42 Q26 -28 0 -28 Q-24 -26 -28 -40 Z" ${B}/>${bebendo ? `<path d="M18 -46 Q36 -40 44 -14 L34 -8 Q28 -26 12 -32 Z" ${B}/><path d="M34 -16 Q50 -22 56 -4 Q48 2 36 -4 Z" ${B}/><circle cx="46" cy="-10" r="1.6" ${C}/><path d="M34 -18 q-4 -16 8 -22 M38 -18 q2 -14 14 -16"/>` : `<path d="M14 -46 L26 -78 L36 -74 L28 -40 Z" ${B}/><path d="M24 -80 Q34 -92 44 -82 L54 -72 Q44 -66 32 -70 Z" ${B}/><circle cx="38" cy="-80" r="1.6" ${C}/><path d="M28 -84 q-8 -14 0 -26 M33 -86 q-4 -14 6 -24 M24 -78 l-12 -4"/>`}`, `scale(${s})`);
svg(GI + "1.svg", "Enkidu bebendo água no laguinho com as gazelas", `
${sol(346, 42, 16)}${nuvem(60, 50, 1.1)}${arvore(36, 178, 1.1)}
<path d="M0 180 Q200 168 400 180"/>
<ellipse cx="204" cy="222" rx="112" ry="24" ${B}/><path d="M150 216 q12 -5 24 0 t24 0 M210 232 q12 -5 24 0 t24 0"/>
${gazela(60, 218, 1.1, true)}${gazela(356, 202, 1)}
<path d="M286 244 Q292 190 250 176 L226 188 Q232 214 250 222 L246 244 Z" ${B}/><path d="M286 244 h22 M246 244 h-12 M262 190 l3 6 M272 204 l3 6 M256 206 l3 6 M274 222 l3 6"/><path d="M234 196 Q212 204 200 214"/><path d="M190 212 Q196 224 208 216 Z" ${B}/>
<path d="M252 170 Q262 186 258 206 L248 198 L244 210 L232 194 Z" ${B}/><circle cx="228" cy="172" r="17" ${B}/><path d="M212 166 l-6 -10 l12 0 l2 -12 l10 8 l8 -10 l4 12 l12 -2 l-4 12"/><circle cx="218" cy="174" r="1.7" ${C}/><circle cx="230" cy="176" r="1.7" ${C}/><path d="M212 178 Q208 194 220 200 Q236 198 240 184 Q226 188 212 178 Z" ${B}/>
${grama([[20, 248], [110, 250], [340, 248], [380, 240]])}
`);
svg(GI + "2.svg", "Gilgamesh e Enkidu lutando na porta do palácio, agarrados pelos ombros", `
<path d="M80 240 V40 H320 V240 M80 40 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h24 v14"/><path d="M132 240 V110 Q200 40 268 110 V240"/><path d="M92 70 h28 M92 100 h20 M92 140 h28 M92 180 h20 M280 70 h28 M288 100 h20 M280 140 h28 M288 180 h20"/>
${piso()}
${g(148, 246, gilga({ braco: "<path/>", extra: `<path d="M-10 -120 l7 3 M10 -120 l-7 3"/>` }), "rotate(12) scale(1.3)")}
${g(254, 246, enkidu({ braco: "<path/>", sorriso: false, extra: `<path d="M-10 -120 l7 3 M10 -120 l-7 3"/>` }), "rotate(-12) scale(1.3)")}
<path d="M186 136 Q206 118 224 134 M182 150 Q204 164 222 150 M216 134 Q200 112 182 130 M220 156 Q200 176 180 158"/>${maoEm(226, 136)}${maoEm(180, 132)}
<path d="M100 238 q-14 -4 -10 -14 q10 -8 16 2 M300 238 q14 -4 10 -14 q-10 -8 -16 2 M196 238 q-8 -10 4 -12 q12 2 6 12"/>
${g(34, 246, pessoa({ cabelo: "veu", roupa: "vestido", braco: "cima" }), "scale(0.85)")}${g(366, 246, pessoa({ crianca: true, cabelo: "curto", roupa: "tunica", braco: "cima" }), "scale(1)")}
`);
