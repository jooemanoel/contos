// Gerador dos SVGs do quarto lote de contos educativos (bichos, ciência, convivência).
// Uso: node desenhos/educativos4.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, arvore, pessoa, chao, flor, lua, estrelas, casinha, cabeloDe, gato } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const esc = (s) => (s !== 1 ? `scale(${s})` : "");

// ---------- Personagens fixos (os mesmos dos outros lotes) ----------
const bigode = `<path d="M-8 -105 q4 -3 8 0 q4 -3 8 0"/>`;
const lia = (braco = "baixo", extra = "", roupa = "vestido", chapeu = "") => pessoa({ crianca: true, cabelo: "trancas", roupa, chapeu, braco, extra });
const vo = (braco = "baixo", extra = "") => pessoa({ cabelo: "careca", oculos: true, sorriso: false, roupa: "calca", braco, extra: bigode + extra });
const caio = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco, extra });
const rosa = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", oculos: true, roupa: "calca", braco, extra });
const pedro = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco, extra });
const joana = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", braco, extra });
const kiara = (braco = "baixo") => pessoa({ crianca: true, cabelo: "crespo", roupa: "vestido", braco });
const mochila = `<path d="M-14 -64 h-6 v26 h6" ${B}/>`;
const andres = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "calca", braco, extra: mochila + extra });
const clara = (braco = "baixo", extra = "") => pessoa({ cabelo: "coque", roupa: "vestido", braco, extra });
const fones = `<path d="M-14 -80 Q-14 -96 0 -96 Q14 -96 14 -80" stroke-width="3"/><rect x="-18" y="-84" width="7" height="12" rx="3" ${B}/><rect x="11" y="-84" width="7" height="12" rx="3" ${B}/>`;
const gabriel = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco, extra: fones + extra });
const helena = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", roupa: "calca", braco, extra });
const marcos = (braco = "baixo", extra = "") => pessoa({ cabelo: "curto", barba: true, roupa: "calca", braco, extra });
const leo = (braco = "baixo") => g(0, 0, pessoa({ crianca: true, cabelo: "cacheado", roupa: "bermuda", braco }), "scale(0.75)");
const neusa = (braco = "baixo", extra = "") => pessoa({ cabelo: "coque", oculos: true, roupa: "vestido", braco, extra });
const miguel = (braco = "rodas") => {
  const corpo = `<path d="M-6 -36 L-4 -70 L14 -70 L16 -36 Z" ${B}/>`;
  const pernas = `<path d="M0 -38 H30 V-6 M14 -38 H34 V-8"/><path d="M28 -6 h10 M32 -8 h10"/>`;
  const cabeca = `<circle cx="6" cy="-84" r="12" ${B}/>${g(6, 0, cabeloDe("cacheado", 12, -84))}<circle cx="11" cy="-85" r="3.6"/><circle cx="12" cy="-85" r="1.4" ${C}/><path d="M8 -78 q4 3 7 0"/>`;
  const bracos = braco === "cima" ? `<path d="M12 -66 Q24 -76 26 -96"/><circle cx="26" cy="-99" r="3.5" ${B}/>` : `<path d="M10 -66 Q16 -50 6 -34"/><circle cx="6" cy="-32" r="3.5" ${B}/>`;
  const cadeira = `<path d="M-14 -80 V-36 H34 M-14 -80 h-8 M30 -36 V-10"/><circle cx="0" cy="-26" r="26" ${B}/><circle cx="0" cy="-26" r="20"/><circle cx="0" cy="-26" r="3" ${C}/><circle cx="34" cy="-6" r="6" ${B}/>`;
  return `${cadeira}${pernas}${corpo}${bracos}${cabeca}`;
};
// Pessoa sentada no chão, de frente (adulto de calça): joelhos dobrados para os lados.
const sentadaNoChao = (svgPessoa) =>
  g(0, 16, svgPessoa.replace(/<path d="M-7 -46 L-8 0 M7 -46 L8 0 M-14 1 h8 M6 1 h8"\/>/, '<path d="M-7 -46 L-26 -34 L-22 -16 M7 -46 L26 -34 L22 -16 M-28 -15 h8 M20 -15 h8"/>'));

// ---------- Bichos e objetos ----------
// Gambá de lado, virado para a direita, pés em (0,0).
const gamba = (filhotes = 0) =>
  `<path d="M-26 -16 q-30 4 -40 -12 q-4 -10 6 -10" stroke-width="2.2"/><path d="M-18 -10 v10 M-8 -10 v10 M10 -10 v10 M20 -10 v10"/><ellipse cx="0" cy="-20" rx="28" ry="13" ${B}/>` +
  `<path d="M22 -28 Q30 -40 44 -32 L58 -24 Q50 -18 40 -18 Q28 -16 22 -28 Z" ${B}/><circle cx="30" cy="-38" r="6" ${B}/><circle cx="38" cy="-30" r="1.5" ${C}/><circle cx="58" cy="-24" r="2" ${C}/><path d="M52 -26 l8 -3 M52 -23 l8 1" stroke-width="1"/>` +
  Array.from({ length: filhotes }, (_, i) => `<g transform="translate(${-18 + i * 7} ${-34 - (i % 2) * 3})"><ellipse cx="0" cy="0" rx="5" ry="3.5" ${B}/><circle cx="5" cy="-1" r="2.5" ${B}/><circle cx="6" cy="-1.5" r="0.6" ${C}/></g>`).join("");
const telhado = (x1, x2, y) => `<path d="M${x1} ${y} L${(x1 + x2) / 2} ${y - 60} L${x2} ${y} Z" ${B}/><path d="M${x1 + 10} ${y} V${y + 140} M${x2 - 10} ${y} V${y + 140}"/><path d="M${x1 - 6} ${y + 4} H${x2 + 6}" stroke-width="4"/>`;
const lanterna = (x, y, ang = 0) => g(x, y, `<path d="M0 -5 h18 v10 h-18 Z" ${B}/><path d="M18 -8 h6 v16 h-6 Z" ${B}/><path d="M24 -8 L80 -28 M24 8 L80 28" stroke-dasharray="3 5"/>`, `rotate(${ang})`);
const lataLixo = (x, y, tampa = true) => `<path d="M${x - 18} ${y} l-3 -40 h42 l-3 40 Z" ${B}/><path d="M${x - 14} ${y - 30} v24 M${x} ${y - 30} v24 M${x + 14} ${y - 30} v24" stroke-width="1.3"/>` + (tampa ? `<path d="M${x - 24} ${y - 40} h48 v-6 h-48 Z M${x - 6} ${y - 46} h12 v-4 h-12 Z" ${B}/>` : "");
const jaqueira = (x, y, s = 1) => g(x, y, `<path d="M-8 0 V-60 M8 0 V-60 M0 -50 l-24 -20 M0 -56 l20 -20"/><path d="M0 -60 C-70 -58 -76 -140 -16 -144 C4 -170 56 -160 60 -130 C100 -116 80 -58 0 -60 Z" ${B}/><ellipse cx="-8" cy="-48" rx="8" ry="12" ${B}/><ellipse cx="14" cy="-44" rx="7" ry="10" ${B}/><circle cx="-2" cy="-90" r="6"/>`, esc(s));
// Lagartixa vista de cima, cabeça para cima.
const lagartixa = (x, y, s = 1, ang = 0, rabo = true) =>
  g(x, y, `<path d="M-6 -6 l-12 -6 l-3 -5 M-6 -6 l-12 -6 l-6 -1 M6 -6 l12 -6 l3 -5 M6 -6 l12 -6 l6 -1 M-6 10 l-12 8 l-5 -2 M-6 10 l-12 8 l-2 5 M6 10 l12 8 l5 -2 M6 10 l12 8 l2 5" stroke-width="1.6"/>` +
    (rabo ? `<path d="M0 18 Q-4 36 4 50 Q10 60 4 70" stroke-width="4"/>` : `<path d="M-2 18 l2 6 l2 -6" stroke-width="2"/>`) +
    `<ellipse cx="0" cy="4" rx="7" ry="15" ${B}/><ellipse cx="0" cy="-16" rx="6" ry="8" ${B}/><circle cx="-3" cy="-18" r="1.4" ${C}/><circle cx="3" cy="-18" r="1.4" ${C}/>`, `rotate(${ang})${s !== 1 ? ` scale(${s})` : ""}`);
const raboSolto = (x, y, s = 1) => g(x, y, `<path d="M0 0 Q-6 14 2 24 Q8 34 0 42" stroke-width="4"/><path d="M-10 4 l-4 -3 M10 18 l5 -2 M-8 30 l-5 2" stroke-width="1.3"/>`, esc(s));
const lampada = (x, y) => `<path d="M${x} ${y - 30} v14"/><path d="M${x - 6} ${y - 16} h12 v6 h-12 Z" ${B}/><circle cx="${x}" cy="${y}" r="10" ${B}/><path d="M${x - 18} ${y} h-6 M${x + 18} ${y} h6 M${x - 13} ${y + 13} l-4 4 M${x + 13} ${y + 13} l4 4 M${x} ${y + 18} v6"/>`;
const cadeira = (x, y) => `<path d="M${x - 18} ${y} V${y - 40} H${x + 18} V${y} M${x - 18} ${y - 40} V${y - 80}" /><path d="M${x - 22} ${y - 40} h44 v-6 h-44 Z" ${B}/>`;
const mosquito = (x, y, s = 1) => g(x, y, `<path d="M-6 0 L6 0 M-4 0 l-4 6 M0 0 l-1 7 M4 0 l4 6"/><path d="M-1 -2 q-6 -8 -1 -10 q4 4 1 10 M1 -2 q6 -8 9 -5 q-4 5 -9 5" ${B}/>`, esc(s));
// Tartaruga marinha vista de cima, cabeça para a direita.
const tartaruga = (x, y, s = 1, ang = 0) =>
  g(x, y, `<path d="M10 -18 Q30 -44 46 -34 Q36 -22 16 -12 Z M10 18 Q30 44 46 34 Q36 22 16 12 Z M-24 -14 Q-38 -26 -46 -18 Q-38 -10 -26 -8 Z M-24 14 Q-38 26 -46 18 Q-38 10 -26 8 Z" ${B}/><path d="M-30 0 l-10 0"/><ellipse cx="0" cy="0" rx="32" ry="24" ${B}/><path d="M-12 -14 L12 -14 L20 0 L12 14 L-12 14 L-20 0 Z M-12 -14 L-20 -20 M12 -14 L18 -21 M-12 14 L-20 20 M12 14 L18 21 M-20 0 L-32 0 M20 0 L32 0" stroke-width="1.5"/><ellipse cx="40" cy="0" rx="10" ry="8" ${B}/><circle cx="44" cy="-3" r="1.4" ${C}/><circle cx="44" cy="3" r="1.4" ${C}/>`, `rotate(${ang})${s !== 1 ? ` scale(${s})` : ""}`);
const ovos = (x, y, n = 7) => Array.from({ length: n }, (_, i) => `<circle cx="${x - 20 + (i % 4) * 12 + (i >= 4 ? 6 : 0)}" cy="${y - (i >= 4 ? 10 : 0)}" r="6" ${B}/>`).join("");
const mar = (y) => `<path d="M0 ${y} q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0"/>`;
const colete = `<path d="M-16 -96 L-16 -50 M16 -96 L16 -50 M-16 -74 h32" stroke-width="1.5"/>`;
const lanternaVermelha = (x, y) => `<path d="M${x} ${y} h10 v-6 h-10 Z" ${B}/><path d="M${x + 10} ${y - 3} l20 8" stroke-dasharray="2 4" stroke-width="1.3"/>`;
const estacas = (x, y) => `<path d="M${x - 30} ${y} v-30 M${x + 30} ${y} v-30 M${x - 30} ${y - 24} H${x + 30}"/><path d="M${x - 14} ${y - 52} h28 v18 h-28 Z M${x} ${y - 34} v10" ${B}/>`;
// Carrapato visto de cima.
const carrapato = (x, y, s = 1) => g(x, y, `<path d="M-6 -4 l-10 -6 l-4 -6 M-7 0 l-12 -2 l-5 -4 M-7 4 l-12 4 l-4 4 M-6 8 l-10 8 l-2 6 M6 -4 l10 -6 l4 -6 M7 0 l12 -2 l5 -4 M7 4 l12 4 l4 4 M6 8 l10 8 l2 6" stroke-width="1.5"/><ellipse cx="0" cy="4" rx="9" ry="12" ${B}/><path d="M-4 -8 h8 l-2 -6 h-4 Z" ${B}/><path d="M-4 2 q4 3 8 0" stroke-width="1.2"/>`, esc(s));
const capimAlto = (x, y, n = 6) => `<path d="${Array.from({ length: n }, (_, i) => `M${x + i * 12} ${y} q${(i % 2 ? 1 : -1) * 6} -24 ${(i % 2 ? 1 : -1) * 4} -46`).join(" ")}"/>`;
const espelhoMao = (x, y, ang = 0) => g(x, y, `<circle cx="0" cy="-20" r="14" ${B}/><circle cx="0" cy="-20" r="10" stroke-width="1"/><path d="M0 -6 V14" stroke-width="4"/>`, `rotate(${ang})`);
const cavalo = `<path d="M-30 -30 q-12 6 -12 22" stroke-width="3"/><path d="M-26 -24 v24 M-16 -24 v24 M16 -24 v24 M26 -24 v24"/><ellipse cx="0" cy="-34" rx="32" ry="14" ${B}/><path d="M22 -40 L36 -72 L52 -64 L42 -36 Z" ${B}/><path d="M36 -72 l-2 -10 l6 6"/><ellipse cx="54" cy="-62" rx="10" ry="8" ${B}/><circle cx="46" cy="-68" r="1.5" ${C}/><path d="M30 -64 q-6 10 -6 22 M34 -58 q-4 8 -4 16" stroke-width="1.5"/>`;
const picole = (x, y, s = 1, pingando = false) => g(x, y, `<path d="M-2 0 v18 h4 v-18" ${B}/><path d="M-12 0 v-40 q0 -10 12 -10 q12 0 12 10 v40 Z" ${B}/><path d="M-6 -36 v20" stroke-width="1.5"/>${pingando ? `<path d="M-12 -6 q-4 8 0 12 q4 -4 0 -12 Z M10 -2 q4 10 0 14 q-4 -4 0 -14 Z" ${B}/>` : ""}`, esc(s));
const prato = (x, y, w = 60) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="7" ${B}/>`;
const gelo = (x, y, s = 1, derretendo = 0) => g(x, y, `<path d="M-10 0 v-16 l6 -6 h16 v16 l-6 6 Z M-10 -16 h16 l6 -6 M6 -16 v16" ${B}/>${derretendo ? `<ellipse cx="2" cy="2" rx="${14 + derretendo * 6}" ry="${3 + derretendo}" ${B}/>` : ""}`, esc(s));
const chaleira = (x, y) => `<path d="M${x - 26} ${y} q-4 -30 10 -40 h32 q14 10 10 40 Z" ${B}/><path d="M${x + 22} ${y - 20} l18 -16" stroke-width="5"/><path d="M${x - 14} ${y - 40} q16 -16 32 0"/><path d="M${x + 44} ${y - 44} q-6 -10 2 -20 q8 -10 0 -20 M${x + 54} ${y - 46} q-6 -10 2 -18" stroke-dasharray="3 4"/>`;
const copo = (x, y, extra = "") => `<path d="M${x - 18} ${y - 60} l4 60 h28 l4 -60" ${B}/><path d="M${x - 16} ${y - 40} q8 -4 16 0 q8 4 16 0"/>${extra}`;
const pilhas = (x, y) => `<path d="M${x} ${y} h44 v18 h-44 Z M${x + 44} ${y} h44 v18 h-44 Z" ${B}/><path d="M${x + 88} ${y + 5} h5 v8 h-5" /><path d="M${x + 8} ${y + 9} h8 M${x + 56} ${y + 9} h8 M${x + 60} ${y + 5} v8"/>`;
const lampadinha = (x, y) => `<circle cx="${x}" cy="${y}" r="13" ${B}/><path d="M${x - 7} ${y + 11} h14 v10 h-14 Z" ${B}/><path d="M${x - 5} ${y + 4} q2 -10 5 -4 q3 -6 5 4" stroke-width="1.3"/><path d="M${x - 22} ${y - 10} l-8 -4 M${x + 22} ${y - 10} l8 -4 M${x} ${y - 20} v-8 M${x - 18} ${y + 4} h-8 M${x + 18} ${y + 4} h8"/>`;
const navio = (x, y, s = 1) => g(x, y, `<path d="M-90 -30 H90 L70 0 H-74 Z" ${B}/><path d="M-60 -30 v-24 h80 v24 M-50 -54 v-16 h40 v16 M-80 -16 h150" ${B}/><path d="M-50 -44 h10 M-30 -44 h10 M-10 -44 h10 M0 -70 v-14 h12 v14" />`, esc(s));
const barquinho = (x, y, s = 1) => g(x, y, `<path d="M-30 -16 H30 L20 0 H-20 Z" ${B}/><path d="M0 -16 V-46 L22 -22 H0" ${B}/>`, esc(s));
const bacia = (x, y, w = 160, h = 50) => `<path d="M${x - w / 2} ${y - h} h${w} l-16 ${h} h${-w + 32} Z" ${B}/><path d="M${x - w / 2 + 6} ${y - h + 14} q${w / 4} -5 ${w / 2 - 6} 0 q${w / 4} 5 ${w / 2 - 6} 0" stroke-width="1.3"/>`;
const tigela = (x, y, s = 1) => g(x, y, `<path d="M-24 -14 Q-20 4 0 4 Q20 4 24 -14 Z" ${B}/>`, esc(s));
const setaCima = (x, y) => `<path d="M${x} ${y} v-24 l-6 8 M${x} ${y - 24} l6 8" stroke-width="1.6"/>`;
const planeta = (x, y, r, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" ${B}/>${extra}`;
const varal = (x1, x2, y) => `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + 14} ${x2} ${y}"/>`;
const folhaDesenho = (x, y, conteudo, ang = 0) => g(x, y, `<path d="M-26 0 h52 v40 h-52 Z" ${B}/><path d="M-6 -4 v8 M6 -4 v8" stroke-width="2"/>${conteudo}`, `rotate(${ang})`);
const bonequinhos = (n, x0 = -18, y = 32, passo = 9) => Array.from({ length: n }, (_, i) => `<circle cx="${x0 + i * passo}" cy="${y - 14}" r="3" stroke-width="1.2"/><path d="M${x0 + i * passo} ${y - 11} v8 M${x0 + i * passo - 3} ${y} l3 -3 l3 3" stroke-width="1.2"/>`).join("");
const casinhaMini = (x, y) => `<path d="M${x - 8} ${y} v-10 l8 -7 l8 7 v10 Z" stroke-width="1.2"/>`;
const gol = (x, y) => `<path d="M${x} ${y} V${y - 70} H${x + 90} V${y}" stroke-width="4"/><path d="M${x + 10} ${y - 70} V${y} M${x + 30} ${y - 70} V${y} M${x + 50} ${y - 70} V${y} M${x + 70} ${y - 70} V${y} M${x} ${y - 50} H${x + 90} M${x} ${y - 30} H${x + 90} M${x} ${y - 10} H${x + 90}" stroke-width="1"/>`;
const bola = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" ${B}/><path d="M${x - 4} ${y - 4} l4 3 l4 -3 M${x} ${y - 1} v6" stroke-width="1.3"/>`;
const fogaozinho = (x, y) => `<path d="M${x - 30} ${y} v-50 h60 v50 Z" ${B}/><circle cx="${x - 14}" cy="${y - 42}" r="6"/><circle cx="${x + 14}" cy="${y - 42}" r="6"/><path d="M${x - 22} ${y - 28} h44 v22 h-44 Z"/>`;
const panelinha = (x, y) => `<path d="M${x - 14} ${y} v-16 h28 v16 Z M${x - 14} ${y - 12} h-8 M${x + 14} ${y - 12} h8" ${B}/>`;
const avental = `<path d="M-10 -60 h20 v26 h-20 Z" stroke-width="1.5"/>`;
const predio = (x, y, w, h) => `<path d="M${x} ${y} V${y - h} H${x + w} V${y} Z" ${B}/>`;
const janela = (x, y, w = 50, h = 40, quebrada = false) => `<path d="M${x} ${y} h${w} v${h} h${-w} Z" ${B}/>` + (quebrada ? `<path d="M${x + w / 2} ${y + h / 2} l-14 -14 M${x + w / 2} ${y + h / 2} l16 -12 M${x + w / 2} ${y + h / 2} l-18 10 M${x + w / 2} ${y + h / 2} l12 14 M${x + w / 2} ${y + h / 2} l2 -18" stroke-width="1.4"/>` : `<path d="M${x + w / 2} ${y} v${h}"/>`);
const cacos = (x, y) => `<path d="M${x} ${y} l6 -8 l4 8 Z M${x + 16} ${y} l4 -6 l6 6 Z M${x - 14} ${y} l3 -5 l5 5 Z" stroke-width="1.3"/>`;
const muro = (x, y, w = 80, h = 70) => `<path d="M${x} ${y} V${y - h} H${x + w} V${y} Z" ${B}/><path d="M${x} ${y - h / 2} h${w} M${x + w / 2} ${y - h} v${h / 2} M${x + w / 4} ${y - h / 2} v${h / 2} M${x + (3 * w) / 4} ${y - h / 2} v${h / 2}" stroke-width="1.2"/>`;
const porta = (x, y) => `<path d="M${x} ${y} V${y - 120} H${x + 60} V${y}" ${B}/><circle cx="${x + 50}" cy="${y - 60}" r="3"/>`;
const geladeira = (x, y) => `<path d="M${x} ${y} V${y - 180} H${x + 90} V${y} Z M${x} ${y - 120} H${x + 90} M${x + 78} ${y - 150} v20 M${x + 78} ${y - 100} v30" ${B}/>`;
const quadroTarefas = (x, y) => {
  const rostos = [0, 1, 2, 3].map((i) => `<circle cx="${x + 10}" cy="${y + 12 + i * 18}" r="5" stroke-width="1.2"/><path d="M${x + 20} ${y + 12 + i * 18} h24" stroke-width="1.2"/>` + [0, 1, 2].map((j) => `<rect x="${x + 50 + j * 12}" y="${y + 7 + i * 18}" width="9" height="9" stroke-width="1.2"/>` + ((i + j) % 2 === 0 ? `<path d="M${x + 52 + j * 12} ${y + 11 + i * 18} l2 3 l4 -6" stroke-width="1.4"/>` : "")).join("")).join("");
  return `<path d="M${x} ${y} h90 v76 h-90 Z" ${B}/>${rostos}`;
};
const brinquedos = (pts) => pts.map(([x, y], i) => [bola(x, y - 7, 7), `<path d="M${x - 10} ${y} h20 v-8 h-20 Z" ${B}/><circle cx="${x - 5}" cy="${y + 1}" r="3" ${B}/><circle cx="${x + 5}" cy="${y + 1}" r="3" ${B}/>`, `<path d="M${x - 6} ${y} h12 v-12 h-12 Z" ${B}/>`][i % 3]).join("");
const sofa = (x, y, w = 200) => `<path d="M${x - w / 2} ${y} v-56 q0 -10 10 -10 h${w - 20} q10 0 10 10 v56" ${B}/><path d="M${x - w / 2 - 10} ${y} v-34 h22 v34 M${x + w / 2 + 10} ${y} v-34 h-22 v34" ${B}/><path d="M${x - w / 2 + 12} ${y - 22} h${w - 24}"/>`;
const mesa = (x, y, w) => `<path d="M${x - w / 2} ${y} h${w} v8 h${-w} Z" ${B}/><path d="M${x - w / 2 + 10} ${y + 8} V240 M${x + w / 2 - 10} ${y + 8} V240"/>`;
const pratoMesa = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="4" ${B}/>`;
const guardanapo = (x, y) => `<path d="M${x - 6} ${y} l6 -12 l6 12 Z" ${B}/>`;

// ================= BICHOS DE VERDADE =================
// ---------- O gambá do telhado ----------
const GA = pasta("o-gamba-do-telhado");
svg(GA + "capa.svg", "Uma mamãe gambá andando num galho, com os filhotes agarrados nas costas", `
${lua(340, 50, 26)}${estrelas([[60, 40], [180, 30], [250, 80]])}
<path d="M0 220 Q200 190 400 210" stroke-width="6"/><path d="M300 202 q20 -30 50 -40 M100 210 q-10 -30 -40 -40"/>
${g(190, 206, gamba(6), "scale(2.8)")}
`, 300);
svg(GA + "1.svg", "A mamãe gambá no beiral do telhado com os filhotes nas costas, e Lia e o vô iluminando com a lanterna", `
${lua(370, 30, 14)}
${telhado(40, 300, 100)}
${g(200, 104, gamba(6), "scale(1.2)")}
${g(90, 244, vo("frente"), "scale(0.95)")}
${lanterna(118, 166, -40)}
${g(150, 244, lia("baixo"), "scale(0.95)")}
<path d="M0 242 H400"/>
`);
svg(GA + "2.svg", "O vô fechando o buraco do forro com uma tábua, e Lia tampando a lata de lixo", `
${sol(370, 34)}
${telhado(20, 240, 80)}
<path d="M84 76 l60 -8 v14 l-60 8 Z" ${B}/>
${g(110, 242, vo("cima"))}
${g(290, 242, lia("frente"))}
${lataLixo(340, 240)}
${jaqueira(370, 242, 0.6).replace('transform="translate(370 242) scale(0.6)"', 'transform="translate(390 150) scale(0.5)"')}
<path d="M0 242 H400"/>
`);

// ---------- A lagartixa da parede ----------
const LG = pasta("a-lagartixa-da-parede");
svg(LG + "capa.svg", "Uma lagartixa na parede, vista de cima, com os dedos abertos", `
<path d="M0 0 H400 V300 H0 Z" stroke="none"/>
<path d="M0 100 H400 M0 200 H400 M100 0 V100 M300 0 V100 M200 100 V200 M0 200 V300 M300 200 V300" stroke-width="1"/>
${lagartixa(200, 130, 3.2, -20)}
${mosquito(330, 60, 1.6)}
`, 300);
svg(LG + "1.svg", "Lia em cima da cadeira, assustada, com o rabo da lagartixa na mão, e a lagartixa fugindo pela parede", `
<path d="M0 240 H400"/>
${lampada(320, 50)}
${cadeira(160, 240)}
${g(160, 196, lia("frente", '<circle cx="0" cy="-71" r="2.5"/>'))}
${raboSolto(190, 138, 0.8)}
${lagartixa(280, 120, 1.2, 40, false)}
<path d="M250 150 l-14 10 M244 140 l-16 4" stroke-width="1.4"/>
`);
svg(LG + "2.svg", "A lagartixa no teto, de cabeça para baixo, perto da lâmpada, caçando um mosquito", `
<path d="M0 30 H400" stroke-width="4"/>
${lampada(260, 70)}
${lagartixa(170, 90, 1.5, 150)}
${mosquito(220, 110, 1.3)}${mosquito(300, 130)}${mosquito(330, 100)}
${g(80, 244, vo("baixo"), "scale(0.9)")}
${g(140, 244, lia("baixo"), "scale(0.9)")}
<path d="M0 242 H400"/>
`);

// ---------- A tartaruga que voltou para o mar ----------
const TT = pasta("a-tartaruga-que-voltou-para-o-mar");
svg(TT + "capa.svg", "Uma tartaruga marinha nadando no mar, vista de cima, com bolhas", `
${mar(40)}
${tartaruga(200, 160, 2.8, -15)}
${tartaruga(70, 250, 0.6, -40)}${tartaruga(340, 260, 0.5, -20)}
<circle cx="320" cy="90" r="5"/><circle cx="335" cy="70" r="3"/><circle cx="90" cy="100" r="4"/>
`, 300);
svg(TT + "1.svg", "A tartaruga marinha cavando a areia à noite, e Lia, o vô e a bióloga olhando de longe", `
${lua(60, 40, 18)}${estrelas([[150, 30], [250, 50], [360, 30]])}
${mar(120)}
<path d="M0 140 Q200 130 400 142"/>
<path d="M210 222 q30 -16 60 0" />
${tartaruga(240, 206, 1.2, 0)}
<path d="M200 214 l-10 6 M196 202 l-12 -2" stroke-width="1.3"/>
${g(60, 244, vo("baixo"), "scale(0.85)")}
${g(104, 244, lia("baixo"), "scale(0.85)")}
${g(340, 244, pessoa({ cabelo: "rabo", roupa: "calca", braco: "frenteEsq", extra: colete }), "scale(0.9)")}
${lanternaVermelha(296, 170)}
`);
svg(TT + "2.svg", "As tartaruguinhas saindo do ninho e correndo pela areia até as ondas, de noite", `
${lua(340, 40, 20)}${estrelas([[60, 30], [160, 50], [250, 30]])}
${mar(110)}${mar(130)}
${estacas(80, 230)}
<path d="M50 236 q30 -14 60 0" />
${[[140, 210], [180, 190], [220, 175], [260, 160], [120, 228], [300, 150], [200, 210]].map(([x, y], i) => tartaruga(x, y, 0.35, -30 - i * 3)).join("")}
`);

// ---------- O carrapato escondido ----------
const CR = pasta("o-carrapato-escondido");
svg(CR + "capa.svg", "Um carrapato grande, visto de cima, numa folha de capim", `
<path d="M40 290 Q120 140 330 40 Q260 160 60 290 Z" ${B}/><path d="M50 288 Q180 160 320 46" stroke-width="1.4"/>
${carrapato(210, 150, 4)}
`, 300);
svg(CR + "1.svg", "O vô Bento mostrando com o espelhinho o carrapato atrás da orelha de Lia", `
${g(140, 244, vo("frente"))}
${espelhoMao(186, 170, 20)}
${g(240, 244, lia("baixo"))}
${carrapato(253, 167, 0.35)}
<circle cx="253" cy="167" r="9" stroke-dasharray="2 3" stroke-width="1.2"/>
<path d="M0 242 H400"/>
`);
svg(CR + "2.svg", "Lia vestida de exploradora, de calça clara com a meia por cima e bota, e o vô ao lado no pasto", `
${sol(360, 36)}
${capimAlto(10, 240, 6)}${capimAlto(300, 240, 8)}
${g(120, 242, vo("frente"))}
${g(200, 242, lia("baixo", '<path d="M-14 -10 h12 v10 h-12 Z M2 -10 h12 v10 h-12 Z" fill="#FFFFFF"/>', "calca", "aba"))}
${g(310, 240, cavalo, "scale(0.85)")}
<path d="M0 240 H400"/>
`);

// ================= COMO FUNCIONA =================
// ---------- O picolé que derreteu ----------
const PI = pasta("o-picole-que-derreteu");
svg(PI + "capa.svg", "Um picolé derretendo e pingando no sol", `
${sol(320, 70, 26)}
${picole(170, 220, 2.6, true)}
<ellipse cx="170" cy="282" rx="40" ry="8" ${B}/>
<path d="M140 120 l-10 -10 M200 112 l10 -10" stroke-width="1.6"/>
`, 300);
svg(PI + "1.svg", "Caio na calçada, com o picolé derretendo e pingando, e o sol forte no céu", `
${sol(340, 50, 22)}
${g(180, 242, caio("frente"))}
${picole(212, 186, 0.9, true)}
<ellipse cx="214" cy="236" rx="16" ry="4" ${B}/>
<path d="M0 242 H400 M0 252 H400"/>
`);
svg(PI + "2.svg", "As três roupas da água: o gelo, o copo de água e o vapor saindo da chaleira", `
${prato(70, 200)}${gelo(70, 196, 1.6)}
${copo(200, 210)}
${chaleira(320, 210)}
<path d="M110 160 h40 l-8 -5 M150 160 l-8 5 M240 160 h30 l-8 -5 M270 160 l-8 5" stroke-width="1.6"/>
<path d="M0 214 H400"/>
`);

// ---------- Como a lâmpada acende ----------
const LA = pasta("como-a-lampada-acende");
svg(LA + "capa.svg", "Uma lampadinha acesa ligada a duas pilhas por fios", `
${pilhas(110, 220)}
${lampadinha(200, 100)}
<path d="M110 229 H80 V100 H186 M298 229 H320 V100 H214" />
`, 300);
svg(LA + "1.svg", "Caio segurando os dois fios encostados na lampadinha acesa, ligada às pilhas, e a tia Rosa ao lado", `
${mesa(220, 196, 260)}
${pilhas(150, 178)}
${lampadinha(270, 130)}
<path d="M150 187 Q120 150 262 140 M238 187 Q300 170 278 144"/>
${g(110, 244, caio("frente"))}
${g(350, 244, rosa("frenteEsq"))}
<path d="M0 242 H400"/>
`);
svg(LA + "2.svg", "O desenho do circuito: as pilhas, os fios formando uma roda e a lâmpada acesa, com setinhas mostrando o caminho", `
${pilhas(150, 200)}
${lampadinha(200, 60)}
<path d="M150 209 H80 V60 H186 M238 209 H320 V60 H214" />
<path d="M100 150 v-30 l-6 8 M100 120 l6 8 M140 60 h20 l-6 -5 M160 60 l-6 5 M300 100 v30 l-6 -8 M300 130 l6 -8" stroke-width="1.6"/>
`);

// ---------- Por que o barco flutua ----------
const BA = pasta("por-que-o-barco-flutua");
svg(BA + "capa.svg", "Um barquinho boiando na água, com setinhas da água empurrando para cima", `
${sol(340, 50)}
${barquinho(190, 180, 3)}
${mar(190)}${mar(210)}
${setaCima(140, 260)}${setaCima(190, 268)}${setaCima(240, 260)}
`, 300);
svg(BA + "1.svg", "Caio e a tia Rosa no porto, olhando o navio gigante de ferro, com barquinhos na água", `
${mar(190)}${mar(210)}
${navio(260, 186, 1.2)}
${barquinho(60, 196, 0.7)}
<path d="M0 230 H150 V260"/>
${g(60, 230, rosa("frente"), "scale(0.8)")}
${g(110, 230, caio("cima"), "scale(0.8)")}
`);
svg(BA + "2.svg", "A bola de massinha no fundo da bacia e o barquinho de massinha boiando, com setinhas da água empurrando para cima", `
${bacia(200, 230, 300, 120)}
<circle cx="120" cy="214" r="14" ${B}/>
${tigela(270, 136, 1.6)}
${setaCima(250, 180)}${setaCima(290, 180)}
<path d="M120 150 v36 l-6 -8 M120 186 l6 -8" stroke-width="1.6"/>
`);

// ---------- A família do Sol ----------
const SO = pasta("a-familia-do-sol");
const saturno = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.9}" ry="${r * 0.5}" ${B}/><circle cx="${x}" cy="${y}" r="${r}" ${B}/><path d="M${x - r * 1.9} ${y} A${r * 1.9} ${r * 0.5} 0 0 0 ${x + r * 1.9} ${y}"/>`;
const jupiter = (x, y, r) => `${planeta(x, y, r)}<path d="M${x - r * 0.9} ${y - r * 0.3} h${r * 1.8} M${x - r * 0.95} ${y + r * 0.2} h${r * 1.9}" stroke-width="1.3"/><ellipse cx="${x + r * 0.3}" cy="${y + r * 0.5}" rx="${r * 0.2}" ry="${r * 0.12}"/>`;
const fila = (y) => [[60, 3], [80, 6], [102, 6.5], [124, 4.5], [170, 30], [250, 24], [318, 12], [362, 11.5]].map(([x, r], i) => (i === 4 ? jupiter(x, y, r) : i === 5 ? saturno(x, y, r) : planeta(x, y, r))).join("");
svg(SO + "capa.svg", "O Sol e os planetas em volta dele, com Saturno e seus anéis", `
<path d="M-60 300 A200 200 0 0 0 -60 -100" ${B}/><path d="M150 40 l14 -10 M160 100 h16 M150 160 l14 10" stroke-width="1.6"/>
<path d="M150 150 m-110 0 a110 40 0 1 0 220 0 a110 40 0 1 0 -220 0" stroke-width="1" stroke-dasharray="3 6"/>
${planeta(210, 120, 8, '<path d="M206 118 q4 -4 8 2" stroke-width="1.2"/>')}${jupiter(110, 186, 26)}${saturno(320, 90, 22)}${planeta(370, 210, 12)}
${estrelas([[260, 30], [360, 260], [200, 270], [290, 170]])}
`, 300);
svg(SO + "1.svg", "A tia Rosa e Caio no quintal, com a bola de praia amarela no meio e as frutas na mesa", `
<circle cx="200" cy="204" r="36" ${B}/><path d="M164 204 q36 -20 72 0 M200 168 q-14 36 0 72" stroke-width="1.4"/>
${mesa(330, 190, 120)}
<ellipse cx="300" cy="176" rx="22" ry="15" ${B}/><circle cx="340" cy="178" r="12" ${B}/><circle cx="368" cy="182" r="7" ${B}/><circle cx="380" cy="184" r="3"/>
${g(70, 242, rosa("frente"))}
${g(130, 242, caio("cima"))}
<path d="M0 240 H400"/>
`);
svg(SO + "2.svg", "Os oito planetas em fila ao lado do Sol, cada um de um tamanho, com Saturno e seus anéis", `
<path d="M-40 260 A120 140 0 0 0 -40 0" />
<path d="M0 0 A120 140 0 0 1 20 130 A120 140 0 0 1 0 260" ${B}/>
${fila(130)}
${estrelas([[120, 40], [220, 230], [300, 30], [380, 220]])}
`);

// ================= CONVIVÊNCIA =================
// ---------- Cada família é de um jeito ----------
const FA = pasta("cada-familia-e-de-um-jeito");
svg(FA + "capa.svg", "Vários desenhos de famílias diferentes pendurados num varal", `
${varal(10, 390, 60)}
${folhaDesenho(70, 70, bonequinhos(2), -4)}${folhaDesenho(160, 76, bonequinhos(5, -20, 32, 10), 3)}${folhaDesenho(250, 76, bonequinhos(3), -3)}${folhaDesenho(335, 68, bonequinhos(4, -16, 32, 10), 4)}
${varal(10, 390, 170)}
${folhaDesenho(110, 180, casinhaMini(-12, 30) + casinhaMini(12, 30) + bonequinhos(1, 0), 3)}${folhaDesenho(210, 184, bonequinhos(4, -14, 32, 9), -2)}${folhaDesenho(310, 178, bonequinhos(2, -6, 32, 12), 4)}
`, 300);
svg(FA + "1.svg", "O varal da sala com os desenhos das famílias pendurados, todos diferentes, e a turma olhando", `
${varal(10, 390, 30)}
${folhaDesenho(60, 38, bonequinhos(2))}${folhaDesenho(140, 44, bonequinhos(5, -20, 32, 10))}${folhaDesenho(220, 46, bonequinhos(3))}${folhaDesenho(300, 42, bonequinhos(4, -16, 32, 10))}
${g(70, 244, pedro("baixo"), "scale(0.9)")}${g(120, 244, joana("baixo"), "scale(0.9)")}${g(180, 244, kiara("baixo"), "scale(0.9)")}${g(240, 244, andres("baixo"), "scale(0.9)")}${g(300, 244, gabriel("baixo"), "scale(0.9)")}${g(350, 244, miguel("rodas"), "scale(0.85)")}
<path d="M0 242 H400"/>
`);
svg(FA + "2.svg", "O desenho do Pedro com duas casas, uma de cada lado, e ele no meio de mãos dadas com a mãe e o pai", `
<path d="M20 20 h360 v220 h-360 Z" ${B}/>
${casinha(80, 220, 0.9)}${casinha(320, 220, 0.9)}
${g(150, 224, pessoa({ cabelo: "comprido", roupa: "vestido", braco: "frente" }), "scale(0.85)")}
${g(200, 224, pedro("abertos"))}
${g(250, 224, pessoa({ cabelo: "curto", roupa: "calca", braco: "frenteEsq" }), "scale(0.85)")}
${sol(340, 60, 14)}
`);

// ---------- Todo mundo pode brincar ----------
const TB = pasta("todo-mundo-pode-brincar");
svg(TB + "capa.svg", "Joana chutando a bola e Pedro de avental com uma panelinha, os dois sorrindo", `
${g(120, 286, joana("abertos"), "scale(1.5)")}
${bola(180, 270, 13)}
<path d="M200 262 h20 M204 274 h16" stroke-width="1.6"/>
${g(300, 286, pedro("frenteEsq", avental), "scale(1.5)")}
${panelinha(250, 202)}
<path d="M246 180 q-4 -8 0 -14 M256 180 q-4 -8 0 -14" stroke-dasharray="2 3"/>
<path d="M0 286 H400"/>
`, 300);
svg(TB + "1.svg", "A Joana parada perto do time de futebol, e o Pedro de avental no cantinho de cozinha, os dois tristes", `
${gol(10, 240)}
${bola(120, 232, 8)}
${g(150, 242, pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco: "cintura" }))}
${g(70, 242, pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", sorriso: false }))}
${fogaozinho(320, 240)}${panelinha(320, 190)}
${g(260, 242, pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", sorriso: false, extra: avental }))}
<path d="M0 240 H400"/>
`);
svg(TB + "2.svg", "A Joana chutando a bola no gol com a perna esquerda, e os colegas comemorando", `
${gol(290, 240)}
${bola(330, 200, 8)}<path d="M300 210 l-20 10 M296 196 l-24 -2" stroke-width="1.4"/>
${g(230, 242, joana("abertos"))}
${g(80, 242, pedro("cima"), "scale(0.9)")}${g(130, 242, kiara("cima"), "scale(0.9)")}${g(30, 242, andres("cima"), "scale(0.9)")}
<path d="M0 240 H400"/>
`);

// ---------- A janela quebrada ----------
const JQ = pasta("a-janela-quebrada");
svg(JQ + "capa.svg", "Uma janela com o vidro quebrado e uma bola de futebol voando", `
${predio(80, 300, 240, 280)}
${janela(130, 60, 140, 110, true)}
${bola(200, 115, 18)}
${cacos(160, 286)}${cacos(250, 290)}
`, 300);
svg(JQ + "1.svg", "A bola acertando a janela da dona Neusa, o vidro quebrando, e Pedro e Andrés de olhos arregalados", `
${predio(200, 240, 180, 200)}
${janela(240, 80, 70, 56, true)}
${bola(275, 108, 10)}
${janela(240, 170, 70, 50)}
${cacos(270, 240)}
${g(70, 242, pedro("abertos", '<circle cx="0" cy="-71" r="2.5"/>'))}
${g(140, 242, andres("abertos", '<circle cx="0" cy="-71" r="2.5"/>'))}
<path d="M0 240 H400"/>
`);
svg(JQ + "2.svg", "Pedro e Andrés na porta da dona Neusa, pedindo desculpas, com a mãe do Pedro e o pai do Andrés atrás", `
${porta(290, 240)}
${g(320, 238, neusa("frenteEsq"))}
${g(190, 242, pedro("baixo"))}
${g(240, 242, andres("baixo"))}
${g(130, 242, pessoa({ cabelo: "comprido", roupa: "vestido" }), "scale(0.95)")}
${g(70, 242, pessoa({ cabelo: "curto", roupa: "calca", barba: true }), "scale(0.95)")}
<path d="M0 240 H400"/>
`);

// ---------- Em casa, todo mundo ajuda ----------
const CA = pasta("em-casa-todo-mundo-ajuda");
svg(CA + "capa.svg", "A família da Joana arrumando a casa junta: a mãe, o padrasto, a Joana e o Léo", `
${g(70, 286, helena("frente"), "scale(1.1)")}
${g(150, 286, joana("frente"))}${pratoMesa(186, 226)}
${g(230, 286, leo("cima"))}
${g(320, 286, marcos("frenteEsq"), "scale(1.1)")}
<path d="M270 200 q0 -10 10 -10 h14" />
<path d="M0 286 H400"/>
`, 300);
svg(CA + "1.svg", "A mãe sentada no chão da sala bagunçada, com brinquedos e roupas espalhadas, e Joana olhando", `
${sofa(300, 240, 160)}
<path d="M240 182 q20 -10 40 0 q10 -10 30 -2 l10 10 h-80 Z" ${B}/>
${g(170, 242, sentadaNoChao(helena("baixo")))}
${brinquedos([[60, 240], [110, 242], [230, 242], [360, 242]])}
${g(60, 242, pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", sorriso: false }))}
${g(350, 236, gato, "scale(0.8)")}
<path d="M0 242 H400"/>
`);
svg(CA + "2.svg", "O quadro de tarefas pendurado na geladeira, com o desenho de cada um da família e quadradinhos marcados", `
${geladeira(150, 240)}
${quadroTarefas(150, 80)}
${g(80, 242, joana("frenteEsq"))}
${g(300, 242, leo("cima"))}
${mesa(330, 200, 100)}${pratoMesa(310, 196)}${pratoMesa(350, 196)}${guardanapo(330, 198)}
<path d="M0 240 H400"/>
`);
console.log("ok");
