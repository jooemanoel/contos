// Gerador dos SVGs deste(s) conto(s). Uso: node desenhos/<arquivo>.js  (sobrescreve os SVGs; depois rode npm run folhas)
const { B, C, svg, g, passaro, grama, arvore } = require("./comum");
const D = require("node:path").join(__dirname, "../contos/rondon") + "/";

// Rondon: chapéu de abas largas, bigode, camisa de botões, cinto, botas. Pés em (0,0).
const rondonCorpo = `<path d="M-8 -46 L-10 -12 M8 -46 L10 -12"/><path d="M-14 -14 h10 v14 h-14 Z M4 -14 h10 v14 h-12 Z" ${B}/><path d="M-16 -98 L-19 -46 L19 -46 L16 -98 Z" ${B}/><path d="M-19 -56 h38 M0 -96 v40"/><path d="M-16 -92 L16 -60"/>`;
const rondonCabeca = `<circle cx="0" cy="-112" r="13" ${B}/><circle cx="-5" cy="-113" r="1.5" ${C}/><circle cx="5" cy="-113" r="1.5" ${C}/><path d="M-8 -105 q4 -3 8 0 q4 -3 8 0"/><path d="M-10 -122 Q0 -134 10 -122 Z" ${B}/><path d="M-26 -121 Q0 -127 26 -121 Q0 -116 -26 -121 Z" ${B}/>`;
const rondon = (bracos) => `${rondonCorpo}${bracos}${rondonCabeca}`;

// Árvore da mata: tronco alto e copa larga.
const mata = (x, y, s = 1) =>
  g(x, y, `<path d="M-6 0 V-90 M6 0 V-90 M0 -60 l-14 -14"/><path d="M0 -86 C-50 -84 -52 -130 -20 -132 C-20 -160 24 -160 26 -134 C56 -136 58 -86 0 -86 Z" ${B}/><path d="M-20 -110 q6 -5 12 0 M10 -124 q6 -5 12 0 M14 -100 q6 -5 12 0"/>`, s !== 1 ? `scale(${s})` : "");
const folhagem = (x, y) => g(x, y, `<path d="M0 0 q-10 -20 -24 -22 q10 8 12 22 M0 0 q2 -24 14 -30 q-4 12 -6 30 M0 0 q14 -14 28 -12 q-12 4 -20 12" ${B}/>`);

// Trabalhador simples (sem rosto detalhado), pés em (0,0).
const trabalhador = (bracos) =>
  `<path d="M-7 -40 L-9 0 M7 -40 L9 0"/><path d="M-13 -80 L-16 -40 L16 -40 L13 -80 Z" ${B}/>${bracos}<circle cx="0" cy="-92" r="11" ${B}/><path d="M-12 -96 Q0 -110 12 -96" ${B}/>`;

// Pessoa indígena: cabelo liso com franja reta, faixa no peito. Pés em (0,0).
const indigena = (s, bracos = "") =>
  `<path d="M-6 -36 L-8 0 M6 -36 L8 0"/><path d="M-12 -72 L-14 -36 L14 -36 L12 -72 Z" ${B}/><path d="M-12 -62 L12 -50"/>${bracos}<circle cx="0" cy="-84" r="11" ${B}/><path d="M-11 -84 Q-12 -98 0 -97 Q12 -98 11 -84 Q12 -76 9 -72 M-11 -84 Q-12 -76 -9 -72 M-8 -88 h16"/><circle cx="-4" cy="-83" r="1.3" ${C}/><circle cx="4" cy="-83" r="1.3" ${C}/>`;

const poste = (x, y, h = 120) => `<path d="M${x} ${y} V${y - h} M${x - 16} ${y - h + 8} H${x + 16}"/><circle cx="${x - 12}" cy="${y - h + 4}" r="2.5" ${B}/><circle cx="${x + 12}" cy="${y - h + 4}" r="2.5" ${B}/>`;

svg(D + "1.svg", "Homens levantando um poste de telégrafo no meio da floresta, com Rondon apontando o caminho", `
${mata(40, 200, 1.1)}${mata(360, 200, 1.2)}${mata(290, 190, 0.8)}
<path d="M0 220 Q200 210 400 220"/>
${poste(60, 230, 110)}
<path d="M72 124 Q130 150 172 118"/>
<path d="M150 228 L210 100" stroke-width="6"/>
<path d="M150 228 L210 100" stroke="#FFFFFF" stroke-width="2"/>
<path d="M196 106 h28"/>
${g(150, 234, trabalhador(`<path d="M-13 -74 L10 -100 M13 -74 L22 -96"/>`))}
${g(230, 234, trabalhador(`<path d="M-13 -74 L-22 -100 M13 -74 L4 -100"/><path d="M-2 -110 L-24 -102"/>`))}
${g(320, 236, rondon(`<path d="M-16 -92 Q-24 -72 -20 -56"/><path d="M16 -92 L40 -100"/><circle cx="42" cy="-100" r="4" ${B}/>`))}
${folhagem(110, 248)}${folhagem(380, 250)}
`);

svg(D + "2.svg", "Presentes pendurados nos galhos de uma árvore e duas pessoas indígenas olhando com curiosidade", `
${mata(330, 222, 1.3)}
<path d="M120 232 V100 M140 232 V100"/>
${g(0, 40, `<path d="M130 110 L60 90 M130 90 L210 70 M136 150 L220 136"/>
<path d="M60 58 C10 60 10 10 50 8 C60 -20 120 -20 130 4 C150 -20 220 -16 220 14 C250 20 250 60 200 62 C180 80 90 80 60 58 Z" ${B}/>
<path d="M76 92 v18 M190 74 v14 M206 139 v14"/>
<path d="M66 110 h20 l-3 14 h-14 Z M62 110 h28" ${B}/>
<path d="M190 88 l-6 14 h12 Z" ${B}/><path d="M190 88 l0 -2"/>
<path d="M200 152 q6 14 12 0" ${B}/><circle cx="200" cy="154" r="2" ${C}/><circle cx="206" cy="160" r="2" ${C}/><circle cx="212" cy="154" r="2" ${C}/>`)}
<path d="M0 232 Q200 224 400 232"/>
${g(270, 236, indigena(1, `<path d="M-12 -66 Q-22 -54 -18 -40 M12 -66 Q18 -54 16 -42"/>`))}
${g(306, 238, indigena(1, `<path d="M-12 -66 L-28 -80 M12 -66 Q18 -54 16 -42"/><circle cx="-29" cy="-81" r="3.5" ${B}/>`), "scale(0.8)")}
${folhagem(240, 250)}${folhagem(370, 252)}${folhagem(30, 252)}
`);

svg(D + "capa.svg", "Rondon ao lado de um poste de telégrafo, com o fio entrando na floresta", `
${mata(330, 230, 1.4)}${mata(250, 210, 0.9)}
${passaro(60, 60)}${passaro(100, 40, 0.8)}
<path d="M0 270 Q200 262 400 270"/>
${poste(70, 270, 170)}
${poste(200, 240, 110)}
<path d="M58 104 Q130 150 188 134 M82 104 Q150 145 212 134 M212 134 Q250 150 280 140"/>
${g(130, 284, rondon(`<path d="M-16 -92 Q-28 -72 -24 -56"/><path d="M16 -92 Q28 -72 24 -56"/>`), "scale(1.25)")}
${folhagem(30, 290)}${folhagem(370, 290)}${folhagem(220, 292)}
`, 300);
