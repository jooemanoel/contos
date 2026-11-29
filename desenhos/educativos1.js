// Gerador dos SVGs do primeiro lote de contos educativos (bichos, ciência, convivência).
// Uso: node desenhos/educativos1.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, pessoa, chao, flor, casinha, passaroPousado } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const esc = (s) => (s !== 1 ? `scale(${s})` : "");

// ---------- Personagens fixos ----------
const bigode = `<path d="M-8 -105 q4 -3 8 0 q4 -3 8 0"/>`;
// Lia: tranças e vestido. Vô Bento: careca, óculos e bigode.
const lia = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco, extra });
const vo = (braco = "baixo", extra = "") => pessoa({ cabelo: "careca", oculos: true, sorriso: false, roupa: "calca", braco, extra: bigode + extra });
// Caio: cabelo curto e bermuda. Tia Rosa: cabelo comprido, óculos e calça.
const caio = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco, extra });
const rosa = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", oculos: true, roupa: "calca", braco, extra });
// Escola: Pedro (espetado, bermuda), Joana (comprido, vestido), professora Clara (coque).
const pedro = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco, extra });
const joana = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", braco, extra });
// Bia (cacheado, vestido) e vó Cida (coque, óculos, vestido).
const bia = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "cacheado", roupa: "vestido", braco, extra });
const cida = (braco = "baixo", extra = "") => pessoa({ cabelo: "coque", oculos: true, roupa: "vestido", braco, extra });
// Ana (rabo, vestido), a mãe (comprido, calça) e seu Antônio (barba, casaco).
const ana = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido", braco, extra });
const mae = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", roupa: "calca", braco, extra });

// ---------- Bichos e objetos ----------
// Escorpião visto de cima, cabeça para a direita, centro em (0,0).
const escorpiao = (x, y, s = 1) =>
  g(x, y, `
<path d="M-8 -6 l-6 -10 l-6 -2 M-2 -7 l-3 -12 l-6 -4 M4 -7 l0 -12 l-4 -6 M10 -6 l4 -10 l-2 -6 M-8 6 l-6 10 l-6 2 M-2 7 l-3 12 l-6 4 M4 7 l0 12 l-4 6 M10 6 l4 10 l-2 6"/>
<path d="M16 -4 Q26 -10 32 -18 M16 4 Q26 10 32 18"/>
<path d="M30 -20 q8 -8 14 -2 l-6 2 l5 4 q-8 4 -13 -4 Z M30 20 q8 8 14 2 l-6 -2 l5 -4 q-8 -4 -13 4 Z" ${B}/>
<path d="M-18 0 c-10 0 -16 -4 -22 -10" stroke-width="7"/>
<path d="M-40 -10 c-6 -8 -4 -18 4 -20 c6 -1 10 3 10 8" stroke-width="5"/>
<path d="M-26 -22 q4 2 2 8 l-4 -4" ${B}/>
<ellipse cx="0" cy="0" rx="18" ry="9" ${B}/><path d="M-10 -8 v16 M-2 -9 v18 M6 -8 v16"/>
<circle cx="16" cy="-2" r="1.2" ${C}/><circle cx="16" cy="2" r="1.2" ${C}/>`, esc(s));
// Abelha voando, de lado, virada para a direita.
const abelha = (x, y, s = 1) =>
  g(x, y, `<path d="M-4 -6 q-6 -16 6 -16 q6 4 -2 16 M2 -6 q4 -16 14 -12 q2 6 -10 12" ${B}/><ellipse cx="0" cy="0" rx="12" ry="7" ${B}/><path d="M-4 -6 v12 M2 -7 v14 M-12 0 l-5 0"/><circle cx="14" cy="-1" r="5" ${B}/><circle cx="16" cy="-2" r="1" ${C}/><path d="M16 -6 q2 -6 6 -6 M14 -6 q0 -6 3 -8"/>`, esc(s));
const mosquito = (x, y, s = 1) =>
  g(x, y, `<path d="M-10 0 L10 0 M-6 0 l-8 10 M0 0 l-2 12 M6 0 l6 10 M10 0 l8 -2"/><path d="M-9 5 l2 2 M-3 6 l2 2 M8 5 l2 2" /><ellipse cx="-4" cy="-2" rx="10" ry="3" ${B}/><path d="M-2 -4 q-10 -14 -2 -16 q6 6 2 16 M2 -4 q10 -14 14 -8 q-6 8 -14 8" ${B}/>`, esc(s));
const larva = (x, y, s = 1) => g(x, y, `<path d="M0 0 q3 -4 0 -8 q-3 -4 0 -8 M-2 -16 h4"/>`, esc(s));
// Lagarta lisa, de lado, para a direita.
const lagarta = (x, y, s = 1) =>
  g(x, y, [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${-30 + i * 10}" cy="${-6 - (i === 2 ? 4 : 0)}" r="6.5" ${B}/>`).join("") + `<circle cx="32" cy="-9" r="7.5" ${B}/><circle cx="35" cy="-11" r="1.3" ${C}/><path d="M33 -16 l2 -6 M37 -15 l4 -5"/>`, esc(s));
// Taturana peluda.
const taturana = (x, y, s = 1) =>
  g(x, y, `<path d="M-24 0 Q0 -14 24 0 Q0 6 -24 0 Z" ${B}/>` + Array.from({ length: 13 }, (_, i) => { const t = -22 + i * 3.8; const yy = -0.024 * (t * t) + -0.2; return `<path d="M${t} ${-6 + (t * t) / 100} l${(i % 2) * 2 - 1} -8"/>`; }).join("") + `<circle cx="22" cy="-2" r="1.2" ${C}/>`, esc(s));
const crisalida = (x, y, s = 1) => g(x, y, `<path d="M0 0 v8"/><path d="M0 8 Q10 16 6 34 Q2 46 0 48 Q-2 46 -6 34 Q-10 16 0 8 Z" ${B}/><path d="M-4 20 q4 2 8 0 M-5 30 q5 2 10 0"/>`, esc(s));
const borboleta = (x, y, s = 1) =>
  g(x, y, `<path d="M0 0 Q-24 -30 -30 -12 Q-30 2 0 2 Z M0 0 Q24 -30 30 -12 Q30 2 0 2 Z M0 2 Q-20 22 -12 24 Q-4 24 0 4 Z M0 2 Q20 22 12 24 Q4 24 0 4 Z" ${B}/><path d="M0 -6 v26" stroke-width="3.5"/><path d="M0 -6 q-4 -10 -8 -12 M0 -6 q4 -10 8 -12"/><circle cx="-16" cy="-12" r="3"/><circle cx="16" cy="-12" r="3"/>`, esc(s));
const bota = (x, y, s = 1, extra = "") => g(x, y, `<path d="M-10 -50 h20 v38 l18 4 q6 2 6 8 v0 H-10 Z" ${B}/><path d="M-10 -44 h20 M-10 -8 h44"/>${extra}`, esc(s));
const balde = (x, y, s = 1) => g(x, y, `<path d="M-14 0 l-4 -24 h36 l-4 24 Z" ${B}/><path d="M-16 -24 q16 -16 32 0"/>`, esc(s));
const baldeVirado = (x, y, s = 1) => g(x, y, `<path d="M-18 0 l4 -24 h28 l4 24 Z" ${B}/><path d="M-12 -12 h24"/>`, esc(s));
const tijolos = (x, y) => [0, 1, 2].map((i) => `<path d="M${x + (i % 2) * 8} ${y - i * 10} h30 v-10 h-30 Z" ${B}/>`).join("") + `<path d="M${x + 34} ${y} h30 v-10 h-30 Z" ${B}/>`;
const vassoura = (x, y, ang = -20) => g(x, y, `<path d="M0 0 V-80"/><path d="M-10 0 L-14 22 H14 L10 0 Z" ${B}/><path d="M-8 6 l-2 14 M0 6 v14 M8 6 l2 14"/>`, `rotate(${ang})`);
const ladrilhos = (y) => `<path d="M0 ${y} H400"/>`;
const colmeia = (x, y, s = 1) => g(x, y, `<path d="M0 -60 v8"/><path d="M0 -52 Q-26 -48 -24 -26 Q-24 -4 0 0 Q24 -4 24 -26 Q26 -48 0 -52 Z" ${B}/><path d="M-22 -40 h44 M-24 -26 h48 M-20 -12 h40"/><ellipse cx="0" cy="-6" rx="5" ry="3" ${C}/>`, esc(s));
const florLaranja = (x, y, r = 10) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="${-r}" rx="${r * 0.55}" ry="${r * 0.8}" transform="rotate(${a})" ${B}/>`).join("")}<circle r="${r * 0.35}" ${B}/><path d="M-2 -2 l-3 -3 M2 -2 l3 -3 M0 2 v4"/></g>`;
const vaso = (x, y, s = 1, planta = "") => g(x, y, `${planta}<path d="M-20 -40 h40 l-6 34 h-28 Z" ${B}/><path d="M-22 -40 h44 v-6 h-44 Z" ${B}/>`, esc(s));
const samambaia = `<path d="M0 -46 q-30 -20 -40 -10 M0 -46 q-20 -40 -34 -40 M0 -46 q0 -40 6 -54 M0 -46 q20 -40 34 -38 M0 -46 q30 -20 40 -8"/><path d="M-30 -52 l-4 6 M-24 -70 l-6 2 M2 -80 l-6 -2 M24 -72 l2 6 M30 -52 l4 6"/>`;
const pratinho = (x, y, w = 56) => `<path d="M${x - w / 2} ${y - 8} h${w} l-6 8 h${-w + 12} Z" ${B}/>`;
const garrafa = (x, y, ang = 0) => g(x, y, `<path d="M-9 0 v-34 q0 -8 6 -12 v-10 h6 v10 q6 4 6 12 v34 Z" ${B}/><path d="M-9 -24 h18"/>`, `rotate(${ang})`);
const pneu = (x, y, s = 1) => g(x, y, `<ellipse cx="0" cy="-22" rx="34" ry="22" ${B}/><ellipse cx="0" cy="-22" rx="16" ry="9" ${B}/><path d="M-30 -32 l6 4 M-34 -20 l7 0 M30 -32 l-6 4 M34 -20 l-7 0 M-16 -42 l3 6 M16 -42 l-3 6"/>`, esc(s));
const lupa = (x, y, s = 1) => g(x, y, `<circle cx="0" cy="0" r="10" ${B}/><path d="M7 7 l12 12" stroke-width="4"/>`, esc(s));
const couve = (x, y, s = 1) => g(x, y, `<path d="M0 0 v-20"/><path d="M0 -20 Q-46 -24 -40 -60 Q-20 -76 0 -20 Z M0 -20 Q46 -24 40 -64 Q18 -78 0 -20 Z M0 -22 Q-14 -70 0 -86 Q14 -70 0 -22 Z" ${B}/><path d="M0 -24 L-30 -56 M0 -24 L30 -58 M0 -26 V-80"/><circle cx="-24" cy="-44" r="2.5"/><circle cx="-14" cy="-56" r="2"/><circle cx="26" cy="-46" r="2.5"/>`, esc(s));
// Ventilador de mesa, de frente.
const ventilador = (x, y, s = 1, pas = true) =>
  g(x, y, `<path d="M-30 0 h60 l-6 -10 h-48 Z" ${B}/><path d="M-4 -10 V-70 M4 -10 V-70"/><circle cx="0" cy="-104" r="40" ${B}/>${pas ? `<path d="M0 -104 Q-30 -120 -24 -134 Q-8 -132 0 -104 Z M0 -104 Q30 -100 30 -80 Q16 -78 0 -104 Z M0 -104 Q-12 -76 -30 -84 Q-28 -98 0 -104 Z" ${B}/>` : ""}<circle cx="0" cy="-104" r="34"/><path d="M-34 -104 h68 M0 -138 v68 M-24 -128 l48 48 M24 -128 l-48 48" stroke-width="1"/><circle cx="0" cy="-104" r="6" ${B}/>`, esc(s));
const tomada = (x, y) => `<rect x="${x - 12}" y="${y - 16}" width="24" height="32" rx="4" ${B}/><circle cx="${x}" cy="${y}" r="7"/><circle cx="${x - 3}" cy="${y}" r="1.3" ${C}/><circle cx="${x + 3}" cy="${y}" r="1.3" ${C}/>`;
const plugue = (x, y) => `<path d="M${x} ${y} h14 v-12 h-14 Z" ${B}/><path d="M${x + 14} ${y - 9} h6 M${x + 14} ${y - 3} h6"/>`;
const bobina = (x, y, r = 30) =>
  `<circle cx="${x}" cy="${y}" r="${r + 10}" ${B}/><circle cx="${x}" cy="${y}" r="${r * 0.45}" ${B}/>` +
  Array.from({ length: 18 }, (_, i) => { const a = (i * 20 * Math.PI) / 180; const r1 = r * 0.5, r2 = r + 6; return `<path d="M${(x + r1 * Math.cos(a)).toFixed(1)} ${(y + r1 * Math.sin(a)).toFixed(1)} L${(x + r2 * Math.cos(a)).toFixed(1)} ${(y + r2 * Math.sin(a)).toFixed(1)}" stroke-width="1.5"/>`; }).join("") +
  `<circle cx="${x}" cy="${y}" r="4" ${C}/>`;
const fogao = (x, y) => `<path d="M${x - 50} ${y} V${y - 70} H${x + 50} V${y} Z" ${B}/><path d="M${x - 50} ${y - 60} H${x + 50}"/><circle cx="${x - 30}" cy="${y - 66}" r="2" ${C}/><circle cx="${x - 18}" cy="${y - 66}" r="2" ${C}/><path d="M${x - 36} ${y - 46} h72 v32 h-72 Z"/>`;
const panela = (x, y) => `<path d="M${x - 30} ${y} v-30 h60 v30 Z" ${B}/><path d="M${x - 30} ${y - 24} h-10 M${x + 30} ${y - 24} h10"/>`;
const chama = (x, y) => `<path d="M${x - 16} ${y} q-2 -10 4 -12 q0 6 4 6 q-2 -10 8 -14 q2 10 6 10 q2 -4 6 -2 q2 6 -2 12 Z"/>`;
const gotas = (pts, r = 3) => pts.map(([x, y]) => `<path d="M${x} ${y - r * 2} Q${x + r} ${y - r * 0.2} ${x} ${y + r * 0.6} Q${x - r} ${y - r * 0.2} ${x} ${y - r * 2} Z" ${B}/>`).join("");
const chuva = (x1, x2, y1, y2, passo = 16) => { let d = ""; for (let x = x1, i = 0; x <= x2; x += passo, i++) d += `M${x} ${y1 + (i % 3) * 8} l-4 12 `; for (let x = x1 + 8, i = 0; x <= x2; x += passo, i++) d += `M${x} ${y1 + 28 + (i % 2) * 10} l-4 12 `; return `<path d="${d}"/>`; };
const arcoIris = (cx, cy, r, n = 7, passo = 6) => `<path d="${Array.from({ length: n }, (_, i) => `M${cx - r + i * passo} ${cy} A${r - i * passo} ${r - i * passo} 0 0 1 ${cx + r - i * passo} ${cy}`).join(" ")}"/>`;
const copoFeijao = (x, y, raiz = 0) =>
  `<path d="M${x - 24} ${y - 70} L${x - 20} ${y} H${x + 20} L${x + 24} ${y - 70}"  ${B}/><path d="M${x - 22} ${y - 34} q8 -6 16 0 q8 -6 16 0 q8 -6 12 0"/><path d="M${x - 21} ${y - 10} q10 4 20 0 q10 4 20 0"/>` +
  `<ellipse cx="${x - 10}" cy="${y - 40}" rx="7" ry="4.5" ${B}/><ellipse cx="${x + 10}" cy="${y - 41}" rx="7" ry="4.5" ${B}/>` +
  (raiz ? `<path d="M${x + 12} ${y - 37} q4 10 0 ${raiz}"/>` : "");
const janela = (x, y, w = 90, h = 90) => `<path d="M${x} ${y} h${w} v${h} h${-w} Z" ${B}/><path d="M${x + w / 2} ${y} v${h} M${x} ${y + h / 2} h${w}"/><path d="M${x - 6} ${y + h} h${w + 12}"/>`;
const peFeijao = (x, y, s = 1) =>
  g(x, y, `<path d="M0 0 Q-4 -40 8 -70 Q16 -90 30 -100"/><path d="M4 -50 Q-30 -60 -24 -40 Q-8 -36 4 -50 Z M8 -72 Q-8 -98 -22 -88 Q-14 -70 8 -72 Z M14 -82 Q40 -84 40 -64 Q24 -60 14 -82 Z M30 -100 Q50 -112 54 -94 Q40 -88 30 -100 Z" ${B}/><path d="M4 -50 L-16 -44 M8 -72 L-14 -86 M14 -82 L34 -68 M30 -100 L48 -98"/>`, esc(s));
const lancheira = (x, y, extra = "") => `<path d="M${x - 22} ${y} v-26 h44 v26 Z" ${B}/><path d="M${x - 10} ${y - 26} q10 -12 20 0"/>${extra}`;
const foguete = (x, y) => `<path d="M${x} ${y - 10} q4 4 4 12 h-8 q0 -8 4 -12 Z M${x - 4} ${y + 2} l-3 4 M${x + 4} ${y + 2} l3 4"/>`;
const pao = (x, y, s = 1) => g(x, y, `<path d="M-14 0 Q-16 -12 0 -12 Q16 -12 14 0 Z" ${B}/><path d="M-6 -10 l3 4 M2 -11 l3 4"/>`, esc(s));
const mesaEscolar = (x, y, w = 120) => `<path d="M${x - w / 2} ${y} h${w} v8 h${-w} Z" ${B}/><path d="M${x - w / 2 + 8} ${y + 8} V236 M${x + w / 2 - 8} ${y + 8} V236"/>`;
const papelDesenho = (x, y) => `<path d="M${x - 18} ${y} l4 -14 h32 l-4 14 Z" ${B}/><path d="M${x - 6} ${y - 4} q4 -8 10 -6 q4 -4 6 0 M${x - 2} ${y - 4} v-2 M${x + 8} ${y - 4} v-2"/>`;
const bancoPraca = (x, y, w = 120) => `<path d="M${x - w / 2} ${y - 76} h${w} v-8 h${-w} Z" ${B}/><path d="M${x - w / 2 + 10} ${y - 40} V${y} M${x + w / 2 - 10} ${y - 40} V${y} M${x - w / 2 + 10} ${y - 46} V${y - 76} M${x + w / 2 - 10} ${y - 46} V${y - 76}"/>`;
const assento = (x, y, w = 120) => `<path d="M${x - w / 2 - 4} ${y - 46} h${w + 8} v7 h${-w - 8} Z" ${B}/>`;
const chafariz = (x, y) => `<path d="M${x - 44} ${y} v-16 h88 v16 Z" ${B}/><path d="M${x - 4} ${y - 16} v-30 h8 v30"/><path d="M${x - 20} ${y - 46} h40 v-6 h-40 Z" ${B}/><path d="M${x} ${y - 52} q-16 -20 -30 2 M${x} ${y - 52} q16 -20 30 2 M${x} ${y - 52} v-14"/>`;
// Pessoa sentada num banco (de frente): mesma pessoa, sem as pernas de pé.
const sentado = (pessoaSvg) => pessoaSvg;
const varinha = (x, y, ang = -30) => g(x, y, `<path d="M0 0 V-30"/>${p.estrela(0, -36, 8)}`, `rotate(${ang})`);
const balao = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="17" ${B}/><path d="M${x - 3} ${y + 17} h6 l-3 4 Z M${x} ${y + 21} q-6 14 2 28 q6 12 -2 22"/>`;
// Cadeira de rodas de lado, virada para a direita, com o Miguel sentado (cacheado e de óculos).
const miguel = (braco = "rodas") => {
  const corpo = `<path d="M-6 -36 L-4 -70 L14 -70 L16 -36 Z" ${B}/>`;
  const pernas = `<path d="M0 -38 H30 V-6 M14 -38 H34 V-8"/><path d="M28 -6 h10 M32 -8 h10"/>`;
  const cabeca = `<circle cx="6" cy="-84" r="12" ${B}/><path d="M-6 -86 q-4 -6 2 -10 q-2 -8 6 -9 q2 -7 10 -5 q6 -6 12 0 q4 4 0 10"/><circle cx="11" cy="-85" r="3.6"/><circle cx="12" cy="-85" r="1.4" ${C}/><path d="M8 -78 q4 3 7 0"/>`;
  const bracos = braco === "cima" ? `<path d="M12 -66 Q24 -76 26 -96"/><circle cx="26" cy="-99" r="3.5" ${B}/>` : `<path d="M10 -66 Q16 -50 6 -34"/><circle cx="6" cy="-32" r="3.5" ${B}/>`;
  const cadeira = `<path d="M-14 -80 V-36 H34 M-14 -80 h-8 M30 -36 V-10"/><circle cx="0" cy="-26" r="26" ${B}/><circle cx="0" cy="-26" r="20"/><circle cx="0" cy="-26" r="3" ${C}/><circle cx="34" cy="-6" r="6" ${B}/>`;
  return `${cadeira}${pernas}${corpo}${bracos}${cabeca}`;
};
const degraus = (x, y) => `<path d="M${x} ${y} v-12 h24 v-12 h24 v-12 h40 V${y} Z" ${B}/>`;
const rampa = (x, y) => `<path d="M${x} ${y} L${x + 140} ${y - 36} V${y} Z" ${B}/><path d="M${x + 10} ${y - 18} L${x + 140} ${y - 52} M${x + 30} ${y - 8} v-15 M${x + 80} ${y - 21} v-15 M${x + 130} ${y - 34} v-15"/>`;
const predio = (x, y, w, h, extra = "") => `<path d="M${x} ${y} V${y - h} H${x + w} V${y} Z" ${B}/>${extra}`;

// ================= BICHOS DE VERDADE =================
// ---------- O escorpião na bota ----------
const E = pasta("escorpiao-na-bota");
svg(E + "capa.svg", "Lia segurando a bota, com o escorpião no chão", `
${sol(350, 50)}
<path d="M0 220 H400"/><path d="M20 220 V120 H160 V220" ${B}/><path d="M10 120 L90 80 L170 120"/><path d="M70 220 v-50 h30 v50"/>
${g(250, 284, lia("frente"), "scale(1.6)")}
${bota(318, 230, 0.9, "")}
${escorpiao(95, 262, 1.4)}
`, 300);
svg(E + "1.svg", "Lia sacudindo a bota e o escorpião caindo no chão, com o vô Bento ao lado", `
${chao(238, 0)}
<path d="M0 120 H400"/><path d="M40 120 V238 M360 120 V238" stroke-width="5"/>
${g(110, 240, vo("frente"))}
${g(240, 240, lia("cima"))}
${g(240, 88, `<path d="M-10 -50 h20 v38 l18 4 q6 2 6 8 H-10 Z" ${B}/><path d="M-10 -44 h20"/>`, "rotate(180)")}
<path d="M206 94 l-8 -6 M206 104 l-10 0 M274 94 l8 -6 M274 104 l10 0"/>
<path d="M300 150 v30" stroke-dasharray="3 5"/>
${escorpiao(305, 214, 0.9)}
`);
svg(E + "2.svg", "O vô Bento e Lia varrendo o quintal e guardando os tijolos, com a bota pendurada de cabeça para baixo", `
${sol(60, 44)}
${chao(238, 0)}
<path d="M300 238 V80 M380 238 V80 M300 100 H390"/>
${g(330, 142, `<path d="M-10 -50 h20 v38 l18 4 q6 2 6 8 H-10 Z" ${B}/>`, "rotate(180) scale(0.8)")}<path d="M330 100 v-6"/>
${g(130, 240, vo("frente"))}
${vassoura(168, 218, 20)}
${g(230, 240, lia("frente"))}
${tijolos(256, 238).replace(/<path d="M290/g, '<path d="M2900')}
`);

// ---------- A abelha e o ferrão ----------
const A = pasta("abelha-e-o-ferrao");
const laranjeira = (x, y, s = 1) => g(x, y, `<path d="M-6 0 V-60 M6 0 V-60 M0 -50 l-20 -20 M0 -56 l16 -18"/><path d="M0 -60 C-70 -56 -80 -140 -20 -146 C0 -170 50 -160 56 -130 C100 -116 80 -56 0 -60 Z" ${B}/>${florLaranja(-30, -110, 7)}${florLaranja(10, -130, 7)}${florLaranja(36, -96, 7)}${florLaranja(-10, -84, 7)}`, esc(s));
svg(A + "capa.svg", "Uma abelha voando entre as flores da laranjeira, com a colmeia pendurada", `
${laranjeira(110, 286, 1.2)}
${florLaranja(270, 170, 30)}
${abelha(300, 90, 2.4)}
<path d="M200 120 q20 -30 50 -20" stroke-dasharray="3 6"/>
${chao(286, 0)}
`, 300);
svg(A + "1.svg", "Lia parada, com uma abelha no braço, e o vô Bento ao lado, fazendo sinal de calma", `
${laranjeira(330, 240)}
${chao(240, 0)}
${g(120, 242, vo("frente"))}
${g(210, 242, lia("abertos"))}
${abelha(240, 166, 0.8)}
<path d="M246 150 q6 -6 12 -2" stroke-dasharray="2 3"/>
`);
svg(A + "2.svg", "Uma abelha numa flor de laranjeira, com o pólen nas patas, e outras voando até a colmeia", `
${florLaranja(130, 150, 50)}
${abelha(130, 120, 2.6)}
<circle cx="120" cy="140" r="5" ${B}/><circle cx="128" cy="142" r="4" ${B}/>
${colmeia(320, 220, 1.3)}
<path d="M320 142 v-30 H400"/>
${abelha(230, 90, 1)}${abelha(270, 130, 0.9)}
<path d="M190 110 q20 -30 40 -24 M240 92 q20 0 30 30" stroke-dasharray="3 6"/>
`);

// ---------- O mosquito da água parada ----------
const M = pasta("mosquito-da-agua-parada");
svg(M + "capa.svg", "O mosquito da dengue voando sobre um pratinho com água parada", `
<g stroke-width="1">${mosquito(200, 110, 4)}</g>
${pratinho(200, 250, 220)}
<path d="M110 240 q15 -4 30 0 q15 4 30 0 q15 -4 30 0 q15 4 30 0 q15 -4 30 0 q10 3 20 0"/>
${larva(150, 238, 1.3)}${larva(200, 238, 1.3)}${larva(250, 238, 1.3)}
`, 300);
svg(M + "1.svg", "Lia e o vô Bento olhando o pratinho do vaso com larvas se mexendo na água", `
${chao(240, 0)}
${g(100, 242, vo("frente"))}
${g(170, 242, lia("frente"))}
${vaso(290, 230, 1, samambaia)}
${pratinho(290, 238, 76)}
${g(240, 120, `<circle cx="0" cy="0" r="34" ${B}/><path d="M-26 6 q8 -4 16 0 q8 4 16 0 q8 -4 16 0 q4 2 4 0"/>${larva(-10, 24, 1.2)}${larva(6, 22, 1.2)}${larva(18, 24, 1.1)}`)}
<path d="M262 146 l20 72" stroke-dasharray="3 5"/>
`);
svg(M + "2.svg", "Lia virando uma garrafa de boca para baixo e o vô esvaziando um pneu velho", `
${sol(360, 40)}
${chao(240, 0)}
${g(100, 242, lia("frente"))}
${garrafa(136, 196, 180)}
<path d="M136 200 q2 8 0 14 M140 202 q4 8 4 12" stroke-dasharray="2 4"/>
${pneu(260, 240, 0.9)}
${g(320, 242, vo("frenteEsq"))}
${p.casinha(40, 240, 0.6)}
`);

// ---------- A lagarta que vira borboleta ----------
const L = pasta("lagarta-que-vira-borboleta");
svg(L + "capa.svg", "Uma lagarta numa folha e uma borboleta voando ao lado", `
<path d="M40 280 Q60 200 140 170 Q240 140 260 220 Q200 280 40 280 Z" ${B}/><path d="M50 274 Q140 210 250 214 M120 236 l-14 -20 M170 222 l-6 -22 M120 236 l20 16 M200 218 l14 14"/>
${lagarta(150, 206, 1.4)}
${borboleta(300, 100, 2.4)}
<path d="M220 160 q20 -30 40 -20" stroke-dasharray="3 6"/>
`, 300);
svg(L + "1.svg", "Lia, com a lupa, olhando a lagarta comendo a folha de couve, e o vô ao lado", `
${chao(240, 0)}
${g(80, 242, vo("baixo"))}
${couve(250, 242, 1.6)}
${lagarta(214, 150, 0.6)}
${g(160, 242, lia("frente"))}
${lupa(198, 192, 0.9)}
`);
svg(L + "2.svg", "A crisálida aberta no galho e a borboleta já voando para as flores", `
<path d="M20 40 H180"/><path d="M40 30 v20 M100 30 v20 M160 30 v20"/>
${crisalida(100, 40, 1.6)}
<path d="M94 110 l-4 10 M106 110 l4 10"/>
${borboleta(220, 110, 1.8)}
<path d="M140 100 q30 -20 50 0" stroke-dasharray="3 6"/>
${chao(240, 0)}
${flor(300, 240, 1.4)}${flor(350, 240)}${flor(260, 240, 0.9)}
`);

// ================= COMO FUNCIONA =================
// ---------- O ventilador ----------
const V = pasta("como-funciona-o-ventilador");
svg(V + "capa.svg", "Um ventilador soprando vento, e Caio de olhos fechados na frente dele", `
${ventilador(120, 280, 1.6)}
<path d="M220 110 q30 -10 60 0 q30 10 60 0 M230 150 q30 -10 60 0 q30 10 60 0 M220 190 q30 -10 60 0"/>
${g(320, 286, caio("cima").replace(/<circle cx="-4.6\d*" cy="-90" r="1.6"[^>]*\/><circle cx="4.6\d*" cy="-90" r="1.6"[^>]*\/>/, '<path d="M-7 -90 h4 M3 -90 h4"/>'), "scale(1.6)")}
<path d="M0 286 H400"/>
`, 300);
svg(V + "1.svg", "A tia Rosa mostrando para Caio o motor aberto, com a bobina de fio enrolado", `
${mesaEscolar(200, 168, 220)}
${bobina(200, 120, 30)}
<path d="M150 160 h-30 M120 160 q-10 0 -10 -10"/>${plugue(96, 156)}
${g(70, 240, rosa("frente"))}
${g(330, 240, caio("frenteEsq"))}
<path d="M0 240 H400"/>
`);
svg(V + "2.svg", "Desenho do caminho: a tomada, o fio, o motor girando o eixo e as pás empurrando o ar", `
${tomada(40, 130)}
${plugue(52, 128).replace(/M52/g, "M52")}
<path d="M66 124 h20 q10 0 10 10 v0 h40"/>
<path d="M136 100 h70 v60 h-70 Z" ${B}/>${bobina(171, 130, 14)}
<path d="M206 130 h40" stroke-width="5"/>
<path d="M150 82 a30 30 0 0 1 40 0 l-4 -8 M190 82 l-8 2"/>
<path d="M246 130 Q236 90 252 82 Q262 104 246 130 Z M246 130 Q256 170 240 178 Q232 156 246 130 Z" ${B}/>
<circle cx="246" cy="130" r="6" ${B}/>
<path d="M280 100 h70 l-8 -6 M350 100 l-8 6 M280 130 h90 l-8 -6 M370 130 l-8 6 M280 160 h70 l-8 -6 M350 160 l-8 6"/>
`);

// ---------- De onde vem a chuva ----------
const CH = pasta("de-onde-vem-a-chuva");
svg(CH + "capa.svg", "Uma nuvem chovendo sobre o rio, com o sol do outro lado", `
${sol(320, 70, 22)}
${nuvem(90, 110, 2.4)}
${chuva(70, 210, 120, 190, 18)}
<path d="M0 250 q50 -10 100 0 q50 10 100 0 q50 -10 100 0 q50 10 100 0"/>
<path d="M260 230 q0 -20 6 -40 M300 230 q0 -20 -6 -40 M340 230 q0 -20 6 -40" stroke-dasharray="3 6"/>
`, 300);
svg(CH + "1.svg", "A tia Rosa segurando a tampa gelada em cima da panela, e as gotinhas caindo, com Caio olhando de longe", `
${fogao(170, 240)}
<path d="M140 170 v-20 h60 v20 Z M140 156 h-10 M200 156 h10" ${B}/>
<path d="M150 146 q-4 -6 0 -10 M170 146 q-4 -6 0 -10 M190 146 q-4 -6 0 -10" stroke-dasharray="2 3"/>
<path d="M130 124 h80 v-6 q-40 -16 -80 0 Z" ${B}/>
${gotas([[150, 136], [176, 140], [196, 136]], 3)}
${g(254, 242, rosa("abertos"))}
${g(360, 242, caio("baixo"))}
<path d="M0 242 H400"/>
`);
svg(CH + "2.svg", "O ciclo da água: o sol esquentando o mar, o vapor subindo, a nuvem e a chuva caindo no rio", `
${sol(50, 46, 18)}
${nuvem(250, 70, 2)}
<path d="M120 200 q-6 -30 0 -60 M150 200 q6 -30 0 -60 M180 200 q-6 -30 0 -60" stroke-dasharray="3 6"/>
<path d="M150 130 l-6 8 M150 130 l6 8"/>
${chuva(250, 350, 90, 150, 16)}
<path d="M0 220 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0"/>
<path d="M200 220 L260 180 L310 210 L360 170 L400 190"/>
<path d="M330 190 q-20 20 -60 26 q-30 4 -50 4" stroke-dasharray="4 4"/>
`);

// ---------- Por que aparece o arco-íris ----------
const AI = pasta("por-que-aparece-o-arco-iris");
svg(AI + "capa.svg", "Um arco-íris no céu depois da chuva, entre uma nuvem e o sol", `
${arcoIris(200, 250, 170, 7, 9)}
${nuvem(70, 120, 1.6)}
${sol(340, 60, 18)}
${chao(250, 0)}
${p.casinha(330, 252, 0.6)}
`, 300);
svg(AI + "1.svg", "Caio e a tia Rosa de costas para o sol, olhando o arco-íris no céu", `
${sol(40, 40, 14)}
<path d="M66 54 l24 16 M90 70 l-6 -8 M90 70 l-10 0" stroke-dasharray="2 4"/>
${arcoIris(270, 180, 120, 7, 7)}
${nuvem(300, 70, 1.2)}
${chao(240, 0)}
${g(130, 242, rosa("acenando"))}
${g(190, 242, caio("cima"))}
`);
svg(AI + "2.svg", "A tia Rosa com a mangueira fazendo chuvisco e um pequeno arco-íris nas gotas, com Caio pulando", `
${sol(40, 40, 14)}
${chao(240, 0)}
${g(110, 242, rosa("frente"))}
<path d="M150 160 q30 -40 90 -20" stroke-width="5"/>
<path d="M126 156 q-10 30 -20 80 q40 0 60 0" />
${(() => { let d = ""; for (let i = 0; i < 30; i++) { const x = 240 + (i * 37) % 90; const y = 140 + (i * 23) % 80; d += `M${x} ${y} l2 4 `; } return `<path d="${d}"/>`; })()}
${arcoIris(290, 220, 50, 5, 5)}
${g(370, 222, caio("cima"))}
<path d="M356 234 l-6 6 M384 234 l6 6"/>
`);

// ---------- Como a semente vira planta ----------
const S = pasta("como-a-semente-vira-planta");
svg(S + "capa.svg", "Um feijão germinando: a raiz para baixo e o broto com duas folhinhas para cima", `
<path d="M0 170 H400"/>
<path d="M40 170 q20 6 40 0 M300 170 q20 6 40 0 M140 186 l6 4 M260 196 l-6 4"/>
<path d="M200 170 Q204 210 196 240 M200 200 q-14 10 -20 24 M198 222 q12 8 16 22"/>
<ellipse cx="186" cy="166" rx="16" ry="10" ${B}/><ellipse cx="214" cy="164" rx="16" ry="10" ${B}/>
<path d="M200 162 Q196 110 200 80"/>
<path d="M200 90 Q160 50 140 80 Q170 100 200 90 Z M200 90 Q240 50 260 80 Q230 100 200 90 Z" ${B}/><path d="M200 90 L152 78 M200 90 L248 78"/>
${sol(340, 50, 16)}
`, 300);
svg(S + "1.svg", "O copo com algodão e os feijões, um deles com a raiz branca saindo, e Caio olhando com a lupa", `
${mesaEscolar(200, 200, 260)}
${copoFeijao(220, 200, 26)}
${g(110, 240, caio("frente"))}
${lupa(150, 150, 1.4)}
<path d="M0 240 H400"/>
`);
svg(S + "2.svg", "O pé de feijão crescido num vaso na janela, com folhas viradas para o sol", `
${janela(200, 30, 170, 150)}
${sol(300, 80, 18)}
<path d="M180 180 H390"/>
${vaso(130, 180, 1.1, "")}
${peFeijao(130, 136, 1)}
<path d="M226 100 l-30 10 M226 120 l-40 4" stroke-dasharray="3 5"/>
<path d="M0 240 H400"/><path d="M100 180 H180 V240 M100 180 V240"/>
`);

// ================= CONVIVÊNCIA =================
// ---------- O lanche dividido ----------
const LD = pasta("o-lanche-dividido");
svg(LD + "capa.svg", "Pedro e Joana dividindo um pão, com a lancheira azul de foguete", `
${g(140, 300, pedro("frente"), "scale(1.4)")}
${g(260, 300, joana("frenteEsq"), "scale(1.4)")}
${mesaEscolar(200, 236, 320).replace(/V236/g, "V300")}
${pao(200, 228, 1.2)}
${lancheira(100, 236, foguete(100, 220))}
${papelDesenho(300, 236)}
`, 300);
svg(LD + "1.svg", "Pedro e Joana sentados lado a lado na sala; Pedro com a lancheira aberta, Joana desenhando", `
<path d="M20 20 h160 v70 h-160 Z" ${B}/><path d="M40 50 q20 -10 40 0 M100 70 h60"/>
${g(140, 240, pedro("frente"))}
${g(260, 240, joana("frenteEsq"))}
${mesaEscolar(200, 196, 300)}
${lancheira(170, 196, foguete(170, 180))}${pao(176, 166, 0.7)}
${papelDesenho(234, 196)}
<path d="M300 120 q4 -6 8 0 q4 -6 8 0" />
<path d="M0 240 H400"/>
`);
svg(LD + "2.svg", "Pedro e Joana dividindo o lanche, cada um com a sua lancheira", `
${g(140, 240, pedro("frente"))}
${g(260, 240, joana("frenteEsq"))}
${mesaEscolar(200, 196, 300)}
${lancheira(90, 196, foguete(90, 180))}
${lancheira(310, 196, `<path d="M300 188 h20 M300 182 h20"/>`)}
${pao(186, 188, 0.8)}${pao(214, 188, 0.8)}
<path d="M0 240 H400"/>
`);

// ---------- As palavras mágicas ----------
const PM = pasta("as-palavras-magicas");
svg(PM + "capa.svg", "Bia com a varinha de estrela e a vó Cida sorrindo", `
${g(140, 286, cida("frente"), "scale(1.5)")}
${g(260, 286, bia("acenando"), "scale(1.6)")}
${varinha(304, 152, 20)}
${p.estrela(330, 70, 6)}${p.estrela(360, 110, 4)}${p.estrela(60, 80, 5)}
<path d="M0 286 H400"/>
`, 300);
svg(PM + "1.svg", "Bia na padaria, na ponta dos pés, recebendo o pão de queijo do moço sorridente, com a vó atrás", `
${g(300, 240, pessoa({ cabelo: "curto", chapeu: "bone", roupa: "calca", braco: "frenteEsq" }))}
<path d="M226 240 V162 H400 V240 Z" ${B}/><path d="M220 162 H400 V170 H220 Z" ${B}/>
<path d="M240 200 H400 M300 200 v40 M350 200 v40"/>
${pao(340, 160, 0.6)}${pao(372, 160, 0.6)}
${g(180, 240, bia("frente"))}
${pao(244, 160, 0.5)}
${g(80, 240, cida("baixo"))}
<path d="M0 240 H400"/>
`);
svg(PM + "2.svg", "Bia emprestando a varinha de estrela ao menino no parque, com o balão voando lá no alto", `
${arvore(50, 240)}
${balao(320, 40)}
${chao(240, 0)}
${g(170, 242, bia("frente"))}
${varinha(206, 200, 30)}
${g(260, 242, pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco: "frenteEsq" }))}
${flor(360, 240)}
`);

// ---------- O senhor da praça ----------
const SP = pasta("o-senhor-da-praca");
const antonio = (braco = "baixo", extra = "") => pessoa({ cabelo: "curto", barba: true, roupa: "calca", braco, extra: `<path d="M-16 -96 L-20 -40 M16 -96 L20 -40"/>${extra}` });
svg(SP + "capa.svg", "Seu Antônio sentado no banco da praça, dando milho aos pombos", `
${arvore(330, 250, 1.3)}
${g(150, 252, bancoPraca(0, 0, 140) + antonio("frente") + assento(0, 0, 140), "scale(1.3)")}
<path d="M300 250 H0" />
<path d="M200 246 h2 M214 248 h2 M226 244 h2" stroke-width="3"/>
${g(230, 252, passaroPousado)}${g(270, 256, passaroPousado)}${g(70, 254, passaroPousado, "scale(-1 1)")}
${chao(254, 0)}
`, 300);
svg(SP + "1.svg", "Ana e a mãe atravessando a praça, e o senhor sentado no banco dando milho aos pombos", `
${chafariz(320, 236)}
${bancoPraca(150, 240, 120)}${g(150, 240, antonio("frente"))}${assento(150, 240, 120)}
${g(205, 238, passaroPousado)}
${g(40, 240, mae("frente"))}
${g(84, 240, ana("baixo"))}
${chao(240, 0)}
`);
svg(SP + "2.svg", "Ana, de mão dada com a mãe, entregando as meias e o café para o seu Antônio no banco", `
${arvore(360, 240)}
${bancoPraca(270, 240, 120)}${g(270, 240, antonio("frenteEsq"))}${assento(270, 240, 120)}
${g(110, 240, mae("frente"))}
${g(180, 240, ana("frente"))}
<path d="M206 162 h12 v18 h-12 Z" ${B}/><path d="M216 156 h-8"/>
<path d="M200 180 q-2 12 8 12 q6 0 4 -8" ${B}/>
${chao(240, 0)}
`);

// ---------- O amigo de cadeira de rodas ----------
const CR = pasta("o-amigo-de-cadeira-de-rodas");
svg(CR + "capa.svg", "Miguel na cadeira de rodas, de braço levantado, e Pedro ao lado com a bola", `
${g(150, 286, miguel("cima"), "scale(1.7)")}
${g(290, 286, pedro("acenando"), "scale(1.6)")}
<circle cx="350" cy="272" r="14" ${B}/><path d="M344 262 l6 6 l8 -4 M342 278 l8 -2 l6 8"/>
<path d="M0 286 H400"/>
`, 300);
svg(CR + "1.svg", "Miguel na cadeira de rodas correndo pelo pátio e Pedro correndo atrás, rindo", `
<path d="M0 240 H400"/>
${g(240, 242, miguel("rodas"), "scale(1.3)")}
<path d="M170 180 h-40 M176 200 h-60 M170 220 h-40"/>
${g(80, 242, pedro("abertos"))}
<path d="M340 240 V120 h50 V240" /><path d="M340 120 l50 0" stroke-width="5"/>
`);
svg(CR + "2.svg", "A rampa nova na porta da biblioteca, com Miguel subindo sozinho e a turma comemorando", `
${predio(230, 240, 160, 170, `<path d="M250 204 V130 H300 V204 M320 100 h46 v34 h-46 Z"/><path d="M220 70 H400"/><path d="M230 204 H390"/>`)}
<path d="M90 240 L230 204 V240 Z" ${B}/>
${g(150, 226, miguel("cima"), "rotate(-14)")}
<path d="M100 222 L230 188 M120 235 v-18 M170 222 v-18 M220 209 v-18"/>
${g(40, 242, pedro("cima"))}
${g(90, 242, joana("cima"), "scale(0.9)")}
<path d="M0 240 H90"/>
`);
console.log("ok");
