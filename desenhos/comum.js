// Peças comuns (bichos, árvores, sol...) usadas pelos geradores de desenhos.
// Peças reutilizáveis para montar os SVGs dos contos (rodado só na hora de desenhar).
const { writeFileSync } = require("node:fs");
const B = 'fill="#FFFFFF"';
const C = 'fill="currentColor"';

function svg(caminho, titulo, corpo, altura = 260) {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ${altura}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
  <title>${titulo}</title>
${corpo.trim()}
</svg>
`;
  writeFileSync(caminho, s);
}

const g = (x, y, conteudo, extra = "") => `<g transform="translate(${x} ${y})${extra ? " " + extra : ""}">${conteudo}</g>`;

const sol = (x, y, r = 16) =>
  `<circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x} ${y - r - 10} v-7 M${x} ${y + r + 10} v7 M${x - r - 10} ${y} h-7 M${x + r + 10} ${y} h7 M${x - r - 2} ${y - r - 2} l-5 -5 M${x + r + 2} ${y - r - 2} l5 -5 M${x - r - 2} ${y + r + 2} l-5 5 M${x + r + 2} ${y + r + 2} l5 5"/>`;
const passaro = (x, y, s = 1) => `<path d="M${x} ${y} q${6 * s} ${-6 * s} ${12 * s} 0 q${6 * s} ${-6 * s} ${12 * s} 0"/>`;
const grama = (pontos) => `<path d="${pontos.map(([x, y]) => `M${x} ${y} l4 -8 l4 8`).join(" ")}"/>`;
const nuvem = (x, y, s = 1) =>
  g(x, y, `<path d="M0 0 q-14 0 -12 -12 q2 -12 16 -10 q4 -14 20 -12 q14 2 14 14 q14 -2 14 10 q0 10 -12 10 Z" ${B}/>`, s !== 1 ? `scale(${s})` : "");
const arvore = (x, y, s = 1) =>
  g(x, y, `<path d="M0 0 V-42 M0 -24 l-10 -10 M0 -32 l9 -8"/><path d="M0 -42 C-33 -40 -36 -82 -13 -86 C-18 -112 20 -118 26 -94 C50 -96 54 -46 0 -42 Z" ${B}/><path d="M-13 -70 q5 -4 10 0 M10 -82 q5 -4 10 0 M4 -57 q5 -4 10 0"/>`, s !== 1 ? `scale(${s})` : "");

// Bichos, todos virados para a direita, com os pés em (0,0).
const girafa = `<path d="M-14 -40 v40 M-6 -40 v40 M8 -40 v40 M16 -40 v40"/><path d="M-22 -50 q-6 6 -4 14"/><ellipse cx="0" cy="-50" rx="23" ry="13" ${B}/><path d="M12 -58 L27 -112 L37 -110 L24 -50 Z" ${B}/><path d="M31 -119 l-2 -8 M37 -120 v-8"/><ellipse cx="39" cy="-114" rx="12" ry="7" ${B}/><circle cx="41" cy="-117" r="1.5" ${C}/><circle cx="-8" cy="-52" r="3"/><circle cx="4" cy="-46" r="3"/><circle cx="10" cy="-55" r="2.5"/><circle cx="26" cy="-84" r="2.5"/><circle cx="30" cy="-100" r="2"/>`;
const elefante = `<path d="M-24 -22 v22 h12 v-22 M10 -22 v22 h12 v-22" ${B}/><path d="M-34 -36 q-8 4 -6 12"/><ellipse cx="0" cy="-38" rx="34" ry="24" ${B}/><path d="M48 -36 Q58 -14 46 -4"/><circle cx="34" cy="-46" r="17" ${B}/><ellipse cx="24" cy="-44" rx="10" ry="14" ${B}/><circle cx="40" cy="-50" r="1.6" ${C}/>`;
const coelho = `<path d="M10 -26 q-5 -16 1 -19 q3 6 3 17 M14 -27 q2 -16 9 -14 q-2 7 -5 15" ${B}/><ellipse cx="0" cy="-10" rx="12" ry="10" ${B}/><circle cx="-12" cy="-12" r="3" ${B}/><circle cx="13" cy="-22" r="7" ${B}/><circle cx="15" cy="-23" r="1.2" ${C}/>`;
const tartaruga = `<path d="M-14 0 v-6 M10 0 v-6"/><path d="M14 -8 q10 -2 12 -8 q-6 -6 -14 0" ${B}/><path d="M-20 -6 Q-18 -28 0 -28 Q18 -28 20 -6 Z" ${B}/><path d="M-10 -6 l4 -12 h12 l4 12 M-6 -18 l-8 -6 M10 -18 l6 -6"/><circle cx="21" cy="-14" r="1.2" ${C}/>`;
const ovelha = `<path d="M8 22 v14 M30 22 v14"/><path d="M0 10 q-4 -12 8 -14 q4 -10 16 -6 q10 -6 16 4 q12 2 8 14 q4 10 -8 12 q-6 8 -16 4 q-10 6 -16 -2 q-12 0 -8 -12 Z" ${B}/><ellipse cx="-6" cy="4" rx="9" ry="6.5" ${B}/><path d="M-12 -1 q-5 -2 -6 3"/><circle cx="-8" cy="3" r="1.5" ${C}/>`;
const pomba = (x, y, folha = true) =>
  g(x, y, `<path d="M-14 0 q4 -6 14 -4 q8 -10 18 -8 q-4 8 -10 12 q8 2 10 8 q-12 2 -20 -2 q-8 2 -12 -6 Z" ${B}/><path d="M-2 -4 q4 -12 14 -16" /><circle cx="-8" cy="-2" r="1" ${C}/>${folha ? `<path d="M-16 0 l-8 2"/><path d="M-24 2 q-6 -6 -12 0 q6 6 12 0 Z" ${B}/>` : ""}`);

module.exports = { B, C, svg, g, sol, passaro, grama, nuvem, arvore, girafa, elefante, coelho, tartaruga, ovelha, pomba };
