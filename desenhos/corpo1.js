// Gerador dos SVGs do primeiro lote de "Corpo humano". Uso: node desenhos/corpo1.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, pessoa, chao, estrelas, lua } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const piso = (y = 240) => `<path d="M0 ${y} H400"/>`;
const caio = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco, extra });
const rosa = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", oculos: true, roupa: "calca", braco, extra });
const balao = (x, y, s = 1) => g(x, y, `<path d="M0 0 Q-24 -16 -20 -40 Q-14 -60 0 -60 Q14 -60 20 -40 Q24 -16 0 0 Z M-4 4 L0 0 L4 4 Z" ${B}/><path d="M-11 -44 q3 -8 9 -9"/>`, `scale(${s})`);

// ---------- O esqueleto do Caio ----------
const osso = (x, y, l, giro, s = 1) =>
  g(x, y, `<path d="M2 -2.5 H${l - 2} a3.2 3.2 0 1 1 3 2.5 a3.2 3.2 0 1 1 -3 2.5 H2 a3.2 3.2 0 1 1 -3 -2.5 a3.2 3.2 0 1 1 3 -2.5 Z" ${B}/>`, `rotate(${giro}) scale(${s})`);
const esqueleto = `
${osso(-9, -62, 28, 100)}${osso(9, -62, 28, 80)}${osso(-14, -32, 28, 95)}${osso(14, -32, 28, 85)}<path d="M-24 0 h14 M10 0 h14"/>
<path d="M0 -118 V-66"/><path d="M-13 -62 Q0 -78 13 -62 Q8 -54 0 -60 Q-8 -54 -13 -62 Z" ${B}/>
<path d="M-18 -108 Q0 -116 18 -108 M-17 -99 Q0 -107 17 -99 M-15 -90 Q0 -98 15 -90 M-12 -82 Q0 -89 12 -82 M-18 -108 Q-22 -94 -12 -82 M18 -108 Q22 -94 12 -82"/>
${osso(-20, -108, 24, 215)}${osso(-40, -122, 24, 265)}${osso(20, -108, 24, -35)}${osso(40, -122, 24, -85)}
<path d="M-18 -138 Q-20 -162 0 -162 Q20 -162 18 -138 Q16 -130 10 -129 V-121 H-10 V-129 Q-16 -130 -18 -138 Z" ${B}/><circle cx="-7" cy="-143" r="4.5" ${C}/><circle cx="7" cy="-143" r="4.5" ${C}/><path d="M0 -136 l-2 4 h4 Z M-5 -129 v7 M0 -129 v7 M5 -129 v7"/>`;
const gesso = `<path d="M-10 -60 Q-24 -46 -18 -34 M10 -60 Q20 -54 19 -46"/><path d="M-4 -70 L-18 -38 M4 -70 L20 -42"/><path d="M-19 -44 Q-22 -32 -12 -31 H18 Q25 -34 23 -42 Q20 -47 13 -44 H-10 Z" ${B}/><circle cx="-23" cy="-38" r="3.5" ${B}/>`;
const estrelinha = (x, y) => `<path d="M${x - 2} ${y} h4 M${x} ${y - 2} v4" stroke-width="1"/>`;
const rabiscos = `<circle cx="-11" cy="-38" r="2" stroke-width="1"/>${estrelinha(-3, -38)}<path d="M4 -36 l3 -5 l3 5 Z M14 -36 v-4 M12 -38 h4" stroke-width="1"/>`;
const ES = pasta("o-esqueleto-do-caio");
svg(ES + "capa.svg", "Caio com o braço engessado ao lado de um esqueleto que acena", `
${piso(280)}
${g(264, 280, esqueleto, "scale(1.45)")}
${g(118, 282, caio(gesso, rabiscos), "scale(2.1)")}
`, 300);
svg(ES + "1.svg", "A doutora mostrando a Caio e à tia Rosa a radiografia com os ossos do braço", `
${piso()}
<path d="M28 34 H170 V150 H28 Z" ${B}/><path d="M36 42 H162 V142 H36 Z"/>
${osso(48, 84, 56, 8)}${osso(46, 100, 58, 2)}<path d="M74 82 l5 5 l-3 4 l5 4"/>
${[[-30, 20], [-12, 25], [4, 26], [20, 23]].map(([a, l]) => osso(112 + a * 0.05, 94 + a * 0.25, l, a)).join("")}${osso(106, 104, 18, 60)}
${g(212, 244, pessoa({ cabelo: "coque", roupa: "vestido", braco: "frenteEsq", extra: `<path d="M-6 -95 L0 -78 L6 -95 M0 -78 V-8 M-18 -34 h10 v10 h-10 M8 -34 h10 v10 h-10"/>` }), "scale(1.2)")}
${g(290, 244, caio(gesso), "scale(1.15)")}
${g(350, 244, rosa("frenteEsq"), "scale(1.15)")}
`);
svg(ES + "2.svg", "Caio sorrindo, com o gesso no braço cheio de desenhos", `
${sol(350, 46)}${nuvem(50, 60, 1.1)}${passaro(270, 60)}
${chao(236, 6)}
${arvore(78, 236, 1.6)}${[[48, 146], [66, 112], [92, 124], [78, 150], [108, 144], [58, 130], [84, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" ${B}/><path d="M${x} ${y - 5} v-4"/>`).join("")}
${g(222, 244, caio(gesso, rabiscos), "scale(2.1)")}
${grama([[300, 244], [340, 248], [140, 246]])}
`);

// ---------- Os balões do peito ----------
const pulmoes = (x, y, s = 1) => g(x, y, `<path d="M0 -44 V-20 M0 -20 L-10 -10 M0 -20 L10 -10 M-4 -38 h8 M-4 -32 h8 M-4 -26 h8"/><path d="M-5 -14 Q-12 -38 -24 -20 Q-36 4 -32 22 Q-18 22 -5 12 Z M5 -14 Q12 -38 24 -20 Q36 4 32 22 Q18 22 5 12 Z" ${B}/><path d="M-8 -6 L-18 2 M-14 -1 l-2 10 M8 -6 L18 2 M14 -1 l2 10"/>`, `scale(${s})`);
const BA = pasta("os-baloes-do-peito");
svg(BA + "capa.svg", "Caio enchendo um balão bem grande, com o desenho dos pulmões ao lado", `
${piso(282)}
${g(110, 284, caio("frente"), "scale(2.1)")}
${g(176, 140, `<path d="M0 0 Q30 -50 78 -46 Q124 -34 124 6 Q120 46 74 48 Q32 46 0 0 Z M-8 -6 L0 0 L-8 6 Z" ${B}/><path d="M70 -32 q26 0 36 22"/>`)}
${pulmoes(330, 236, 1.15)}<path d="M286 210 q-12 -6 -22 -2 M286 236 q-12 2 -22 6"/>
`, 300);
svg(BA + "1.svg", "Caio puxando a pele de balão embaixo da garrafa, e o balãozinho se enchendo lá dentro", `
${piso(242)}
${g(96, 244, caio(`<path d="M-10 -60 Q-20 -42 -18 -26 M10 -60 Q34 -46 46 -17"/><circle cx="46" cy="-15" r="3.5" ${B}/>`), "scale(1.75)")}
<path d="M186 60 H214 M200 22 V92"/><path d="M188 60 V78 Q150 90 150 124 V196 H250 V124 Q250 90 212 78 V60"/>
<path d="M200 92 Q170 106 174 138 Q180 168 200 168 Q220 168 226 138 Q230 106 200 92 Z" ${B}/><path d="M184 128 q2 -14 10 -18"/>
<path d="M150 190 Q156 222 200 224 Q244 222 250 190"/><path d="M146 190 H254"/><path d="M200 224 L174 216"/>
<path d="M200 12 l-5 -6 M200 12 l5 -6 M200 12 v-9"/>
${g(330, 244, rosa("frenteEsq"), "scale(1.35)")}
`);
svg(BA + "2.svg", "Caio e a priminha Bebel respirando devagar, com as mãos na barriga, entre os balões da festa", `
${piso(240)}
<path d="M0 20 Q100 46 200 20 Q300 46 400 20"/>${[34, 78, 122, 166, 234, 278, 322, 366].map((x) => `<path d="M${x - 8} 33 h16 l-8 14 Z" ${B}/>`).join("")}
<path d="M44 120 V238 M74 136 V238 M356 124 V238 M328 140 V238"/>${balao(44, 120, 0.95)}${balao(74, 140, 0.8)}${balao(356, 124, 0.95)}${balao(328, 144, 0.8)}
${g(156, 244, caio(`<path d="M-10 -60 Q-26 -46 -6 -42 M10 -60 Q26 -46 6 -42"/><circle cx="-4" cy="-42" r="3" ${B}/><circle cx="4" cy="-42" r="3" ${B}/>`), "scale(1.6)")}
${g(248, 244, pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco: `<path d="M-10 -60 Q-26 -46 -6 -42 M10 -60 Q26 -46 6 -42"/><circle cx="-4" cy="-42" r="3" ${B}/><circle cx="4" cy="-42" r="3" ${B}/>` }), "scale(1.2)")}
<path d="M196 112 q10 -5 18 0 M198 122 q8 -4 14 0"/>
`);

// ---------- A casquinha do joelho ----------
const bicicleta = (x, y, s = 1) => g(x, y, `<circle cx="-32" cy="-22" r="22" ${B}/><circle cx="34" cy="-22" r="22" ${B}/><circle cx="-32" cy="-22" r="3"/><circle cx="34" cy="-22" r="3"/><path d="M-32 -22 L-12 -54 H22 L2 -22 H-32 M-12 -54 L2 -22 M34 -22 L20 -66 h-12 M-12 -54 l-3 -8 M-24 -62 h18"/>`, `scale(${s})`);
const capacete = `<path d="M-14 -80 Q-14 -98 0 -98 Q14 -98 14 -80 Z" ${B}/><path d="M-6 -96 v12 M6 -96 v12 M0 -98 v14 M-12 -78 L-7 -68 M12 -78 L7 -68"/>`;
const CA = pasta("a-casquinha-do-joelho");
const degraus = (y) => `<path d="M90 ${y} V${y - 56} H310 V${y} M60 ${y} V${y - 22} H340 V${y} Z" ${B}/>`;
svg(CA + "capa.svg", "Caio de capacete, com um curativo no joelho, ao lado da bicicleta", `
${sol(340, 48)}${nuvem(46, 70, 1.2)}
${chao(280, 4)}
${bicicleta(268, 282, 1.6)}
${g(110, 284, caio("acenando", capacete + `<path d="M3 -18 h11 v8 h-11 Z" ${B}/><path d="M6 -14 h5"/>`), "scale(2.1)")}
`, 300);
const bolinha = (x, y, s = 1) => g(x, y, `<circle cx="0" cy="0" r="12" ${B}/><circle cx="-4" cy="-2" r="1.4" ${C}/><circle cx="4" cy="-2" r="1.4" ${C}/><path d="M-4 4 q4 4 8 0"/>`, `scale(${s})`);
const pedreiro = (x, y, s = 1) => g(x, y, `<path d="M-5 -8 V0 M5 -8 V0 M-9 1 h6 M3 1 h6 M-12 -22 L-16 -42 M12 -22 L16 -42"/>${g(0, -20, `<circle cx="0" cy="0" r="13" ${B}/><circle cx="-4" cy="0" r="1.4" ${C}/><circle cx="4" cy="0" r="1.4" ${C}/><path d="M-4 5 q4 4 8 0"/><path d="M-12 -6 Q0 -22 12 -6 Z M-15 -6 H15" ${B}/>`)}<path d="M-18 -54 H18 V-42 H-18 Z" ${B}/>`, `scale(${s})`);
const tijolos = (y0, y1, furo) => {
  let d = "";
  for (let l = 0, y = y0; y < y1; y += 22, l++) for (let x = l % 2 ? -22 : 0; x < 400; x += 44) if (!furo(x + 22, y + 11)) d += `M${x} ${y} h44 v22 h-44 Z `;
  return `<path d="${d}" ${B}/>`;
};
svg(CA + "1.svg", "A pele como um muro, com os tapadores fechando o buraco e os pedreiros trazendo tijolinhos", `
${tijolos(62, 170, (x, y) => Math.abs(x - 200) < 78 - (y - 62) * 0.35)}
${[[144, 76], [172, 82], [200, 78], [228, 82], [256, 76], [160, 104], [188, 108], [216, 108], [242, 104], [176, 134], [204, 136], [230, 132]].map(([x, y]) => bolinha(x, y, 1.1)).join("")}
<path d="M40 40 q8 -10 16 0 t16 0 M330 36 q8 -10 16 0 t16 0"/>
${piso(246)}
${pedreiro(56, 246, 1.15)}${pedreiro(130, 246, 1.15)}${pedreiro(290, 246, 1.15)}${pedreiro(356, 246, 1.15)}
<path d="M186 246 v-14 h36 v14 Z M204 246 v-14 M194 232 v-12 h22 v12" ${B}/>
`);
svg(CA + "2.svg", "Caio sentado no degrau, olhando a casquinha do joelho sem mexer nela", `
<path d="M130 184 V30 H270 V184"/><path d="M142 184 V42 H258 V184"/><circle cx="246" cy="116" r="4"/>
${degraus(240)}
${piso()}
${g(200, 240, pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco: `<path d="M-10 -60 Q-26 -48 -18 -34 M10 -60 Q28 -50 22 -34"/><circle cx="-17" cy="-31" r="3" ${B}/><circle cx="22" cy="-31" r="3" ${B}/>`, extra: `<path d="M5 -18 q3 -3 7 0 q1 5 -3 5 q-5 0 -4 -5 Z" fill="currentColor"/><path d="M18 -20 l5 -3 M19 -13 h6"/>` }), "scale(1.7)")}
${p.flor(40, 240, 1.1)}${p.flor(368, 240, 1.1)}
`);

// ---------- A oficina da noite ----------
const OF = pasta("a-oficina-da-noite");
const pijama = `<path d="M0 -64 V-34" /><circle cx="3" cy="-56" r="1.3" ${C}/><circle cx="3" cy="-48" r="1.3" ${C}/><circle cx="3" cy="-40" r="1.3" ${C}/>`;
const caioPijama = (braco = "baixo") => pessoa({ crianca: true, cabelo: "espetado", roupa: "calca", braco, extra: pijama });
const ajudante = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "nenhum", chapeu: "bone", roupa: "calca", braco, extra: `<path d="M-8 -66 V-50 H8 V-66 M-8 -50 V-34 M8 -50 V-34"/>` + extra });
svg(OF + "capa.svg", "Caio dormindo na cama, com ajudantes pequeninos trabalhando em volta, debaixo da Lua", `
${lua(336, 60, 30)}${estrelas([[60, 40], [120, 70], [200, 34], [262, 76], [380, 110]])}
${piso(284)}
<path d="M50 284 V130 H66 V284 M350 284 V190 H336 V284" ${B}/>
<path d="M66 216 H336 V262 H66 Z" ${B}/><path d="M72 216 Q70 188 96 188 H146 Q166 190 162 216 Z" ${B}/>
<circle cx="122" cy="180" r="25" ${B}/><path d="M98 172 l-6 -14 l14 6 l2 -16 l12 10 l8 -14 l7 14 l14 -6 l-4 16 l8 4"/><path d="M108 182 q5 5 10 0 M126 182 q5 5 10 0 M117 193 q5 4 10 0"/>
<path d="M140 262 Q140 206 176 202 H300 Q338 206 336 262 Z" ${B}/><path d="M152 222 q30 12 60 0 t60 0 t56 0"/>
<path d="M160 148 h8 l-8 10 h8 M172 124 h10 l-10 13 h10 M190 94 h13 l-13 17 h13"/>
${g(226, 203, ajudante("cima"), "scale(0.62)")}${g(264, 203, ajudante("frente"), "scale(0.62)")}${g(304, 203, ajudante("acenando"), "scale(0.62)")}
`, 300);
svg(OF + "1.svg", "Caio de pijama na porta da oficina da noite, com o chefe de macacão", `
<path d="M20 240 V60 L130 18 H270 L380 60 V240" ${B}/>${piso()}
<path d="M140 240 V104 H260 V240" ${B}/><path d="M152 240 V116 H248 V240"/>
<path d="M156 42 H244 V92 H156 Z" ${B}/>${lua(204, 67, 17)}
<path d="M44 100 h56 v50 h-56 Z M72 100 v50 M44 125 h56 M300 100 h56 v50 h-56 Z M328 100 v50 M300 125 h56"/>
${g(98, 244, caioPijama("baixo"), "scale(1.35)")}
${g(228, 244, ajudante("frenteEsq"), "scale(1.35)")}
${g(318, 224, `<circle cx="0" cy="0" r="15" ${B}/><circle cx="0" cy="0" r="5"/><path d="M0 -15 v-6 M0 15 v6 M-15 0 h-6 M15 0 h6 M-11 -11 l-4 -4 M11 -11 l4 -4 M-11 11 l-4 4 M11 11 l4 4"/>`)}
`);
const folha = (x, y, giro = 0) => g(x, y, `<path d="M-9 -12 H9 V12 H-9 Z" ${B}/><path d="M-5 -6 h10 M-5 0 h10 M-5 6 h6"/>`, `rotate(${giro})`);
svg(OF + "2.svg", "A sala da memória, com os ajudantes guardando papéis nas gavetas", `
${piso()}
<path d="M214 30 H386 V240 H214 Z" ${B}/><path d="${[0, 1, 2, 3, 4].map((l) => [0, 1, 2].map((c) => `M${220 + c * 55} ${36 + l * 40} h50 v34 h-50 Z M${238 + c * 55} ${52 + l * 40} h14`).join(" ")).join(" ")}"/>
<path d="M330 152 h60 v24 h-60 Z" ${B}/><path d="M352 164 h14"/>${folha(350, 144, -6)}${folha(370, 146, 8)}<path d="M330 152 h60 v24 h-60 Z" ${B}/><path d="M352 164 h14"/>
${folha(40, 226, 70)}${folha(62, 222, 20)}${folha(86, 228, -60)}${folha(52, 204, -30)}${folha(74, 202, 40)}${folha(62, 184, 5)}${folha(98, 210, 15)}
${g(142, 244, ajudante("frente"), "scale(1.2)")}${folha(196, 176, 10)}<path d="M196 150 v-14 l9 -3 v12"/><circle cx="193" cy="151" r="3" ${C}/><circle cx="202" cy="146" r="3" ${C}/>
${g(268, 244, ajudante("cima"), "scale(1.2)")}${folha(268, 108, 0)}
`);

// ---------- A caixa dos cinco sentidos ----------
const SE = pasta("a-caixa-dos-cinco-sentidos");
const mao = (x, y, s = 1) => g(x, y, `<path d="M-10 24 V4 L-20 -8 Q-23 -14 -16 -14 L-9 -6 V-26 Q-6 -32 -3 -26 V-8 V-31 Q1 -37 4 -31 V-8 V-27 Q8 -33 11 -27 V-5 V-18 Q15 -24 18 -18 V4 Q18 14 12 24 Z" ${B}/>`, `scale(${s})`);
const orelha = (x, y, s = 1) => g(x, y, `<path d="M-10 8 Q-20 -24 4 -26 Q24 -22 16 0 Q10 8 8 18 Q2 28 -6 20" ${B}/><path d="M-4 -2 Q-8 -16 4 -17 Q13 -14 8 -4 Q0 2 2 10"/>`, `scale(${s})`);
const nariz = (x, y, s = 1) => g(x, y, `<path d="M0 -26 Q2 -4 16 8 Q18 20 6 17 Q-2 24 -10 17 Q-22 20 -19 8 Q-12 2 -10 -8"/><path d="M-11 14 q3 -5 6 0 M3 14 q3 -5 6 0"/>`, `scale(${s})`);
const boca = (x, y, s = 1) => g(x, y, `<path d="M-24 -4 Q-10 -14 0 -8 Q10 -14 24 -4 Q12 16 0 16 Q-12 16 -24 -4 Z" ${B}/><path d="M-24 -4 Q0 2 24 -4"/><path d="M-9 2 Q-10 26 0 27 Q10 26 9 2 Z" ${B}/><path d="M0 4 v13"/>`, `scale(${s})`);
const olho = (x, y, s = 1) => g(x, y, `<path d="M-26 0 Q0 -26 26 0 Q0 22 -26 0 Z" ${B}/><circle cx="0" cy="-1" r="10"/><circle cx="0" cy="-1" r="4" ${C}/><path d="M-18 -12 l-5 -7 M-7 -17 l-2 -8 M7 -17 l2 -8 M18 -12 l5 -7"/>`, `scale(${s})`);
const caixa = (x, y, s = 1) => g(x, y, `<path d="M-60 0 V-70 H60 V0 Z" ${B}/><path d="M-60 -70 L-44 -90 H76 L60 -70 M76 -90 V-20 L60 0"/><circle cx="0" cy="-35" r="21" ${B}/><circle cx="0" cy="-35" r="17"/>`, `scale(${s})`);
svg(SE + "capa.svg", "A caixa com o buraco redondo, rodeada por uma mão, uma orelha, um olho, um nariz e uma boca", `
${piso(284)}
${caixa(192, 284, 1.5)}
${mao(62, 190, 1.4)}${orelha(96, 80, 1.4)}${olho(202, 68, 1.5)}${nariz(310, 82, 1.4)}${boca(350, 190, 1.25)}
<path d="M190 222 q0 -9 9 -9 q9 1 8 9 q-1 6 -8 8 v5" stroke-width="3.5"/><circle cx="199" cy="243" r="1.6" ${C}/>
`, 300);
svg(SE + "1.svg", "Caio com a mão dentro da caixa misteriosa, tentando adivinhar o que é", `
${piso()}<path d="M290 30 h76 v70 h-76 Z M328 30 v70 M290 65 h76"/><path d="M298 40 l-4 10 M314 46 l-4 10 M342 40 l-4 10 M356 50 l-4 10 M304 76 l-4 10 M346 76 l-4 10"/>
<path d="M118 178 H292 V188 H118 Z M132 188 V240 M278 188 V240" ${B}/>
${caixa(206, 178, 0.95)}
${g(88, 244, caio(`<path d="M-10 -60 Q-20 -42 -18 -26 M10 -60 Q40 -44 72 -60"/>`, ""), "scale(1.65)")}
${g(340, 244, rosa("frenteEsq"), "scale(1.15)")}
`);
svg(SE + "2.svg", "Caio e a tia Rosa no quintal molhado, olhando o arco-íris", `
<path d="M60 170 A140 130 0 0 1 340 170 M74 170 A126 117 0 0 1 326 170 M88 170 A112 104 0 0 1 312 170 M102 170 A98 91 0 0 1 298 170"/>
${nuvem(44, 184, 1.3)}${nuvem(316, 184, 1.3)}${passaro(190, 120)}
${chao(224, 8)}
<ellipse cx="70" cy="242" rx="34" ry="7"/><ellipse cx="338" cy="246" rx="30" ry="6"/>
${g(170, 246, caio("cima"), "scale(1.2)")}${g(238, 246, rosa("acenando"), "scale(1.1)")}
${grama([[110, 244], [290, 240], [20, 250], [378, 238]])}
`);

// ---------- A fábrica de xixi ----------
const FX = pasta("a-fabrica-de-xixi");
const rim = (x, y, s = 1, lado = 1, rosto = true) => g(x, y, `<path d="M6 -34 Q-28 -36 -28 0 Q-28 36 6 34 Q22 30 14 14 Q4 0 14 -14 Q22 -30 6 -34 Z" ${B}/>${rosto ? `<circle cx="-12" cy="-8" r="2" ${C}/><circle cx="0" cy="-8" r="2" ${C}/><path d="M-12 4 q6 6 11 0"/>` : ""}`, `scale(${s * lado} ${s})`);
svg(FX + "capa.svg", "Dois rins sorridentes, ligados por dois caninhos à bexiga, como uma fábrica", `
<path d="M112 120 Q150 120 160 170 Q168 196 178 204 M288 120 Q250 120 240 170 Q232 196 222 204"/><path d="M124 108 Q162 108 170 160 Q176 188 188 198 M276 108 Q238 108 230 160 Q224 188 212 198"/>
${rim(92, 112, 1.75, 1)}${rim(308, 112, 1.75, -1)}
<path d="M178 200 Q150 212 152 240 Q160 270 192 272 V288 H208 V272 Q240 270 248 240 Q250 212 222 200 Q200 190 178 200 Z" ${B}/><path d="M153 238 q12 -6 24 0 t24 0 t24 0 t23 0"/><path d="M190 218 q10 6 20 0"/><circle cx="186" cy="210" r="2" ${C}/><circle cx="214" cy="210" r="2" ${C}/>
<path d="M80 34 q-8 -8 0 -16 q8 -8 0 -14 M104 34 q-8 -8 0 -16 q8 -8 0 -14 M296 34 q-8 -8 0 -16 q8 -8 0 -14 M320 34 q-8 -8 0 -16 q8 -8 0 -14"/>
`, 300);
svg(FX + "1.svg", "A tia Rosa desenhando dois rins na areia com um graveto, e Caio olhando", `
${arvore(348, 196, 1.5)}${nuvem(60, 50, 1)}
${chao(196, 6)}
${g(108, 226, rosa("frente"), "scale(1.25)")}<path d="M162 124 L196 206"/>
${g(318, 232, caio("frenteEsq"), "scale(1.35)")}
${rim(204, 218, 0.7, 1, false)}${rim(244, 218, 0.7, -1, false)}<path d="M214 224 Q222 236 222 246 M234 224 Q226 236 226 246"/><ellipse cx="224" cy="250" rx="11" ry="7"/>
`);
const hipopotamo = (x, y, s = 1) => g(x, y, `<path d="M-56 -30 V0 H-34 V-24 M26 -24 V0 H48 V-30" ${B}/><path d="M-72 -52 q-10 4 -8 14"/><ellipse cx="-6" cy="-48" rx="68" ry="34" ${B}/><path d="M44 -80 Q50 -92 58 -82 M68 -84 Q76 -94 82 -82" ${B}/><path d="M36 -50 Q34 -82 64 -84 Q88 -84 94 -62 Q116 -56 112 -38 Q104 -20 74 -22 Q40 -24 36 -50 Z" ${B}/><circle cx="62" cy="-68" r="2.4" ${C}/><circle cx="80" cy="-68" r="2.4" ${C}/><circle cx="90" cy="-48" r="2" ${C}/><circle cx="102" cy="-46" r="2" ${C}/><path d="M60 -36 Q80 -26 104 -34"/>`, `scale(${s})`);
svg(FX + "2.svg", "O hipopótamo saindo da água, e Caio e a tia Rosa rindo atrás da cerca", `
${sol(36, 36, 14)}
${g(258, 130, caio("cima"), "scale(0.95)")}${g(318, 132, rosa("acenando"), "scale(0.9)")}
<path d="M0 98 H400 M0 116 H400"/>${[20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x) => `<path d="M${x - 5} 134 V88 L${x} 82 L${x + 5} 88 V134 Z" ${B}/>`).join("")}
${chao(134, 0)}
<path d="M0 196 q20 -6 40 0 q20 6 40 0 q20 -6 36 0 Q130 240 90 260 M16 218 q14 -5 28 0 t28 0 M20 240 q12 -5 24 0"/>
${hipopotamo(210, 236, 1.15)}
<path d="M120 182 Q98 178 88 206 M122 190 Q104 190 98 214 M88 224 l-6 -5 M100 226 l7 -5 M93 228 v-8"/>
<path d="M120 238 H400"/>
`);
