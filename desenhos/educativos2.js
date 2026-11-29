// Gerador dos SVGs do segundo lote de contos educativos (bichos, ciência, convivência).
// Uso: node desenhos/educativos2.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, arvore, pessoa, chao, flor, lua, estrela, estrelas, casinha, peixe, boi } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const esc = (s) => (s !== 1 ? `scale(${s})` : "");
const SOMBRA = 'fill="currentColor" fill-opacity="0.3" stroke="none"';

// ---------- Personagens fixos (os mesmos de educativos1.js) ----------
const bigode = `<path d="M-8 -105 q4 -3 8 0 q4 -3 8 0"/>`;
const lia = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco, extra });
const vo = (braco = "baixo", extra = "") => pessoa({ cabelo: "careca", oculos: true, sorriso: false, roupa: "calca", braco, extra: bigode + extra });
const caio = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco, extra });
const rosa = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", oculos: true, roupa: "calca", braco, extra });
const pedro = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco, extra });
const joana = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", braco, extra });
const clara = (braco = "baixo", extra = "") => pessoa({ cabelo: "coque", roupa: "vestido", braco, extra });
const andres = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "calca", braco, extra: `<path d="M-14 -64 h-6 v26 h6" ${B}/>${extra}` });
// Kiara: cabelo crespo, grande e redondo (ou preso num coque pequeno).
const kiara = (braco = "baixo", solto = true) =>
  (solto ? `<path d="M-24 -92 q-6 -14 6 -22 q2 -14 18 -14 q16 0 18 14 q12 8 6 22 q6 14 -8 20 q-16 6 -32 0 q-14 -6 -8 -20 Z" ${B}/>` : "") +
  pessoa({ crianca: true, cabelo: solto ? "nenhum" : "coque", roupa: "vestido", braco });
const miguel = (braco = "rodas") => {
  const corpo = `<path d="M-6 -36 L-4 -70 L14 -70 L16 -36 Z" ${B}/>`;
  const pernas = `<path d="M0 -38 H30 V-6 M14 -38 H34 V-8"/><path d="M28 -6 h10 M32 -8 h10"/>`;
  const cabeca = `<circle cx="6" cy="-84" r="12" ${B}/><path d="M-6 -86 q-4 -6 2 -10 q-2 -8 6 -9 q2 -7 10 -5 q6 -6 12 0 q4 4 0 10"/><circle cx="11" cy="-85" r="3.6"/><circle cx="12" cy="-85" r="1.4" ${C}/><path d="M8 -78 q4 3 7 0"/>`;
  const bracos = braco === "cima" ? `<path d="M12 -66 Q24 -76 26 -96"/><circle cx="26" cy="-99" r="3.5" ${B}/>` : `<path d="M10 -66 Q16 -50 6 -34"/><circle cx="6" cy="-32" r="3.5" ${B}/>`;
  const cadeira = `<path d="M-14 -80 V-36 H34 M-14 -80 h-8 M30 -36 V-10"/><circle cx="0" cy="-26" r="26" ${B}/><circle cx="0" cy="-26" r="20"/><circle cx="0" cy="-26" r="3" ${C}/><circle cx="34" cy="-6" r="6" ${B}/>`;
  return `${cadeira}${pernas}${corpo}${bracos}${cabeca}`;
};

// ---------- Bichos e objetos ----------
const aranha = (x, y, s = 1, armadeira = false) => {
  const pernas = armadeira
    ? `<path d="M-6 -4 l-14 -16 l-6 6 M6 -4 l14 -16 l6 6 M-8 0 l-18 -6 l-8 10 M8 0 l18 -6 l8 10 M-8 4 l-18 6 l-6 14 M8 4 l18 6 l6 14 M-6 8 l-12 12 l-2 12 M6 8 l12 12 l2 12"/>`
    : `<path d="M-6 -4 l-12 -10 l-6 4 M6 -4 l12 -10 l6 4 M-8 0 l-16 -4 l-6 8 M8 0 l16 -4 l6 8 M-8 4 l-16 6 l-4 10 M8 4 l16 6 l4 10 M-6 8 l-10 10 l0 10 M6 8 l10 10 l0 10"/>`;
  return g(x, y, `${pernas}<ellipse cx="0" cy="14" rx="9" ry="11" ${B}/><circle cx="0" cy="0" r="7" ${B}/><circle cx="-2" cy="-3" r="1" ${C}/><circle cx="2" cy="-3" r="1" ${C}/>`, esc(s));
};
const teia = (cx, cy, r) => {
  const n = 12;
  const pts = (k) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return [(cx + k * Math.cos(a)).toFixed(1), (cy + k * Math.sin(a)).toFixed(1)]; });
  const raios = pts(r).map(([x, y]) => `M${cx} ${cy} L${x} ${y}`).join(" ");
  const voltas = [0.25, 0.45, 0.65, 0.85].map((f) => { const q = pts(r * f); return `M${q[0].join(" ")} ` + q.slice(1).map((v) => `L${v.join(" ")}`).join(" ") + " Z"; }).join(" ");
  return `<path d="${raios} ${voltas}" stroke-width="1.3"/>`;
};
const orvalho = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" ${B}/>`).join("");
const roseira = (x, y) => `<path d="M${x} ${y} V${y - 150} M${x} ${y - 60} l-26 -20 M${x} ${y - 110} l22 -18"/>` + [[x - 28, y - 84], [x + 24, y - 132], [x, y - 156]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="9" ${B}/><path d="M${a - 4} ${b} q4 -6 8 0 q-4 6 -8 0"/>`).join("");
const cobraEnrolada = (x, y, s = 1) =>
  g(x, y, `<ellipse cx="0" cy="-6" rx="34" ry="10" ${B}/><ellipse cx="0" cy="-14" rx="26" ry="8" ${B}/><ellipse cx="2" cy="-21" rx="17" ry="6" ${B}/><path d="M14 -24 q10 -16 20 -14" stroke-width="7"/><ellipse cx="38" cy="-38" rx="9" ry="6" ${B}/><circle cx="41" cy="-40" r="1.2" ${C}/><path d="M47 -37 l8 1 M55 -36 l3 -3 M55 -36 l3 3"/><path d="M-20 -8 l6 -4 M-4 -4 l6 -4 M12 -6 l6 -4 M-12 -16 l6 -4 M4 -16 l6 -4"/>`, esc(s));
const cobraAndando = (x, y, s = 1) =>
  g(x, y, `<path d="M-60 0 q15 -14 30 0 q15 14 30 0 q15 -14 30 0" stroke-width="9"/><path d="M-60 0 q15 -14 30 0 q15 14 30 0 q15 -14 30 0" stroke-width="5" stroke="#FFFFFF"/><ellipse cx="36" cy="-2" rx="9" ry="6" ${B}/><circle cx="39" cy="-4" r="1.2" ${C}/><path d="M45 -1 l8 1 M53 0 l3 -3 M53 0 l3 3"/>`, esc(s));
const pedra = (x, y, w = 80) => `<path d="M${x - w / 2} ${y} Q${x - w / 2} ${y - 22} ${x} ${y - 24} Q${x + w / 2} ${y - 22} ${x + w / 2} ${y} Z" ${B}/>`;
const cajado = (dx, dy) => `<path d="M${dx} ${dy} L${dx + 6} 0" stroke-width="4"/>`;
const lanterna = (x, y, ang = 0, feixe = true) => g(x, y, `<path d="M0 -5 h18 v10 h-18 Z" ${B}/><path d="M18 -8 h6 v16 h-6 Z" ${B}/>${feixe ? `<path d="M24 -8 L80 -28 M24 8 L80 28" stroke-dasharray="3 5"/>` : ""}`, `rotate(${ang})`);
const formiga = (x, y, s = 1, carga = "") =>
  g(x, y, `<path d="M-6 0 l-4 6 M0 0 l0 7 M5 0 l4 6 M-6 0 l-4 -5 M5 0 l5 -5"/><ellipse cx="-10" cy="-2" rx="6" ry="4" ${B}/><ellipse cx="0" cy="-2" rx="3.5" ry="3" ${B}/><circle cx="7" cy="-3" r="3.5" ${B}/><path d="M9 -6 q3 -6 7 -6 M8 -6 q1 -6 4 -8"/>${carga}`, esc(s));
const filaFormigas = (pts, s = 0.8) => pts.map(([x, y, a]) => g(x, y, formiga(0, 0, s), `rotate(${a ?? 0})`)).join("");
const pote = (x, y) => `<path d="M${x - 24} ${y} v-40 h48 v40 Z" ${B}/><path d="M${x - 28} ${y - 40} h56 v-8 h-56 Z" ${B}/><path d="M${x - 16} ${y - 20} q16 -8 32 0"/>`;
const formigueiro = (x, y, w = 90) => `<path d="M${x - w / 2} ${y} Q${x - w / 4} ${y - 34} ${x} ${y - 36} Q${x + w / 4} ${y - 34} ${x + w / 2} ${y} Z" ${B}/><circle cx="${x - 10}" cy="${y - 26}" r="3"/><circle cx="${x + 14}" cy="${y - 18}" r="2.5"/><circle cx="${x - 22}" cy="${y - 10}" r="2.5"/><path d="M${x - 30} ${y - 6} l3 -3 M${x + 26} ${y - 8} l3 -3 M${x + 4} ${y - 30} l2 -3"/>`;
const morcegoDormindo = (x, y, s = 1) => g(x, y, `<path d="M-3 0 v4 M3 0 v4"/><path d="M0 4 Q-12 10 -10 26 Q-6 36 0 38 Q6 36 10 26 Q12 10 0 4 Z" ${B}/><path d="M-6 12 q6 6 12 0 M-8 22 q8 6 16 0"/><circle cx="0" cy="42" r="6" ${B}/><path d="M-4 47 l-2 4 M4 47 l2 4"/>`, esc(s));
const morcegoVoando = (x, y, s = 1) => g(x, y, `<path d="M0 0 Q-10 -16 -24 -14 Q-36 -20 -46 -10 Q-38 -8 -36 0 Q-28 -6 -22 2 Q-14 -4 -6 6 Z M0 0 Q10 -16 24 -14 Q36 -20 46 -10 Q38 -8 36 0 Q28 -6 22 2 Q14 -4 6 6 Z" ${B}/><ellipse cx="0" cy="2" rx="6" ry="8" ${B}/><path d="M-4 -6 l-2 -6 l4 2 M4 -6 l2 -6 l-4 2"/><circle cx="-2" cy="-2" r="1" ${C}/><circle cx="2" cy="-2" r="1" ${C}/>`, esc(s));
const ondas = (x, y, ang = 0) => g(x, y, `<path d="M6 -6 q4 6 0 12 M14 -10 q6 10 0 20 M22 -14 q8 14 0 28" stroke-width="1.6"/>`, `rotate(${ang})`);
const mosquito = (x, y, s = 1) => g(x, y, `<path d="M-6 0 L6 0 M-4 0 l-4 6 M0 0 l-1 7 M4 0 l4 6"/><path d="M-1 -2 q-6 -8 -1 -10 q4 4 1 10 M1 -2 q6 -8 9 -5 q-4 5 -9 5" ${B}/>`, esc(s));
const paiol = (x1, x2, yChao, yViga) => `<path d="M${x1} ${yChao} V${yViga + 10} L${(x1 + x2) / 2} ${yViga - 40} L${x2} ${yViga + 10} V${yChao}" ${B}/><path d="M${x1} ${yViga} H${x2}" stroke-width="6"/><path d="M${x1 + 20} ${yChao} v-30 h40 v30 M${x2 - 70} ${yChao} l10 -24 l10 24"/>`;
const milho = (x, y) => `<path d="M${x} ${y} q-6 -18 0 -36 q6 18 0 36 Z" ${B}/><path d="M${x - 2} ${y - 26} h4 M${x - 3} ${y - 18} h6 M${x - 2} ${y - 10} h4"/>`;
// Laranja espetada num palito, com um pontinho (a casa) e a metade de trás na sombra.
const laranja = (x, y, r, angSombra = 0) => `<circle cx="${x}" cy="${y}" r="${r}" ${B}/>${meiaSombra(x, y, r, angSombra)}<path d="M${x} ${y - r - 30} V${y + r + 40}" stroke-width="3"/>`;
// Metade do círculo na sombra; ang 0 = sombra do lado direito.
const meiaSombra = (x, y, r, ang = 0) => g(x, y, `<path d="M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z" ${SOMBRA}/>`, `rotate(${ang})`);
const faseLua = (x, y, r, fase) => {
  // fase: nova | crescente | cheia | minguante (vista do Brasil)
  const base = `<circle cx="${x}" cy="${y}" r="${r}" ${B}/>`;
  if (fase === "cheia") return base;
  if (fase === "nova") return `${base}<circle cx="${x}" cy="${y}" r="${r}" ${SOMBRA}/>`;
  const lado = fase === "crescente" ? 180 : 0; // no Brasil, a crescente tem o lado claro à esquerda
  return base + g(x, y, `<path d="M0 ${-r} A${r} ${r} 0 0 0 0 ${r} Z" ${SOMBRA}/>`, `rotate(${lado})`);
};
const abajur = (x, y) => `<path d="M${x - 20} ${y} h40 M${x} ${y} V${y - 60}"/><circle cx="${x}" cy="${y - 72}" r="12" ${B}/><path d="M${x - 24} ${y - 72} h-8 M${x + 24} ${y - 72} h8 M${x} ${y - 96} v-8 M${x - 18} ${y - 90} l-6 -6 M${x + 18} ${y - 90} l6 -6"/>`;
const vaso = (x, y) => `<path d="M${x - 26} ${y - 40} h52 q0 30 -16 34 l4 6 h-28 l4 -6 q-16 -4 -16 -34 Z" ${B}/><path d="M${x + 20} ${y - 40} v-40 h20 v40" ${B}/><ellipse cx="${x}" cy="${y - 40}" rx="26" ry="6" ${B}/>`;
const desentupidor = (x, y) => `<path d="M${x} ${y} q-14 0 -14 -8 h28 q0 8 -14 8 Z" ${B}/><path d="M${x} ${y - 8} V${y - 70}" stroke-width="4"/>`;
const carrinho = (x, y, s = 1) => g(x, y, `<path d="M-16 -6 v-8 h8 l4 -6 h12 l4 6 h6 v8 Z" ${B}/><circle cx="-8" cy="-4" r="4" ${B}/><circle cx="10" cy="-4" r="4" ${B}/>`, esc(s));
const tanque = (x, y, w) => `<path d="M${x} ${y} v-24 h${w} v24 Z" ${B}/><path d="M${x + 4} ${y - 16} q${w / 4} -4 ${w / 2 - 4} 0 q${w / 4} 4 ${w / 2 - 4} 0"/>`;
const maca = (x, y, s = 1) => g(x, y, `<path d="M0 -14 Q-16 -24 -18 -6 Q-18 12 -6 14 Q0 12 6 14 Q18 12 18 -6 Q16 -24 0 -14 Z" ${B}/><path d="M0 -14 q0 -8 4 -12"/><path d="M4 -22 q8 -6 12 0 q-6 4 -12 0 Z" ${B}/>`, esc(s));
// Corpo de frente (contorno) para mostrar o caminho da comida.
const corpoContorno = (x, y, s = 1, menino = true) =>
  g(x, y, `<circle cx="0" cy="-150" r="26" ${B}/><path d="M-10 -124 v8 M10 -124 v8 M-10 -116 Q-44 -112 -46 -90 L-54 -30 M10 -116 Q44 -112 46 -90 L54 -30 M-36 -96 L-32 -40 Q-30 -4 -22 0 M36 -96 L32 -40 Q30 -4 22 0 M-22 0 L-24 60 M22 0 L24 60 M-4 4 L-6 60 M4 4 L6 60"/>${menino ? `<path d="M-10 -158 v0 M10 -158 v0" stroke-width="4"/><path d="M-8 -140 q8 6 16 0"/>` : ""}`, esc(s));
const digestao = (x, y, s = 1) =>
  g(x, y, `<path d="M-6 -140 q6 4 12 0"/><path d="M0 -136 V-96" stroke-width="4"/><path d="M0 -96 Q-4 -84 4 -78 Q22 -70 26 -84 Q28 -100 14 -100 Q4 -100 0 -96" ${B}/><path d="M18 -76 q-30 4 -24 14 q10 6 26 2 q10 8 -2 14 q-20 4 -30 -2 q-10 8 4 14 q18 4 28 -2 q8 10 -6 14 q-16 4 -22 -2"/><path d="M-26 -70 V-26 H24 V-70" stroke-width="3.5"/>`, esc(s));
const escorregador = (x, y) => `<path d="M${x} ${y} V${y - 120} M${x + 30} ${y} V${y - 120} M${x} ${y - 30} h30 M${x} ${y - 60} h30 M${x} ${y - 90} h30 M${x} ${y - 120} h30"/><path d="M${x + 30} ${y - 120} Q${x + 70} ${y - 110} ${x + 90} ${y - 60} Q${x + 110} ${y - 10} ${x + 160} ${y - 6} V${y} Q${x + 104} ${y} ${x + 84} ${y - 52} Q${x + 66} ${y - 100} ${x + 30} ${y - 108} Z" ${B}/>`;
const bengala = (dx, dy) => `<path d="M${dx} ${dy} V0" stroke-width="3"/><path d="M${dx} ${dy} q8 -6 10 2" stroke-width="3"/>`;
const caixa = (x, y) => `<path d="M${x - 60} ${y} v-36 h120 v36 Z" ${B}/><path d="M${x - 40} ${y - 36} v-12 h30 v12" ${B}/><path d="M${x + 20} ${y - 36} v-14 h30 v14" ${B}/>`;
const placaPreferencial = (x, y) => `<path d="M${x} ${y} V${y - 50}"/><path d="M${x - 44} ${y - 50} h88 v-30 h-88 Z" ${B}/><circle cx="${x - 30}" cy="${y - 73}" r="3"/><path d="M${x - 30} ${y - 70} v10 l-3 6 M${x - 30} ${y - 60} l3 6 M${x - 24} ${y - 66} v12"/><circle cx="${x - 8}" cy="${y - 73}" r="3"/><path d="M${x - 8} ${y - 70} q6 5 0 10 v6"/><circle cx="${x + 14}" cy="${y - 64}" r="5"/><circle cx="${x + 12}" cy="${y - 74}" r="2.5"/><path d="M${x + 12} ${y - 71} v6 h4"/><circle cx="${x + 32}" cy="${y - 73}" r="3"/><path d="M${x + 32} ${y - 70} v14 M${x + 32} ${y - 64} l-5 2" /><circle cx="${x + 26}" cy="${y - 62}" r="2"/>`;
const senhora = (braco = "frente") => pessoa({ cabelo: "coque", roupa: "vestido", oculos: true, braco, extra: bengala(46, -66) });
const muro = (y) => `<path d="M0 ${y - 110} H400"/><path d="M0 ${y - 80} h400 M0 ${y - 50} h400 M0 ${y - 20} h400 M40 ${y - 110} v30 M120 ${y - 110} v30 M200 ${y - 110} v30 M280 ${y - 110} v30 M360 ${y - 110} v30 M80 ${y - 80} v30 M160 ${y - 80} v30 M240 ${y - 80} v30 M320 ${y - 80} v30 M40 ${y - 50} v30 M120 ${y - 50} v30 M200 ${y - 50} v30 M280 ${y - 50} v30 M360 ${y - 50} v30" stroke-width="1.2"/>`;
const arepa = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="6" ${B}/><path d="M${x - 10} ${y} q10 4 20 0"/>`;
const mesa = (x, y, w) => `<path d="M${x - w / 2} ${y} h${w} v8 h${-w} Z" ${B}/><path d="M${x - w / 2 + 10} ${y + 8} V240 M${x + w / 2 - 10} ${y + 8} V240"/>`;
const quadro = (x, y, w, h, extra = "") => `<path d="M${x} ${y} h${w} v${h} h${-w} Z" ${B}/>${extra}`;
const presente = (x, y, s = 1) => g(x, y, `<path d="M-20 0 v-30 h40 v30 Z M-24 -30 v-10 h48 v10 Z" ${B}/><path d="M0 0 V-40 M0 -40 q-14 -14 -16 -4 q4 6 16 4 q14 -14 16 -4 q-4 6 -16 4"/>`, esc(s));
const maoConfianca = (x, y, s = 1) => {
  const dedos = [[-46, -40, -40], [-26, -86, -12], [0, -96, 0], [24, -88, 10], [44, -66, 26]];
  const contorno = `<path d="M-30 40 Q-50 10 -58 -24 Q-62 -40 -48 -40 Q-38 -38 -32 -10 L-34 -86 Q-32 -100 -20 -98 Q-12 -96 -12 -86 L-10 -30 L-8 -96 Q-6 -108 6 -106 Q14 -104 12 -94 L12 -30 L16 -88 Q18 -98 30 -96 Q38 -92 36 -82 L32 -26 L40 -62 Q44 -72 54 -68 Q60 -64 56 -52 L46 0 Q40 30 30 40 Z" ${B}/>`;
  const rostos = dedos.map(([dx, dy]) => `<circle cx="${dx + 2}" cy="${dy + 18}" r="7"/><circle cx="${dx}" cy="${dy + 16}" r="1" ${C}/><circle cx="${dx + 4}" cy="${dy + 16}" r="1" ${C}/><path d="M${dx - 1} ${dy + 20} q3 2 6 0"/>`).join("");
  return g(x, y, contorno + rostos.replace(/cx="-46"[^/]*/, (m) => m), esc(s));
};
const roda = (pessoas, cx, cy, rx) => pessoas.map((f, i) => { const a = Math.PI + (i * Math.PI) / (pessoas.length - 1); return g(cx + rx * Math.cos(a), cy, f, "scale(0.85)"); });

// ================= BICHOS DE VERDADE =================
// ---------- A aranha e a teia ----------
const AR = pasta("a-aranha-e-a-teia");
svg(AR + "capa.svg", "Uma teia redonda cheia de gotinhas de orvalho, com a aranha no meio", `
${sol(360, 46)}
<path d="M40 290 L80 10 M360 290 L330 60" stroke-width="4"/>
<path d="M66 110 L200 150 M342 160 L200 150 M200 150 L120 270 M200 150 L290 270 M200 150 L200 30"/>
${teia(200, 150, 110)}
${orvalho([[230, 110], [160, 170], [260, 180], [190, 90], [140, 120], [250, 140], [210, 215]])}
${aranha(200, 136, 1.4)}
`, 300);
svg(AR + "1.svg", "Lia e o vô Bento olhando a teia redonda entre os galhos da roseira, com a aranha no meio", `
${chao(240, 0)}
${roseira(250, 240)}${roseira(370, 240)}
${teia(310, 130, 52)}
<path d="M258 130 h0 M250 120 L262 130 M370 120 L358 130"/>
${aranha(310, 124, 0.6)}
${orvalho([[296, 112], [324, 140], [306, 152]])}
${g(70, 242, vo("frente"))}
${g(150, 242, lia("frente"))}
`);
svg(AR + "2.svg", "A armadeira com as patas da frente levantadas, e a aranha-marrom pequenininha ao lado de uma moeda", `
${chao(220, 0)}
${aranha(120, 160, 2.6, true)}
<path d="M70 80 l-8 -8 M170 80 l8 -8" stroke-dasharray="2 4"/>
${aranha(300, 196, 0.7)}
<circle cx="340" cy="206" r="14" ${B}/><circle cx="340" cy="206" r="9"/>
<path d="M300 150 v20 M294 162 l6 8 l6 -8"/>
`);

// ---------- A cobra na trilha ----------
const CO = pasta("a-cobra-na-trilha");
svg(CO + "capa.svg", "Uma cobra enrolada numa pedra, botando a língua para fora, no meio do mato", `
${sol(350, 50)}
${p.mata(60, 286, 1.2)}${p.mata(360, 286, 1)}
${pedra(200, 286, 200)}
${cobraEnrolada(190, 266, 2.2)}
${chao(286, 0)}
`, 300);
svg(CO + "1.svg", "O vô Bento segurando Lia atrás do braço, e a cobra enrolada na pedra no meio da trilha", `
<path d="M0 240 Q200 200 400 230 M0 200 Q200 170 400 190"/>
${p.mata(380, 200, 0.8)}
${pedra(300, 214, 70)}
${cobraEnrolada(296, 200, 0.9)}
${g(80, 242, lia("baixo"))}
${g(140, 242, vo("abertos", cajado(-40, -76)))}
`);
svg(CO + "2.svg", "Lia de bota, com a lanterna, olhando o chão da trilha, e o vô batendo o cajado", `
${lua(350, 40)}${estrelas([[60, 30], [200, 50], [280, 24]])}
${chao(240, 0)}
${g(110, 242, vo("frente", cajado(44, -60)))}
<path d="M150 232 l-6 -6 M160 232 l6 -6" />
${g(240, 242, lia("frente"))}
${lanterna(268, 190, 40)}
<path d="M228 240 v-12 h12 v12 M248 240 v-12 h12 v12" stroke-width="3"/>
`);

// ---------- A fila das formigas ----------
const FO = pasta("a-fila-das-formigas");
svg(FO + "capa.svg", "Uma fila de formigas carregando grãos de açúcar e pedacinhos de folha", `
<path d="M0 230 H400"/>
<g stroke-width="1.4">${formiga(80, 226, 2.6, `<rect x="2" y="-20" width="10" height="10" ${B}/>`)}
${formiga(220, 226, 2.6, `<path d="M2 -6 L-2 -26 Q16 -34 20 -18 Z" ${B}/>`)}
${formiga(350, 226, 2.6, `<rect x="2" y="-20" width="10" height="10" ${B}/>`)}</g>
${filaFormigas([[40, 270], [80, 272], [120, 270], [160, 272], [200, 270], [240, 272], [280, 270], [320, 272], [360, 270]], 1)}
`, 300);
svg(FO + "1.svg", "Lia e o vô olhando a fila de formigas que sobe pela parede até o pote de açúcar", `
<path d="M220 150 H400 M220 150 v90"/><path d="M220 150 h180 v10 h-180 Z" ${B}/>
${pote(330, 150)}
${filaFormigas([[226, 236, -90], [226, 216, -90], [226, 196, -90], [226, 176, -90], [240, 146], [262, 146], [284, 146], [302, 140, -40]], 0.8)}
${g(70, 242, vo("frente"))}
${g(150, 242, lia("frente"))}
<path d="M0 240 H400"/>
`);
svg(FO + "2.svg", "O formigueiro de lava-pés, um montinho de terra fofa, e Lia de sapato olhando de longe", `
${sol(360, 40)}
<path d="M0 200 H400 M30 200 V150 M90 200 V150 M150 200 V150 M10 166 H170"/>
${chao(240, 0)}
${formigueiro(260, 240, 110)}
${filaFormigas([[220, 238], [300, 238], [320, 230, -20]], 0.6)}
${g(110, 242, lia("baixo"))}
<path d="M96 240 h12 v-6 h-12 Z M112 240 h12 v-6 h-12 Z" ${B}/>
`);

// ---------- O morcego do paiol ----------
const MO = pasta("o-morcego-do-paiol");
svg(MO + "capa.svg", "Um morcego voando à noite com as asas abertas, na frente da lua", `
<circle cx="200" cy="130" r="90" ${B}/>
${estrelas([[40, 40], [360, 50], [70, 200], [340, 230], [300, 30]])}
${morcegoVoando(200, 140, 3.2)}
${morcegoVoando(330, 120, 0.8)}${morcegoVoando(70, 110, 0.7)}
<path d="M0 286 Q100 260 200 280 Q300 296 400 270"/>
`, 300);
svg(MO + "1.svg", "Lia e o vô Bento no paiol, olhando os morcegos pendurados de cabeça para baixo na viga", `
${paiol(20, 380, 240, 60)}
${morcegoDormindo(170, 63, 0.9)}${morcegoDormindo(210, 63, 0.9)}${morcegoDormindo(250, 63, 0.9)}
${milho(330, 240)}${milho(345, 240)}${milho(360, 240)}
${g(110, 242, vo("frente"))}
${g(190, 242, lia("baixo"))}
<path d="M0 240 H400"/>
`);
svg(MO + "2.svg", "Um morcego voando à noite, com ondinhas de som batendo num mosquito, e a lua no céu", `
${lua(60, 50, 24)}${estrelas([[140, 30], [360, 40], [300, 200]])}
${morcegoVoando(140, 140, 2)}
${ondas(232, 136, -10)}
${mosquito(310, 122, 1.8)}
<path d="M290 110 q-12 -8 -24 0" stroke-width="1.6"/>
<path d="M0 240 Q120 220 240 236 Q330 248 400 230"/>
`);

// ================= COMO FUNCIONA =================
// ---------- Por que existe dia e noite ----------
const DN = pasta("por-que-existe-dia-e-noite");
svg(DN + "capa.svg", "A Terra, metade clara virada para o Sol e metade escura, com a Lua e as estrelas", `
${sol(60, 150, 34)}
<path d="M112 120 L170 110 M112 150 h60 M112 180 L170 190" stroke-dasharray="4 6"/>
<circle cx="260" cy="150" r="80" ${B}/>
<path d="M220 100 q20 -10 30 10 q-10 20 -30 10 Z M270 160 q30 -6 30 20 q-20 24 -36 6 Z M210 170 q10 10 0 24 q-14 -6 0 -24 Z"/>
${meiaSombra(260, 150, 80, 0)}
${estrelas([[370, 40], [380, 250], [330, 30]])}
`, 300);
svg(DN + "1.svg", "A tia Rosa segurando a laranja espetada no palito, e Caio apontando a lanterna para ela no quarto escuro", `
${g(300, 242, rosa("frenteEsq"))}
${laranja(250, 150, 22, 0)}
<circle cx="236" cy="142" r="2.5" ${C}/>
${g(90, 242, caio("frente"))}
${lanterna(120, 176, -18)}
${lua(370, 40, 14)}${estrelas([[40, 40], [160, 30]])}
<path d="M0 242 H400"/>
`);
svg(DN + "2.svg", "O desenho da Terra com metade clara virada para o Sol e metade escura, com uma criança acordando de um lado e outra dormindo do outro", `
${sol(40, 130, 22)}
<circle cx="210" cy="130" r="90" ${B}/>
${meiaSombra(210, 130, 90, 0)}
<path d="M140 76 a76 76 0 0 1 140 0 l-8 -2 M280 76 l2 -8"/>
${g(124, 130, `<path d="M-14 0 h28 v-24 h-28 Z" ${B}/><circle cx="0" cy="-36" r="9" ${B}/><path d="M-4 -38 v0 M4 -38 v0" stroke-width="3"/><path d="M-4 -32 q4 3 8 0"/>`, "rotate(-90)")}
${g(296, 130, `<path d="M-16 0 h32 v-10 h-32 Z" ${B}/><circle cx="-10" cy="-16" r="7" ${B}/><path d="M-14 -16 h3 M-8 -16 h3"/><path d="M2 -24 l6 0 l-6 6 h6"/>`, "rotate(90)")}
`);

// ---------- As caras da Lua ----------
const LU = pasta("as-caras-da-lua");
svg(LU + "capa.svg", "A Lua crescente no céu, com estrelas, sobre os telhados", `
${estrelas([[60, 40], [120, 110], [300, 40], [360, 120], [220, 30], [40, 160]])}
${faseLua(220, 120, 70, "crescente")}
<path d="M240 100 a8 8 0 1 0 1 0 M250 150 a6 6 0 1 0 1 0" />
${casinha(80, 286, 0.9)}${casinha(330, 286, 0.8)}
<path d="M0 286 H400"/>
`, 300);
svg(LU + "1.svg", "Caio segurando a bolinha de isopor no lápis, de costas para a lâmpada, e a tia Rosa ao lado", `
${abajur(70, 240)}
${g(220, 242, caio("cima"))}
<path d="M228 140 v-30" stroke-width="3"/>
${faseLua(228, 100, 12, "cheia")}
<path d="M96 168 L210 104" stroke-dasharray="3 6"/>
${g(330, 242, rosa("baixo"))}
<path d="M0 242 H400"/>
`);
svg(LU + "2.svg", "As quatro caras da Lua em fila: nova, crescente, cheia e minguante", `
${faseLua(60, 120, 36, "nova")}
${faseLua(153, 120, 36, "crescente")}
${faseLua(246, 120, 36, "cheia")}
${faseLua(340, 120, 36, "minguante")}
<path d="M60 186 Q200 230 340 186 l-8 -2 M340 186 l-2 8"/>
${estrelas([[30, 40], [200, 30], [380, 50], [110, 220], [300, 230]])}
`);

// ---------- Para onde vai a água da descarga ----------
const DE = pasta("para-onde-vai-a-agua-da-descarga");
svg(DE + "capa.svg", "Um vaso sanitário, com o cano descendo até o esgoto embaixo da rua", `
${vaso(120, 190)}
<path d="M0 200 H400" stroke-width="3"/>
<path d="M130 196 V240 H400 M150 196 V224 H400" />
<path d="M200 232 h30 l-8 -6 M230 232 l-8 6 M300 232 h30 l-8 -6 M330 232 l-8 6"/>
<path d="M0 270 H400"/><path d="M20 290 h40 M100 290 h40 M180 290 h40 M260 290 h40 M340 290 h40"/>
`, 300);
svg(DE + "1.svg", "A tia Rosa usando o desentupidor no vaso, e Caio olhando com cara de culpa", `
<path d="M0 240 H400"/><path d="M0 70 H400" stroke-width="1"/>
${vaso(200, 240)}
${desentupidor(200, 196)}
${g(270, 242, rosa("frenteEsq"))}
${g(90, 242, pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco: "baixo", sorriso: false }))}
${carrinho(130, 238, 0.8)}
`);
svg(DE + "2.svg", "A viagem da água: a casa, o cano embaixo da rua, a estação de tratamento e o rio limpo com um peixe", `
${casinha(50, 140, 0.8)}
<path d="M0 140 H400"/>
<path d="M60 140 V180 H190 V170" stroke-width="3"/>
<path d="M90 180 h20 l-6 -4 M110 180 l-6 4"/>
${tanque(170, 170, 50)}${tanque(230, 170, 50)}
<path d="M290 160 h10 M300 160 V200 H330" stroke-width="3"/>
<circle cx="245" cy="150" r="2"/><circle cx="252" cy="154" r="2"/><circle cx="240" cy="157" r="2"/>
<path d="M320 210 q20 -8 40 0 q20 8 40 0 M320 230 q20 -8 40 0 q20 8 40 0"/>
${g(360, 222, peixe)}
${sol(360, 50)}
`);

// ---------- A viagem da maçã ----------
const MA = pasta("a-viagem-da-maca");
svg(MA + "capa.svg", "O contorno de um corpo com o caminho da comida desenhado dentro, e uma maçã mordida", `
${g(150, 240, `<circle cx="0" cy="-150" r="28" ${B}/><path d="M-8 -138 q8 6 16 0"/><circle cx="-9" cy="-156" r="2" ${C}/><circle cx="9" cy="-156" r="2" ${C}/><path d="M-12 -122 Q-50 -116 -52 -90 L-50 30 H50 L52 -90 Q50 -116 12 -122 Z" ${B}/>${digestao(0, 0, 1).replace('<path d="M-6 -140 q6 4 12 0"/>', "")}`, "scale(1.1)")}
${maca(300, 150, 2.6)}
<path d="M318 130 q-6 10 0 20 q-6 10 0 18" ${B}/>
`, 300);
svg(MA + "1.svg", "O menino de giz desenhado no chão do quintal, e a tia Rosa desenhando o caminho da comida, com Caio comendo a maçã", `
<path d="M0 150 H400"/>
${g(190, 210, `<circle cx="-70" cy="0" r="14"/><path d="M-56 -10 H40 M-56 10 H40 M-40 -10 l-14 -20 M-40 10 l-14 20 M40 -10 l30 -4 M40 10 l30 4 M-56 0 h0"/><path d="M-50 0 h20" stroke-dasharray="2 3"/><path d="M-30 -4 q10 -6 16 2 q-6 8 -16 2"/>`, "")}
${g(60, 150, rosa("frente"))}
${g(340, 150, caio("frenteEsq"))}
${maca(306, 86, 0.6)}
`);
svg(MA + "2.svg", "O caminho da comida dentro do corpo: boca, esôfago, estômago e o intestino todo dobrado", `
${g(200, 250, `<circle cx="0" cy="-160" r="30" ${B}/><circle cx="-10" cy="-166" r="2" ${C}/><circle cx="10" cy="-166" r="2" ${C}/><path d="M-60 -10 Q-62 -110 -16 -126 H16 Q62 -110 60 -10 Z" ${B}/><path d="M-12 -130 v-0"/>${g(0, 6, digestao(0, 0, 1).replace('<path d="M-6 -140 q6 4 12 0"/>', '<path d="M-8 -146 q8 6 16 0"/>'))}`, "scale(0.95)")}
${maca(330, 70, 1.2)}
<path d="M300 70 Q240 60 214 92 l2 -8 M214 92 l8 -2" stroke-dasharray="3 5"/>
`);

// ================= CONVIVÊNCIA =================
// ---------- A vez de cada um ----------
const VZ = pasta("a-vez-de-cada-um");
svg(VZ + "capa.svg", "O escorregador amarelo da escola, com uma fila de crianças esperando a vez", `
${escorregador(60, 286)}
${g(80, 176, pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco: "cima" }), "scale(0.8)")}
${g(270, 286, joana("baixo"))}${g(320, 286, pedro("baixo"))}${g(370, 286, pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido" }))}
<path d="M0 286 H400"/>
`, 300);
svg(VZ + "1.svg", "Pedro descendo o escorregador amarelo, e a fila de crianças na escada, com Joana de braços cruzados", `
${g(40, 242, joana("cintura"), "scale(0.9)")}
${g(80, 242, pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido" }), "scale(0.9)")}
${escorregador(120, 240)}
${g(236, 214, pedro("cima"), "rotate(30) scale(0.8)")}
<path d="M190 120 l-10 -10 M200 112 l-8 -12" stroke-dasharray="2 3"/>
<path d="M0 240 H400"/>
`);
svg(VZ + "2.svg", "A fila do mercado e a senhora de bengala no caixa preferencial, com Pedro e a mãe olhando", `
${caixa(300, 240)}
${placaPreferencial(300, 160)}
${g(220, 242, senhora("frente"))}
${g(80, 242, pessoa({ cabelo: "comprido", roupa: "calca" }))}
${g(126, 242, pedro("frenteEsq"))}
<path d="M0 242 H400"/>
`);

// ---------- O menino que veio de longe ----------
const ML = pasta("o-menino-que-veio-de-longe");
svg(ML + "capa.svg", "Andrés de mochila verde acenando, e Miguel e Pedro chegando para brincar", `
${g(200, 286, andres("acenando"), "scale(1.6)")}
${g(80, 286, miguel("cima"), "scale(1.2)")}
${g(320, 286, pedro("acenando"), "scale(1.3)")}
<path d="M0 286 H400"/>
`, 300);
svg(ML + "1.svg", "Andrés sozinho encostado na parede do pátio, com a mochila verde, e Miguel olhando de longe na cadeira de rodas", `
${muro(240)}
${g(300, 242, andres("baixo"))}
${g(80, 242, miguel("rodas"))}
${p.bola ? "" : '<circle cx="190" cy="230" r="10" fill="#FFFFFF"/><path d="M184 224 l6 6 l6 -4"/>'}
<path d="M0 240 H400"/>
`);
svg(ML + "2.svg", "A turma em volta da mesa comendo arepas, e Andrés no meio, sorrindo", `
${g(200, 240, andres("abertos"))}
${g(110, 240, joana("frente"))}
${g(290, 240, pedro("frenteEsq"))}
${mesa(200, 196, 300)}
<path d="M150 196 q50 -12 100 0" ${B}/>
${arepa(176, 186)}${arepa(204, 184)}${arepa(228, 188)}${arepa(190, 176)}${arepa(216, 175)}
<path d="M0 240 H400"/>
`);

// ---------- O apelido que doía ----------
const AP = pasta("o-apelido-que-doia");
svg(AP + "capa.svg", "Kiara sorrindo, com o cabelo crespo solto, grande e redondo", `
${g(200, 290, kiara("cintura", true), "scale(2.2)")}
${estrelas([[60, 60], [340, 70], [80, 200], [330, 210]])}
`, 300);
svg(AP + "1.svg", "Kiara sentada sozinha atrás da árvore do pátio, triste, e Joana chegando perto", `
${arvore(200, 240, 1.6)}
${g(250, 242, `<path d="M-14 0 h28 v-30 h-28 Z" ${B}/>${pessoa({ crianca: true, cabelo: "coque", roupa: "vestido", sorriso: false })}`, "translate(0 0) scale(0.9)")}
<path d="M246 160 v6" stroke-width="1.5"/>
${g(110, 242, joana("frente"))}
<path d="M0 240 H400"/>
`);
svg(AP + "2.svg", "A roda de conversa com a turma, e Kiara no meio com o cabelo solto e enorme, sorrindo", `
${g(60, 230, pedro("baixo"), "scale(0.85)")}
${g(120, 214, joana("baixo"), "scale(0.8)")}
${g(280, 214, andres("baixo"), "scale(0.8)")}
${g(350, 230, miguel("rodas"), "scale(0.85)")}
${g(200, 250, kiara("abertos", true))}
<path d="M0 250 H400"/>
`);

// ---------- O segredo que não se guarda ----------
const SE = pasta("o-segredo-que-nao-se-guarda");
svg(SE + "capa.svg", "Uma mão desenhada com um rostinho em cada dedo, a mão da confiança", `
${maoConfianca(200, 210, 1.7)}
`, 300);
svg(SE + "1.svg", "A professora Clara na roda com a turma, segurando a caixa de presente colorida", `
${quadro(240, 20, 150, 80)}
${g(200, 242, clara("frente"))}
${presente(244, 164, 0.9)}
${g(80, 242, pedro("baixo"), "scale(0.9)")}
${g(130, 242, joana("baixo"), "scale(0.9)")}
${g(320, 242, miguel("rodas"), "scale(0.9)")}
<path d="M0 242 H400"/>
`);
svg(SE + "2.svg", "A mão da confiança desenhada no papel, com um rostinho em cada dedo", `
<path d="M100 250 L80 10 L320 10 L300 250 Z" ${B}/>
${maoConfianca(200, 170, 1.05)}
<path d="M330 200 L380 120 l6 4 L336 204 Z" ${B}/><path d="M330 200 l-2 8 l8 -4"/>
`);
console.log("ok");
