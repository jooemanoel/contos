// Gerador dos SVGs deste(s) conto(s). Uso: node desenhos/<arquivo>.js  (sobrescreve os SVGs; depois rode npm run folhas)
const { B, C, svg, g, sol, passaro, grama, nuvem, arvore } = require("./comum");
const D = require("node:path").join(__dirname, "../contos/joao-e-maria") + "/";

// João: cabelo curto espetado, camisa e bermuda. Maria: duas tranças e vestido. Pés em (0,0).
const joao = (bracos = `<path d="M-12 -62 Q-20 -48 -18 -36 M12 -62 Q20 -48 18 -36"/>`) =>
  `<path d="M-6 -30 L-7 0 M6 -30 L7 0 M-13 1 h7 M6 1 h7"/><path d="M-12 -36 h24 v8 h-24 Z" ${B}/>${bracos}<path d="M-12 -66 L-12 -34 L12 -34 L12 -66 Z" ${B}/><circle cx="0" cy="-78" r="12" ${B}/><path d="M-12 -80 l2 -8 l4 4 l3 -7 l3 6 l4 -7 l2 7 l4 -3 l1 8"/><circle cx="-4" cy="-78" r="1.4" ${C}/><circle cx="4" cy="-78" r="1.4" ${C}/><path d="M-4 -72 q4 3 8 0"/>`;
const maria = (bracos = `<path d="M-10 -60 Q-18 -48 -16 -36 M10 -60 Q18 -48 16 -36"/>`) =>
  `<path d="M-5 -20 L-6 0 M5 -20 L6 0 M-12 1 h7 M5 1 h7"/>${bracos}<path d="M-9 -64 L-18 -20 L18 -20 L9 -64 Z" ${B}/><path d="M-12 -80 q-8 10 -6 22 M12 -80 q8 10 6 22"/><circle cx="-18" cy="-56" r="2.5" ${B}/><circle cx="18" cy="-56" r="2.5" ${B}/><circle cx="0" cy="-76" r="12" ${B}/><path d="M-12 -78 Q-10 -90 0 -89 Q10 -90 12 -78 M-2 -88 q-4 6 -10 6"/><circle cx="-4" cy="-75" r="1.4" ${C}/><circle cx="4" cy="-75" r="1.4" ${C}/><path d="M-4 -69 q4 3 8 0"/>`;
// Pai lenhador: barba curta, chapéu, camisa xadrez (linhas). Pés em (0,0).
const pai = (bracos) =>
  `<path d="M-8 -44 L-10 0 M8 -44 L10 0 M-18 1 h10 M8 1 h10"/>${bracos}<path d="M-16 -96 L-18 -44 L18 -44 L16 -96 Z" ${B}/><path d="M-17 -70 h34 M-6 -96 v52 M6 -96 v52"/><circle cx="0" cy="-110" r="14" ${B}/><path d="M-13 -106 Q-12 -92 0 -92 Q12 -92 13 -106 Q6 -100 0 -101 Q-6 -100 -13 -106 Z" ${B}/><circle cx="-5" cy="-112" r="1.5" ${C}/><circle cx="5" cy="-112" r="1.5" ${C}/><path d="M-15 -118 Q0 -134 15 -118 Z M-20 -118 h40" ${B}/>`;

const pinheiro = (x, y, s = 1) => g(x, y, `<path d="M0 0 v-14"/><path d="M-26 -14 L0 -50 L26 -14 Z M-20 -40 L0 -72 L20 -40 Z M-14 -64 L0 -92 L14 -64 Z" ${B}/>`, s !== 1 ? `scale(${s})` : "");
const passaroChao = (x, y) => g(x, y, `<path d="M-2 0 v4 M2 0 v4"/><ellipse cx="0" cy="-5" rx="8" ry="6" ${B}/><circle cx="7" cy="-11" r="4" ${B}/><path d="M11 -11 l5 1 l-5 2"/><circle cx="8" cy="-12" r="0.8" ${C}/><path d="M-8 -6 l-6 -2"/>`);

const casaDoces = `
<path d="M-70 0 V-80 H70 V0 Z" ${B}/>
<path d="M-86 -76 L0 -140 L86 -76 Q72 -66 58 -76 Q44 -66 30 -76 Q16 -66 0 -76 Q-16 -66 -30 -76 Q-44 -66 -58 -76 Q-72 -66 -86 -76 Z" ${B}/>
<circle cx="-30" cy="-108" r="5"/><circle cx="0" cy="-118" r="5"/><circle cx="30" cy="-106" r="5"/><circle cx="-12" cy="-96" r="4"/><circle cx="16" cy="-92" r="4"/>
<path d="M-16 0 V-44 Q0 -56 16 -44 V0 Z" ${B}/><path d="M-16 -30 h32 M-16 -16 h32 M0 -44 v44"/>
<path d="M-56 -60 h28 v24 h-28 Z M30 -60 h28 v24 h-28 Z" ${B}/><path d="M-42 -60 v24 M-56 -48 h28 M44 -60 v24 M30 -48 h28"/>
<path d="M-70 -20 q8 -6 16 0 q8 6 16 0 M38 -20 q8 -6 16 0 q8 6 16 0"/>
<g transform="translate(-48 0)"><path d="M0 0 V-14"/><circle cx="0" cy="-20" r="8" ${B}/><path d="M-5 -20 q5 -6 10 0"/></g>
<g transform="translate(54 0)"><path d="M0 0 V-14"/><circle cx="0" cy="-20" r="8" ${B}/><path d="M-4 -24 l8 8"/></g>`;

svg(D + "1.svg", "João e Maria de mãos dadas na floresta, enquanto os passarinhos comem as migalhas", `
${pinheiro(30, 200, 1.3)}${pinheiro(90, 190)}${pinheiro(330, 196, 1.2)}${pinheiro(380, 205, 1.4)}
<path d="M0 220 Q200 212 400 220"/>
<circle cx="60" cy="236" r="1.5" ${C}/><circle cx="90" cy="242" r="1.5" ${C}/>
${passaroChao(70, 240)}${passaroChao(110, 238)}${passaroChao(40, 246)}
${passaro(150, 60)}${passaro(180, 80, 0.8)}
${g(220, 236, joao(`<path d="M-12 -62 Q-20 -48 -18 -36 M12 -62 Q22 -54 28 -48"/>`), "scale(1.1)")}
${g(260, 236, maria(`<path d="M-10 -60 Q-18 -54 -22 -46 M10 -60 Q18 -48 16 -36"/>`), "scale(1.1)")}
`);

svg(D + "2.svg", "A casinha de doces no meio da floresta, com João e Maria olhando encantados", `
${pinheiro(30, 210, 1.3)}${pinheiro(370, 210, 1.3)}
<path d="M0 226 Q200 218 400 226"/>
${g(230, 224, casaDoces)}
${g(80, 240, joao(`<path d="M-12 -62 Q-20 -48 -18 -36 M12 -62 Q24 -70 26 -84"/>`), "scale(1.05)")}
${g(118, 242, maria(`<path d="M-10 -60 Q-4 -66 -2 -76 M10 -60 Q18 -48 16 -36"/>`), "scale(1.05)")}
`);

svg(D + "3.svg", "O pai abraçando João e Maria na porta de casa", `
${sol(350, 40)}
<path d="M0 226 Q200 218 400 226"/>
${g(120, 224, `<path d="M-60 0 V-80 H60 V0 Z" ${B}/><path d="M-72 -76 L0 -128 L72 -76 Z" ${B}/><path d="M-14 0 V-46 H14 V0 M-46 -60 h22 v20 h-22 Z M24 -60 h22 v20 h-22 Z"/><path d="M-35 -60 v20 M35 -60 v20"/>`)}
${pinheiro(370, 220, 1.2)}
${g(250, 232, pai(`<path d="M-16 -90 Q-34 -70 -30 -54 M16 -90 Q34 -70 30 -54"/>`), "scale(1.1)")}
${g(222, 236, joao(`<path d="M-12 -62 Q-20 -48 -18 -36 M12 -62 Q24 -68 30 -72"/>`))}
${g(280, 238, maria(`<path d="M-10 -60 Q-20 -66 -26 -70 M10 -60 Q18 -48 16 -36"/>`))}
<path d="M296 70 q-4 -8 2 -10 q4 -2 4 4 q0 -6 4 -4 q6 2 2 10 l-6 6 Z" ${B}/>
${grama([[20, 248], [330, 250]])}
`);

svg(D + "capa.svg", "João e Maria diante da casa de doces", `
${pinheiro(30, 240, 1.6)}${pinheiro(372, 240, 1.6)}
${passaro(80, 50)}
${g(200, 232, casaDoces, "scale(1.3)")}
<path d="M0 236 Q200 228 400 236"/>
${g(160, 290, joao(), "scale(1.05)")}
${g(240, 292, maria(), "scale(1.05)")}
`, 300);
