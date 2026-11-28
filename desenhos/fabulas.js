// Gerador dos SVGs deste(s) conto(s). Uso: node desenhos/<arquivo>.js  (sobrescreve os SVGs; depois rode npm run folhas)
const { B, C, svg, g, sol, passaro, grama, nuvem, arvore, tartaruga, coelho } = require("./comum");
const L = require("node:path").join(__dirname, "../contos/a-lebre-e-a-tartaruga") + "/";
const F = require("node:path").join(__dirname, "../contos/a-cigarra-e-a-formiga") + "/";

// Lebre de perfil, virada para a direita, correndo. Pés em (0,0).
const lebreCorrendo = `<path d="M-30 -20 L-50 -6 M-24 -18 L-40 0 M18 -24 L40 -14 M14 -22 L30 -4"/><path d="M-36 -36 q-10 -2 -10 6 q8 4 12 -2" ${B}/><path d="M-36 -30 Q-30 -50 0 -48 Q24 -46 26 -30 Q20 -16 -6 -18 Q-30 -18 -36 -30 Z" ${B}/><path d="M28 -54 Q18 -84 6 -88 Q6 -70 22 -52 M36 -54 Q34 -86 24 -94 Q18 -76 30 -54" ${B}/><ellipse cx="34" cy="-44" rx="14" ry="11" ${B}/><circle cx="38" cy="-47" r="1.6" ${C}/><path d="M48 -42 l-2 3"/><path d="M-60 -40 h-18 M-60 -28 h-24 M-58 -16 h-16"/>`;
// Lebre deitada dormindo, virada para a direita. Base em (0,0).
const lebreDormindo = `<path d="M-30 -4 q-10 -2 -10 4 q8 4 12 -2" ${B}/><path d="M-30 0 Q-30 -30 0 -30 Q30 -30 30 0 Z" ${B}/><path d="M24 -28 Q10 -40 -10 -40 Q8 -30 22 -24 M28 -24 Q20 -34 0 -46 Q20 -30 30 -20" ${B}/><ellipse cx="34" cy="-12" rx="14" ry="11" ${B}/><path d="M32 -14 q4 3 8 0"/><path d="M50 -40 h8 l-8 8 h8 M64 -56 h10 l-10 10 h10"/>`;
const coruja = `<path d="M-4 0 v-6 M4 0 v-6 M-12 0 h24"/><ellipse cx="0" cy="-24" rx="15" ry="20" ${B}/><path d="M-14 -38 l-2 -10 l8 6 M14 -38 l2 -10 l-8 6"/><circle cx="-6" cy="-30" r="5" ${B}/><circle cx="6" cy="-30" r="5" ${B}/><circle cx="-6" cy="-30" r="1.6" ${C}/><circle cx="6" cy="-30" r="1.6" ${C}/><path d="M-2 -24 l2 4 l2 -4 M-8 -14 q8 6 16 0"/>`;
const esquilo = `<path d="M-10 -10 Q-34 -20 -26 -46 Q-18 -60 -10 -44 Q-16 -30 -6 -18" ${B}/><ellipse cx="0" cy="-12" rx="10" ry="12" ${B}/><circle cx="4" cy="-28" r="8" ${B}/><path d="M2 -34 l2 -6 l4 5"/><circle cx="7" cy="-29" r="1.2" ${C}/><path d="M-4 0 h8"/>`;
const sapo = `<path d="M-16 0 Q-16 -20 0 -20 Q16 -20 16 0 Z" ${B}/><circle cx="-7" cy="-20" r="5" ${B}/><circle cx="7" cy="-20" r="5" ${B}/><circle cx="-7" cy="-20" r="1.5" ${C}/><circle cx="7" cy="-20" r="1.5" ${C}/><path d="M-8 -8 q8 5 16 0 M-20 0 h8 M12 0 h8"/>`;
const arvoreFita = (x, y) => `${arvore(x, y, 1.1)}<path d="M${x - 4} ${y - 22} h8 l6 8 M${x + 4} ${y - 22} l2 10"/>`;

svg(L + "1.svg", "A lebre disparando na frente, e a tartaruga começando devagar, com os bichos assistindo", `
${sol(360, 40)}
<path d="M0 200 Q200 192 400 200"/>
<path d="M30 200 L40 186 L70 184 L80 200" ${B}/>
${g(250, 170, lebreCorrendo, "scale(1.1)")}
${g(70, 230, tartaruga, "scale(1.4)")}
${g(140, 250, coruja)}
${g(30, 254, esquilo)}${g(190, 254, sapo)}${g(340, 252, coelho)}${g(370, 254, coelho, "scale(0.8)")}
${passaro(150, 80)}${passaro(180, 60, 0.8)}
`);

svg(L + "2.svg", "A lebre dormindo debaixo da árvore enquanto a tartaruga passa devagarinho", `
${nuvem(330, 40)}
<path d="M0 220 Q200 212 400 220"/>
${arvore(120, 222, 1.6)}
${g(130, 218, lebreDormindo)}
${g(280, 232, tartaruga, "scale(1.5)")}
<path d="M236 218 h-14 M240 208 h-10"/>
${grama([[30, 240], [360, 244]])}
`);

svg(L + "capa.svg", "A lebre e a tartaruga lado a lado no caminho", `
${sol(60, 50)}${nuvem(300, 50)}
<path d="M0 250 Q200 242 400 250"/>
${arvoreFita(350, 252)}
${g(130, 220, lebreCorrendo, "scale(1.6)")}
${g(230, 270, tartaruga, "scale(2.2)")}
${grama([[30, 280], [300, 284]])}
`, 300);

// Formiga de perfil, virada para a direita, em quatro patas e erguendo um grão. Pés em (0,0).
const formiga = (carga = true) =>
  `<path d="M-18 -10 l-6 10 M-8 -10 l-2 10 M4 -12 l4 12 M10 -12 l10 12"/><ellipse cx="-20" cy="-16" rx="12" ry="9" ${B}/><ellipse cx="0" cy="-18" rx="8" ry="6" ${B}/><circle cx="14" cy="-24" r="8" ${B}/><circle cx="17" cy="-26" r="1.3" ${C}/><path d="M16 -31 q4 -10 12 -12 M12 -31 q0 -10 6 -14"/>${carga ? `<path d="M6 -22 L14 -44 M10 -20 L22 -40"/><ellipse cx="18" cy="-52" rx="12" ry="9" ${B}/><path d="M12 -54 q6 -4 12 2"/>` : ""}`;
// Cigarra em pé, com asas e olhos grandes. Pés em (0,0).
const cigarra = (bracos, cachecol = false) =>
  `<path d="M-6 -20 L-10 0 M6 -20 L10 0"/><path d="M-12 -60 Q-34 -40 -22 -8 Q-12 -30 -10 -50 Z M12 -60 Q34 -40 22 -8 Q12 -30 10 -50 Z" ${B}/><ellipse cx="0" cy="-38" rx="10" ry="22" ${B}/><path d="M-9 -34 h18 M-8 -26 h16"/>${bracos}<ellipse cx="0" cy="-68" rx="12" ry="10" ${B}/><circle cx="-10" cy="-70" r="5" ${B}/><circle cx="10" cy="-70" r="5" ${B}/><circle cx="-10" cy="-70" r="2" ${C}/><circle cx="10" cy="-70" r="2" ${C}/><path d="M-4 -62 q4 3 8 0 M-4 -77 q-6 -12 -14 -12 M4 -77 q6 -12 14 -12"/>${cachecol ? `<path d="M-10 -58 h20 v6 h-20 Z M4 -52 v14 h6 v-14" ${B}/>` : ""}`;
const violao = `<path d="M10 -40 L34 -66"/><path d="M34 -66 l6 -6 l4 4 l-6 6"/><path d="M-2 -36 Q-10 -46 0 -52 Q8 -56 12 -46 Q22 -50 22 -38 Q20 -26 8 -26 Q-4 -26 -2 -36 Z" ${B}/><circle cx="8" cy="-38" r="3"/>`;

svg(F + "1.svg", "A formiga carregando um grão enquanto a cigarra canta no galho, tocando violão", `
${sol(50, 40)}
<path d="M0 220 Q200 212 400 220"/>
${arvore(230, 222, 1.9)}
<path d="M232 150 L370 136"/>
${g(330, 141, cigarra(`<path d="M-8 -50 Q-2 -40 4 -36 M8 -50 Q20 -54 30 -58"/>` + violao), "scale(0.8)")}
<path d="M360 70 q4 -8 0 -16 M370 74 q8 -10 2 -22"/>
${g(110, 230, formiga(), "scale(1.6)")}
${g(40, 236, formiga(), "scale(0.9)")}
${grama([[180, 240], [380, 244]])}
`);

svg(F + "2.svg", "A cigarra, com frio e com um cachecol, batendo na porta do formigueiro coberto de neve", `
<path d="M0 212 Q200 204 400 212"/>
<path d="M200 212 Q200 90 290 80 Q380 90 380 212 Z" ${B}/>
<path d="M210 140 q30 -10 60 0 q30 -10 60 0 q20 -6 44 0"/>
<path d="M270 212 V170 Q290 154 310 170 V212 Z" ${B}/><circle cx="302" cy="190" r="2" ${C}/>
<path d="M286 160 h8 v-8 h-8 Z"/>
${g(210, 222, cigarra(`<path d="M-8 -50 Q-14 -40 -10 -30 M8 -50 Q24 -60 40 -54"/>`, true), "scale(1.2)")}
<path d="M248 146 l6 -4 M252 158 l8 -2"/>
${[[30, 40], [90, 80], [150, 30], [60, 140], [130, 120], [340, 40], [380, 110], [250, 50], [170, 180]].map(([x, y]) => `<path d="M${x - 5} ${y} h10 M${x} ${y - 5} v10 M${x - 3} ${y - 3} l6 6 M${x + 3} ${y - 3} l-6 6"/>`).join("")}
${grama([[30, 232], [120, 236]])}
`);

svg(F + "capa.svg", "A cigarra tocando violão e a formiga dançando", `
${sol(340, 50)}
<path d="M0 260 Q200 252 400 260"/>
${g(130, 270, cigarra(`<path d="M-8 -50 Q-2 -40 4 -36 M8 -50 Q20 -54 30 -58"/>` + violao), "scale(2)")}
${g(290, 276, formiga(false), "scale(2.6)")}
<path d="M220 110 q4 -8 0 -16 M232 116 q8 -10 2 -22"/>
<circle cx="214" cy="120" r="3" ${C}/><circle cx="226" cy="124" r="3" ${C}/>
${grama([[40, 286], [360, 288]])}
`, 300);
