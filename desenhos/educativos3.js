// Gerador dos SVGs do terceiro lote de contos educativos (bichos, ciência, convivência).
// Uso: node desenhos/educativos3.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, arvore, pessoa, chao, flor, lua, estrelas, casinha, cabeloDe, cachorro, passaroPousado } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const esc = (s) => (s !== 1 ? `scale(${s})` : "");
const SOMBRA = 'fill="currentColor" fill-opacity="0.3" stroke="none"';

// ---------- Personagens fixos (os mesmos de educativos1.js e educativos2.js) ----------
const bigode = `<path d="M-8 -105 q4 -3 8 0 q4 -3 8 0"/>`;
const lia = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco, extra });
const vo = (braco = "baixo", extra = "") => pessoa({ cabelo: "careca", oculos: true, sorriso: false, roupa: "calca", braco, extra: bigode + extra });
const caio = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco, extra });
const rosa = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", oculos: true, roupa: "calca", braco, extra });
const pedro = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco, extra });
const joana = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", braco, extra });
const kiara = (braco = "baixo") => pessoa({ crianca: true, cabelo: "crespo", roupa: "vestido", braco });
const andres = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "calca", braco, extra: `<path d="M-14 -64 h-6 v26 h6" ${B}/>${extra}` });
const clara = (braco = "baixo", extra = "") => pessoa({ cabelo: "coque", roupa: "vestido", braco, extra });
const ana = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido", braco, extra });
const mae = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", roupa: "calca", braco, extra });
// Gabriel: cabelo curto, fones grandes nas orelhas, olhando para o lado.
const fones = `<path d="M-14 -80 Q-14 -96 0 -96 Q14 -96 14 -80" stroke-width="3"/><rect x="-18" y="-84" width="7" height="12" rx="3" ${B}/><rect x="11" y="-84" width="7" height="12" rx="3" ${B}/>`;
const gabriel = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco, extra: fones + extra });
// Bisa Lurdes: cabelo branco em coque, óculos, xale.
const bisa = (braco = "baixo", extra = "") => pessoa({ cabelo: "coque", oculos: true, roupa: "vestido", braco, extra: `<path d="M-18 -94 Q0 -70 18 -94" />${extra}` });
const antonio = (braco = "baixo", extra = "") => pessoa({ cabelo: "curto", chapeu: "bone", barba: true, roupa: "calca", braco, extra });
const miguel = (braco = "rodas") => {
  const corpo = `<path d="M-6 -36 L-4 -70 L14 -70 L16 -36 Z" ${B}/>`;
  const pernas = `<path d="M0 -38 H30 V-6 M14 -38 H34 V-8"/><path d="M28 -6 h10 M32 -8 h10"/>`;
  const cabeca = `<circle cx="6" cy="-84" r="12" ${B}/>${g(6, 0, cabeloDe("cacheado", 12, -84))}<circle cx="11" cy="-85" r="3.6"/><circle cx="12" cy="-85" r="1.4" ${C}/><path d="M8 -78 q4 3 7 0"/>`;
  const bracos = braco === "cima" ? `<path d="M12 -66 Q24 -76 26 -96"/><circle cx="26" cy="-99" r="3.5" ${B}/>` : `<path d="M10 -66 Q16 -50 6 -34"/><circle cx="6" cy="-32" r="3.5" ${B}/>`;
  const cadeira = `<path d="M-14 -80 V-36 H34 M-14 -80 h-8 M30 -36 V-10"/><circle cx="0" cy="-26" r="26" ${B}/><circle cx="0" cy="-26" r="20"/><circle cx="0" cy="-26" r="3" ${C}/><circle cx="34" cy="-6" r="6" ${B}/>`;
  return `${cadeira}${pernas}${corpo}${bracos}${cabeca}`;
};

// ---------- Bichos e objetos ----------
// Cachorro grande de lado (para a direita), pés em (0,0). bravo: orelhas para trás, dentes, rosnado.
const cachorrao = (bravo = false) =>
  `<path d="M-34 -30 q-14 -6 -16 -20"/><path d="M-30 -26 v26 M-18 -26 v26 M16 -26 v26 M28 -26 v26"/><ellipse cx="0" cy="-34" rx="38" ry="15" ${B}/>` +
  `<path d="M26 -44 Q30 -64 48 -64 Q62 -62 66 -50 L76 -46 Q78 -38 66 -36 Q50 -32 34 -32 Z" ${B}/>` +
  (bravo ? `<path d="M40 -60 l-12 -6 l6 10" ${B}/><path d="M60 -40 l3 4 l3 -4 l3 4" /><path d="M84 -50 q6 4 0 8 M90 -54 q8 8 0 16" stroke-width="1.6"/>` : `<path d="M40 -62 q-10 4 -8 20 q8 -2 10 -16" ${B}/><path d="M60 -40 q4 3 8 0"/>`) +
  `<circle cx="52" cy="-54" r="1.8" ${C}/><circle cx="76" cy="-44" r="2.5" ${C}/>` + (bravo ? `<path d="M46 -58 l8 2"/>` : "");
const portao = (x, y, w = 120) => `<path d="M${x} ${y} V${y - 70} M${x + w} ${y} V${y - 70} M${x} ${y - 60} H${x + w} M${x} ${y - 20} H${x + w}"/>` + Array.from({ length: Math.floor(w / 16) }, (_, i) => `<path d="M${x + 8 + i * 16} ${y} V${y - 64}"/>`).join("");
// Água-viva: chapéu redondo e tentáculos ondulados.
const aguaViva = (x, y, s = 1) =>
  g(x, y, `<path d="M-30 0 Q-30 -34 0 -34 Q30 -34 30 0 Q24 -6 18 0 Q12 -6 6 0 Q0 -6 -6 0 Q-12 -6 -18 0 Q-24 -6 -30 0 Z" ${B}/><path d="M-12 -24 q12 -8 24 0" stroke-width="1.5"/><path d="M-20 0 q-6 14 2 26 q6 12 -2 24 M-6 0 q6 16 -2 30 q-6 12 2 22 M8 0 q-6 14 2 28 q6 12 -2 24 M20 0 q6 12 -2 24 q-6 12 2 20" stroke-width="1.6"/>`, esc(s));
const aguaVivaAreia = (x, y, s = 1) => g(x, y, `<ellipse cx="0" cy="0" rx="30" ry="10" ${B}/><path d="M-14 -2 q14 -8 28 0 M-26 6 q-6 6 -14 4 M24 6 q8 6 14 2" stroke-width="1.5"/>`, esc(s));
const mar = (y) => `<path d="M0 ${y} q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0"/>`;
const bandeira = (x, y, extra = "") => `<path d="M${x} ${y} V${y - 90}"/><path d="M${x} ${y - 90} h50 v32 h-50 Z" ${B}/>${extra}`;
const apito = `<path d="M-6 -96 l6 14 l6 -14"/><rect x="-3" y="-84" width="7" height="5" ${B}/>`;
// Beija-flor parado no ar, virado para a esquerda (bico comprido), asas para cima.
const beijaFlor = (x, y, s = 1, ang = 0, direita = false) =>
  g(x, y, `<path d="M-2 -4 Q-6 -30 6 -34 Q8 -18 4 -4 Z M4 -4 Q14 -28 24 -26 Q18 -12 8 -2 Z" ${B} stroke-width="1.6"/><path d="M14 4 l14 8 l-4 -12 Z" ${B}/><ellipse cx="4" cy="2" rx="12" ry="7" ${B}/><circle cx="-10" cy="-4" r="6" ${B}/><circle cx="-12" cy="-5" r="1.2" ${C}/><path d="M-16 -3 L-38 2" stroke-width="2"/><path d="M-6 -40 l-4 -4 M8 -42 l0 -6 M22 -36 l4 -4" stroke-width="1.4"/>`, `rotate(${ang}) scale(${direita ? -s : s} ${s})`);
const florTubo = (x, y, ang = 20) => g(x, y, `<path d="M0 0 L0 -26 Q-6 -30 -4 -36 L4 -36 Q6 -30 0 -26" ${B}/><path d="M-4 -36 l-3 -4 M0 -36 v-5 M4 -36 l3 -4"/>`, `rotate(${ang})`);
const vasoFlores = (x, y) => `<path d="M${x - 40} ${y} h80 l-6 -24 h-68 Z" ${B}/>` + [[-26, 50], [-10, 30], [6, 0], [20, -25], [32, -40]].map(([dx, a]) => `<path d="M${x + dx / 2} ${y - 24} Q${x + dx} ${y - 50} ${x + dx * 1.3} ${y - 70}"/>` + florTubo(x + dx * 1.3, y - 70, -a / 2)).join("");
const ninho = (x, y) => `<path d="M${x - 20} ${y - 14} Q${x - 18} ${y + 6} ${x} ${y + 6} Q${x + 18} ${y + 6} ${x + 20} ${y - 14} Z" ${B}/><path d="M${x - 14} ${y - 4} q14 6 28 0" stroke-width="1.3"/><circle cx="${x - 7}" cy="${y - 18}" r="6" ${B}/><circle cx="${x + 8}" cy="${y - 18}" r="6" ${B}/><path d="M${x - 9} ${y - 24} l-3 -8 l6 4 Z M${x + 6} ${y - 24} l2 -8 l3 6 Z" ${B}/>`;
const bebedouro = (x, y) => `<path d="M${x} ${y - 70} V${y - 60}"/><path d="M${x - 12} ${y - 60} h24 v40 q0 8 -12 8 q-12 0 -12 -8 Z" ${B}/><path d="M${x - 12} ${y - 40} h24" stroke-dasharray="2 3"/>${florTubo(x, y - 6, 180)}`;
// Sapo de frente, agachado, com carocinhos; rã de lado; perereca grudada.
const sapo = (x, y, s = 1) =>
  g(x, y, `<path d="M-30 0 Q-36 -10 -24 -14 M30 0 Q36 -10 24 -14 M-30 0 h-10 M30 0 h10"/><path d="M-26 -2 Q-30 -30 -14 -34 Q0 -38 14 -34 Q30 -30 26 -2 Z" ${B}/><circle cx="-12" cy="-36" r="7" ${B}/><circle cx="12" cy="-36" r="7" ${B}/><circle cx="-12" cy="-36" r="2.4" ${C}/><circle cx="12" cy="-36" r="2.4" ${C}/><path d="M-12 -20 q12 6 24 0"/><ellipse cx="-20" cy="-28" rx="4" ry="2.5"/><ellipse cx="20" cy="-28" rx="4" ry="2.5"/><circle cx="-14" cy="-10" r="1.6"/><circle cx="4" cy="-8" r="1.6"/><circle cx="14" cy="-14" r="1.6"/><circle cx="-4" cy="-14" r="1.6"/>`, esc(s));
const ra = (x, y, s = 1) =>
  g(x, y, `<path d="M-10 -6 L-30 -2 L-14 0 M-4 -4 L-26 8 L-36 10"/><path d="M-20 -8 Q-18 -24 2 -24 Q18 -22 20 -12 Q14 -6 -4 -6 Q-16 -4 -20 -8 Z" ${B}/><circle cx="10" cy="-22" r="4" ${B}/><circle cx="11" cy="-22" r="1.4" ${C}/><path d="M8 -8 l4 8 l4 0"/>`, esc(s));
const perereca = (x, y, s = 1) =>
  g(x, y, `<path d="M-10 -6 l-8 -8 M10 -6 l8 -8 M-10 10 l-10 6 M10 10 l10 6"/><circle cx="-18" cy="-14" r="2.2" ${B}/><circle cx="18" cy="-14" r="2.2" ${B}/><circle cx="-20" cy="16" r="2.2" ${B}/><circle cx="20" cy="16" r="2.2" ${B}/><ellipse cx="0" cy="2" rx="11" ry="14" ${B}/><circle cx="-5" cy="-10" r="3" ${B}/><circle cx="5" cy="-10" r="3" ${B}/><circle cx="-5" cy="-10" r="1" ${C}/><circle cx="5" cy="-10" r="1" ${C}/>`, esc(s));
const girino = (x, y, fase = 0, s = 1) => {
  const cauda = fase < 2 ? `<path d="M-6 0 q-8 -6 -16 0 q-6 4 -10 0"/>` : "";
  const patas = fase >= 1 ? `<path d="M-4 4 l-4 6 l-4 0 M4 4 l2 6 l4 0"/>` : "";
  return g(x, y, `${cauda}${patas}<ellipse cx="2" cy="0" rx="8" ry="6" ${B}/><circle cx="5" cy="-2" r="1.2" ${C}/>`, esc(s));
};
const lanterna = (x, y, ang = 0) => g(x, y, `<path d="M0 -5 h18 v10 h-18 Z" ${B}/><path d="M18 -8 h6 v16 h-6 Z" ${B}/><path d="M24 -8 L80 -28 M24 8 L80 28" stroke-dasharray="3 5"/>`, `rotate(${ang})`);
const lago = (x, y, w, h) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" ${B}/><path d="M${x - w * 0.6} ${y - 2} q10 -4 20 0 M${x + w * 0.2} ${y + 4} q10 -4 20 0"/>`;
const capim = (x, y) => `<path d="M${x} ${y} q-2 -16 -8 -24 M${x + 4} ${y} q0 -18 4 -28 M${x + 8} ${y} q4 -12 10 -18"/>`;
// Dente grande com carinha.
const dente = (x, y, s = 1, carie = false) =>
  g(x, y, `<path d="M-30 -50 Q-34 -76 -14 -78 Q0 -72 14 -78 Q34 -76 30 -50 Q28 -30 22 -4 Q18 10 12 0 Q8 -16 0 -16 Q-8 -16 -12 0 Q-18 10 -22 -4 Q-28 -30 -30 -50 Z" ${B}/><circle cx="-10" cy="-54" r="2.2" ${C}/><circle cx="10" cy="-54" r="2.2" ${C}/><path d="M-8 -44 q8 6 16 0"/>${carie ? `<path d="M14 -68 q6 2 4 8 q-6 0 -4 -8 Z" fill="currentColor"/>` : ""}`, esc(s));
const bacteria = (x, y, s = 1) => g(x, y, `<ellipse cx="0" cy="0" rx="8" ry="5" ${B}/><circle cx="-3" cy="-1" r="0.9" ${C}/><circle cx="2" cy="-1" r="0.9" ${C}/><path d="M-8 0 l-4 -3 M8 0 l4 3 M-2 -5 l-1 -4 M3 5 l1 4" stroke-width="1.3"/>`, esc(s));
const escova = (x, y, ang = -30) => g(x, y, `<path d="M0 0 h40 v6 h-40 Z" ${B}/><path d="M28 0 v-8 M32 0 v-8 M36 0 v-8 M40 0 v-8" stroke-width="1.5"/>`, `rotate(${ang})`);
const espelho = (x, y, w = 90, h = 110) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" ${B}/><path d="M${x + 12} ${y + 20} l20 -10 M${x + 12} ${y + 34} l30 -16" stroke-width="1.3"/>`;
const pia = (x, y, w = 120) => `<path d="M${x - w / 2} ${y} h${w} v12 h${-w} Z" ${B}/><path d="M${x - w / 2 + 14} ${y + 12} q${w / 2 - 14} 30 ${w - 28} 0" ${B}/><path d="M${x} ${y} v-16 h10"/>`;
const lata = (x, y, ang = 0, s = 1) => g(x, y, `<path d="M-12 -16 h24 v32 h-24 Z" ${B}/><ellipse cx="0" cy="-16" rx="12" ry="4" ${B}/><path d="M-12 -6 h24 M-12 6 h24" stroke-width="1.2"/>`, `rotate(${ang})${s !== 1 ? ` scale(${s})` : ""}`);
const parede = (x, yTopo = 30, yChao = 240) => `<path d="M${x} ${yTopo} V${yChao}" stroke-width="4"/><path d="M${x - 2} ${yChao - 90} h4 v50 h-4" />`;
const macieira = (x, y, s = 1) => g(x, y, `<path d="M-8 0 V-80 M8 0 V-80 M0 -70 l-24 -24 M0 -76 l20 -22"/><path d="M0 -80 C-80 -76 -86 -170 -20 -174 C0 -200 60 -190 64 -158 C110 -144 90 -76 0 -80 Z" ${B}/>` + [[-40, -120], [10, -150], [40, -110], [-14, -100], [-50, -150]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" ${B}/><path d="M${a} ${b - 7} l2 -4"/>`).join(""), esc(s));
const newton = (braco = "baixo") => pessoa({ cabelo: "comprido", roupa: "tunica", braco, sorriso: false });
const maca = (x, y, s = 1) => g(x, y, `<path d="M0 -10 Q-12 -18 -14 -4 Q-14 10 -4 11 Q0 9 4 11 Q14 10 14 -4 Q12 -18 0 -10 Z" ${B}/><path d="M0 -10 q0 -6 3 -9"/>`, esc(s));
const pena = (x, y, s = 1, ang = 20) => g(x, y, `<path d="M0 20 L0 -20 M0 -20 Q14 -10 10 14 L0 20 Q-12 4 -8 -12 Q-4 -18 0 -20" ${B}/><path d="M0 -10 l6 -4 M0 0 l7 -4 M0 10 l6 -3 M0 -6 l-5 -4 M0 4 l-6 -4" stroke-width="1.2"/>`, `rotate(${ang})${s !== 1 ? ` scale(${s})` : ""}`);
const imaMelancia = (x, y, s = 1) => g(x, y, `<path d="M-20 0 A20 20 0 0 0 20 0 Z" ${B}/><path d="M-15 0 A15 15 0 0 0 15 0" /><circle cx="-6" cy="6" r="1.4" ${C}/><circle cx="2" cy="9" r="1.4" ${C}/><circle cx="8" cy="5" r="1.4" ${C}/>`, esc(s));
const clipe = (x, y, ang = 0) => g(x, y, `<path d="M0 0 V-16 a4 4 0 0 1 8 0 V2 a6 6 0 0 1 -12 0 V-12" stroke-width="1.6"/>`, `rotate(${ang})`);
const colher = (x, y, ang = 0) => g(x, y, `<ellipse cx="0" cy="-30" rx="7" ry="10" ${B}/><path d="M0 -20 V10" stroke-width="3"/>`, `rotate(${ang})`);
const caneca = (x, y) => `<path d="M${x - 12} ${y} v-28 h24 v28 Z" ${B}/><path d="M${x + 12} ${y - 22} q10 0 10 8 q0 8 -10 8"/>`;
const latinha = (x, y) => `<path d="M${x - 9} ${y} v-30 h18 v30 Z" ${B}/><ellipse cx="${x}" cy="${y - 30}" rx="9" ry="3" ${B}/><path d="M${x - 9} ${y - 20} h18" stroke-width="1.2"/>`;
const tampinha = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="3" ${B}/><path d="M${x - 8} ${y} v-4 h16 v4" ${B}/>`;
const bacia = (x, y, w = 140) => `<path d="M${x - w / 2} ${y - 30} h${w} l-14 30 h${-w + 28} Z" ${B}/><path d="M${x - w / 2 + 6} ${y - 22} q${w / 4} -4 ${w / 2 - 6} 0 q${w / 4} 4 ${w / 2 - 6} 0" stroke-width="1.3"/>`;
const rolhaAgulha = (x, y, ang = -20) => g(x, y, `<ellipse cx="0" cy="0" rx="14" ry="6" ${B}/><path d="M-40 0 H40" stroke-width="2"/><path d="M40 0 l-8 -4 v8 Z" fill="currentColor"/>`, `rotate(${ang})`);
const setaNorte = (x, y) => `<path d="M${x} ${y} V${y - 40} l-8 10 M${x} ${y - 40} l8 10"/><path d="M${x - 6} ${y - 48} v-14 l12 14 v-14"/>`;
const tabuleiro = (x, y, w = 140) => `<path d="M${x - w / 2} ${y} l14 -24 h${w - 28} l14 24 Z" ${B}/><path d="M${x - w / 2 + 16} ${y - 8} h${w - 32} M${x - w / 2 + 24} ${y - 16} h${w - 48}" stroke-dasharray="6 4" stroke-width="1.3"/>`;
const peca = (x, y) => `<circle cx="${x}" cy="${y - 10}" r="4" ${B}/><path d="M${x - 5} ${y} l2 -7 h6 l2 7 Z" ${B}/>`;
const dado = (x, y, s = 1) => g(x, y, `<rect x="-8" y="-8" width="16" height="16" rx="3" ${B}/><circle cx="-3" cy="-3" r="1.3" ${C}/><circle cx="3" cy="3" r="1.3" ${C}/><circle cx="3" cy="-3" r="1.3" ${C}/><circle cx="-3" cy="3" r="1.3" ${C}/>`, esc(s));
const mesa = (x, y, w) => `<path d="M${x - w / 2} ${y} h${w} v8 h${-w} Z" ${B}/><path d="M${x - w / 2 + 10} ${y + 8} V240 M${x + w / 2 - 10} ${y + 8} V240"/>`;
const trenzinho = (x, y, s = 1) => g(x, y, `<path d="M-30 -4 h24 v-20 h-24 Z M-6 -4 h30 v-14 h-8 v-12 h-10 v12 h-12 Z" ${B}/><path d="M10 -30 v-6 h6 v6"/><circle cx="-24" cy="0" r="5" ${B}/><circle cx="-12" cy="0" r="5" ${B}/><circle cx="4" cy="0" r="5" ${B}/><circle cx="18" cy="0" r="5" ${B}/>`, esc(s));
const almofada = (x, y, w = 50) => `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="18" rx="8" ${B}/>`;
const limoeiro = (x, y, s = 1) => g(x, y, `<path d="M-6 0 V-50 M6 0 V-50"/><path d="M0 -50 C-60 -48 -66 -130 -14 -134 C2 -156 50 -148 54 -120 C90 -110 76 -48 0 -50 Z" ${B}/>` + [[-30, -90], [10, -110], [30, -80], [-6, -70]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="6" ry="5" ${B}/>`).join(""), esc(s));
const sofa = (x, y, w = 200) => `<path d="M${x - w / 2} ${y} v-56 q0 -10 10 -10 h${w - 20} q10 0 10 10 v56" ${B}/><path d="M${x - w / 2 - 10} ${y} v-34 h22 v34 M${x + w / 2 + 10} ${y} v-34 h-22 v34" ${B}/><path d="M${x - w / 2 + 12} ${y - 22} h${w - 24}"/>`;
const album = (x, y) => `<path d="M${x} ${y} L${x - 30} ${y - 8} V${y - 34} L${x} ${y - 26} Z M${x} ${y} L${x + 30} ${y - 8} V${y - 34} L${x} ${y - 26} Z" ${B}/><path d="M${x - 24} ${y - 26} h16 v12 h-16 Z M${x + 8} ${y - 22} h16 v12 h-16 Z" stroke-width="1.3"/>`;
const nota = (x, y) => `<path d="M${x} ${y} v-16 l8 -3 v16"/><circle cx="${x - 3}" cy="${y}" r="3" ${C}/><circle cx="${x + 5}" cy="${y - 3}" r="3" ${C}/>`;
const balanco = (x, y, quebrado = false) => `<path d="M${x - 50} ${y} L${x - 36} ${y - 120} H${x + 36} L${x + 50} ${y}"/>` + (quebrado ? `<path d="M${x - 14} ${y - 120} V${y - 50} M${x + 14} ${y - 120} V${y - 80} l6 10"/><path d="M${x - 18} ${y - 50} l30 30 h-8 l-26 -26 Z" ${B}/>` : `<path d="M${x - 14} ${y - 120} V${y - 40} M${x + 14} ${y - 120} V${y - 40}"/><path d="M${x - 20} ${y - 40} h40 v6 h-40 Z" ${B}/>`);
const banco = (x, y, w = 100, riscado = false) => `<path d="M${x - w / 2} ${y - 76} h${w} v-8 h${-w} Z M${x - w / 2 - 4} ${y - 46} h${w + 8} v7 h${-w - 8} Z" ${B}/><path d="M${x - w / 2 + 10} ${y - 40} V${y} M${x + w / 2 - 10} ${y - 40} V${y} M${x - w / 2 + 10} ${y - 46} V${y - 76} M${x + w / 2 - 10} ${y - 46} V${y - 76}"/>` + (riscado ? `<path d="M${x - 30} ${y - 82} q10 6 20 -4 q6 8 16 0 M${x + 10} ${y - 80} l10 -2 l-4 4" stroke-width="1.4"/>` : "");
const lixoChao = (pts) => pts.map(([x, y], i) => (i % 3 === 0 ? `<path d="M${x - 5} ${y} l2 -12 h6 l2 12 Z" ${B}/>` : i % 3 === 1 ? `<path d="M${x - 6} ${y} l4 -6 l6 2 l2 4 Z" ${B}/>` : `<path d="M${x - 10} ${y} h14 l4 -6 h-14 Z" ${B}/>`)).join("");
const lixeiras = (x, y) => [0, 1, 2, 3, 4].map((i) => { const cx = x + i * 30; return `<path d="M${cx - 11} ${y} l-2 -34 h26 l-2 34 Z" ${B}/><path d="M${cx - 14} ${y - 34} h28 v-5 h-28 Z" ${B}/>` + [`<path d="M${cx - 5} ${y - 22} h10 v12 h-10 Z" stroke-width="1.2"/>`, `<path d="M${cx - 3} ${y - 8} v-12 q3 -4 6 0 v12 Z" stroke-width="1.2"/>`, `<path d="M${cx - 3} ${y - 8} v-10 l2 -6 h2 l2 6 v10 Z" stroke-width="1.2"/>`, `<ellipse cx="${cx}" cy="${y - 14}" rx="4" ry="7" stroke-width="1.2"/>`, `<path d="M${cx - 5} ${y - 12} q5 -10 10 0 Z" stroke-width="1.2"/>`][i]; }).join("");
const vassoura = (x, y, ang = -20) => g(x, y, `<path d="M0 0 V-80"/><path d="M-10 0 L-14 22 H14 L10 0 Z" ${B}/>`, `rotate(${ang})`);
const capacete = `<path d="M-16 -122 Q-16 -142 0 -142 Q16 -142 16 -122 Z M-20 -122 h40" ${B}/>`;
const chafariz = (x, y) => `<path d="M${x - 44} ${y} v-16 h88 v16 Z" ${B}/><path d="M${x - 4} ${y - 16} v-30 h8 v30"/><path d="M${x - 20} ${y - 46} h40 v-6 h-40 Z" ${B}/><path d="M${x} ${y - 52} q-16 -20 -30 2 M${x} ${y - 52} q16 -20 30 2 M${x} ${y - 52} v-14"/>`;

// ================= BICHOS DE VERDADE =================
// ---------- O cachorro do vizinho ----------
const CA = pasta("o-cachorro-do-vizinho");
svg(CA + "capa.svg", "Lia fazendo carinho no peito de um cachorro grande, que fecha os olhos de contente", `
${sol(350, 50)}
${g(150, 286, cachorrao(false).replace('<circle cx="52" cy="-54" r="1.8" fill="currentColor"/>', '<path d="M48 -54 q4 3 8 0"/>'), "scale(1.9)")}
${g(330, 286, lia("frenteEsq"), "scale(1.5)")}
<path d="M0 286 H400"/>
`, 300);
svg(CA + "1.svg", "O vô Bento segurando a mão de Lia, e o cachorro preto rosnando no portão", `
${portao(220, 240, 170)}
${g(270, 240, cachorrao(true), "scale(1.1)")}
${g(70, 242, vo("frente"))}
${g(140, 242, lia("frenteEsq"))}
<path d="M0 240 H400"/>
`);
svg(CA + "2.svg", "Lia fazendo carinho no peito do Trovão, que está de olhos fechados, com o seu Zé e o vô ao lado", `
${g(180, 240, cachorrao(false).replace('<circle cx="52" cy="-54" r="1.8" fill="currentColor"/>', '<path d="M48 -54 q4 3 8 0"/>'))}
${g(290, 242, lia("frenteEsq"))}
${g(350, 242, pessoa({ cabelo: "curto", chapeu: "aba", roupa: "calca", braco: "baixo" }))}
${g(60, 242, vo("baixo"))}
<path d="M0 240 H400"/>
`);

// ---------- A água-viva na praia ----------
const AV = pasta("a-agua-viva-na-praia");
svg(AV + "capa.svg", "Uma água-viva transparente nadando no mar, com os tentáculos compridos", `
${sol(350, 46)}
<path d="M0 60 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0 q25 -8 50 0 q25 8 50 0"/>
${aguaViva(190, 150, 2.6)}
${aguaViva(330, 190, 0.9)}${aguaViva(60, 220, 0.7)}
<circle cx="110" cy="120" r="4"/><circle cx="120" cy="100" r="3"/><circle cx="280" cy="110" r="3"/>
`, 300);
svg(AV + "1.svg", "Lia agachada na areia olhando a água-viva transparente, e o vô chegando depressa", `
${sol(360, 40)}
${mar(130)}${mar(150)}
<path d="M0 170 Q200 160 400 172"/>
${aguaVivaAreia(220, 226, 1.2)}
${g(140, 244, lia("frente"), "scale(0.9)")}
${g(330, 244, vo("abertos"))}
<path d="M290 160 h-14 M290 176 h-20" />
`);
svg(AV + "2.svg", "O guarda-vidas cuidando da perna do menino com uma garrafinha, e Lia e o vô ao lado", `
${mar(110)}
${bandeira(336, 236, `<g transform="translate(361 166) scale(0.35)">${aguaViva(0, 0, 1)}</g>`)}
${g(200, 242, pessoa({ cabelo: "curto", roupa: "bermuda", braco: "frenteEsq", extra: apito }))}
<path d="M150 186 h10 v-16 h-10 Z M152 170 v-6 h6 v6" ${B}/>
${g(130, 242, pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", sorriso: false, extra: `<path d="M-10 -12 l4 -4 M-8 -6 l4 -4" stroke-width="1.5"/>` }))}
${g(60, 242, lia("baixo"), "scale(0.95)")}
${g(286, 242, vo("baixo"), "scale(0.95)")}
<path d="M0 240 H400"/>
`);

// ---------- O beija-flor da janela ----------
const BF = pasta("o-beija-flor-da-janela");
svg(BF + "capa.svg", "Um beija-flor parado no ar, com o bico dentro de uma flor comprida", `
${sol(70, 60)}
<path d="M300 300 Q300 200 290 140 M300 230 Q330 200 340 170"/>
${florTubo(290, 140, -60)}${florTubo(340, 170, -30)}
<path d="M300 250 q-20 -10 -30 -30 q20 0 30 30 Z M300 200 q20 -10 30 -30 q-20 0 -30 30 Z" ${B}/>
${beijaFlor(170, 150, 3, 0, true)}
`, 300);
svg(BF + "1.svg", "O beija-flor parado no ar, com o bico dentro de uma flor vermelha, e Lia olhando pela janela", `
<path d="M20 30 H230 V230 H20 Z" ${B}/><path d="M125 30 V230 M20 130 H230"/>
${g(110, 240, lia("baixo"), "translate(0 0)")}
<path d="M0 238 H240" stroke-width="5"/>
${vasoFlores(320, 236)}
${beijaFlor(262, 150, 1.4, 0, true)}
<path d="M240 240 H400"/>
`);
svg(BF + "2.svg", "O ninho pequenino no galho, com dois filhotes de bico aberto e a mamãe beija-flor chegando", `
<path d="M0 200 Q100 190 200 170 Q280 156 400 120" stroke-width="5"/><path d="M200 170 q20 -30 60 -40 M120 186 q-10 -30 -40 -40"/>
<path d="M260 130 q-14 -14 -30 -8 q12 14 30 8 Z M80 146 q-14 -16 -30 -10 q14 14 30 10 Z" ${B}/>
${ninho(200, 162)}
${beijaFlor(300, 80, 1.5, -10)}
<path d="M260 100 q-20 10 -40 30" stroke-dasharray="3 5"/>
`);

// ---------- O sapo e a rã ----------
const SR = pasta("o-sapo-e-a-ra");
svg(SR + "capa.svg", "Um sapo-cururu sentado na beira do lago, de olhos grandes, com uma rã ao lado", `
${lua(60, 50, 24)}${estrelas([[160, 40], [300, 30], [370, 80]])}
${lago(200, 270, 220, 30)}
${sapo(180, 250, 3)}
${ra(330, 240, 1.4)}
${capim(30, 260)}${capim(370, 270)}
`, 300);
svg(SR + "1.svg", "O sapo-cururu na beira do lago, a rã pulando na água e a perereca grudada na parede, com Lia e o vô de lanterna", `
${lua(370, 34, 16)}
<path d="M270 40 h120 v140 h-120 Z" ${B}/><path d="M300 180 v-40 h30 v40"/>
${perereca(350, 100, 1)}
${lago(170, 214, 90, 18)}
${sapo(110, 200, 0.8)}
${ra(210, 196, 0.9)}<path d="M180 210 q10 -10 22 -6" stroke-dasharray="2 3"/>
${g(40, 244, vo("frente"), "scale(0.85)")}
${g(320, 244, lia("baixo"), "scale(0.9)")}
${lanterna(64, 175, 10)}
<path d="M0 240 H400"/>
`);
svg(SR + "2.svg", "Os girinos no lago virando sapinhos, um com rabo, outro com patinhas, e um sapinho pequeno na pedra", `
${lago(200, 160, 190, 70)}
${girino(90, 140, 0, 2)}${girino(170, 180, 1, 2)}${girino(250, 140, 1, 1.6)}
<path d="M110 140 l20 0 l-6 -4 M130 140 l-6 4 M200 170 l20 -12 l-7 0 M220 158 l-2 7" stroke-width="1.6"/>
<path d="M320 160 q30 -30 60 0 Z" ${B}/>
${sapo(350, 140, 0.6)}
${capim(20, 240)}${capim(370, 240)}
`);

// ================= COMO FUNCIONA =================
// ---------- Os bichinhos dos dentes ----------
const DT = pasta("os-bichinhos-dos-dentes");
svg(DT + "capa.svg", "Um dente grande e feliz segurando uma escova de dentes", `
${dente(190, 250, 2.4)}
${escova(250, 170, -50)}
<path d="M120 60 l-10 -10 M100 90 h-14 M280 60 l10 -10" />
<circle cx="80" cy="200" r="6"/><circle cx="320" cy="210" r="8"/><circle cx="340" cy="180" r="4"/>
`, 300);
svg(DT + "1.svg", "O desenho do dente grande e feliz, com as bactérias em volta e um buraquinho, e Caio olhando assustado", `
<path d="M150 20 h230 v200 h-230 Z" ${B}/>
${dente(265, 190, 1.8, true)}
${bacteria(190, 60)}${bacteria(340, 70)}${bacteria(185, 160)}${bacteria(350, 170)}${bacteria(320, 40, 0.8)}
${g(80, 242, pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", sorriso: false, braco: "baixo", extra: '<circle cx="0" cy="-71" r="2.5"/>' }))}
<path d="M0 240 H400"/>
`);
svg(DT + "2.svg", "Caio escovando os dentes na frente do espelho, cantando, e a tia Rosa segurando o fio dental", `
${espelho(130, 20, 90, 100)}
${g(175, 244, caio("frente"))}
${pia(175, 204, 130)}
${escova(170, 172, 0)}
${nota(240, 80)}${nota(262, 60)}
${g(310, 244, rosa("frenteEsq"))}
<path d="M266 160 q-10 10 0 20" stroke-width="1.3"/>
<path d="M0 240 H400"/>
`);

// ---------- O telefone de latinha ----------
const TL = pasta("o-telefone-de-latinha");
svg(TL + "capa.svg", "Duas latinhas ligadas por um barbante esticado, com ondinhas de som saindo", `
${lata(80, 150, -10, 2.4)}
${lata(320, 150, 10, 2.4)}
<path d="M108 150 L292 150"/>
<path d="M140 130 q6 6 0 12 M160 126 q8 10 0 20 M240 126 q-8 10 0 20 M260 130 q-6 6 0 12" stroke-width="1.6"/>
`, 300);
svg(TL + "1.svg", "Caio no quarto e a tia Rosa na sala, cada um com uma lata, ligados pelo barbante esticado pelo corredor", `
${parede(200)}
${g(90, 242, rosa("frente"))}
${lata(126, 150, -90)}
${g(320, 242, caio("frenteEsq"))}
${lata(292, 172, 90)}
<path d="M142 150 L198 160 M202 160 L276 172"/>
<path d="M0 240 H400"/>
`);
svg(TL + "2.svg", "O caminho do som: a boca da tia, a lata, o barbante tremendo e o ouvido do Caio", `
<circle cx="50" cy="120" r="34" ${B}/><circle cx="40" cy="112" r="2" ${C}/><path d="M66 124 q8 4 0 10 q-6 -4 0 -10"/>
${lata(110, 124, -90, 1.3)}
<path d="M132 124 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0"/>
${lata(296, 124, 90, 1.3)}
<circle cx="360" cy="120" r="30" ${B}/><path d="M350 112 q-8 8 0 16 q6 -4 2 -8"/>
<path d="M80 100 q4 6 0 12 M88 94 q6 10 0 24" stroke-width="1.4"/>
`);

// ---------- Por que as coisas caem ----------
const PC = pasta("por-que-as-coisas-caem");
svg(PC + "capa.svg", "Uma maçã caindo da árvore, com uma seta apontando para baixo", `
${macieira(150, 290, 1.3)}
${maca(300, 110, 1.6)}
<path d="M300 140 V250 l-10 -14 M300 250 l10 -14" stroke-width="3"/>
${chao(290, 0)}
`, 300);
svg(PC + "1.svg", "Isaac Newton embaixo da macieira, com uma maçã caindo perto dele", `
${macieira(140, 240, 1.1)}
${g(205, 240, newton("frente"))}
${maca(240, 120)}<path d="M240 100 V110 M240 134 V150" stroke-dasharray="3 5"/>
${chao(240, 0)}
`);
svg(PC + "2.svg", "A tia Rosa soltando a bolinha e a pena ao mesmo tempo, e Caio agachado olhando qual chega primeiro", `
${g(160, 242, rosa("abertos"))}
<circle cx="120" cy="170" r="6" ${B}/><path d="M120 180 V220" stroke-dasharray="3 5"/>
${pena(210, 150, 1, 25)}<path d="M210 176 q-10 14 0 28" stroke-dasharray="3 5"/>
${g(310, 242, caio("frenteEsq"), "scale(0.85)")}
<path d="M0 240 H400"/>
`);

// ---------- O ímã e a bússola ----------
const IB = pasta("o-ima-e-a-bussola");
svg(IB + "capa.svg", "Uma bússola feita com agulha e rolha boiando na bacia, e a seta do norte", `
${bacia(200, 250, 260)}
${rolhaAgulha(200, 222, -15)}
${setaNorte(340, 120)}
<path d="M120 90 l-6 -10 M200 70 v-12 M280 90 l6 -10" />
`, 300);
svg(IB + "1.svg", "Caio com o ímã de melancia na mão, puxando um clipe, e várias coisas na mesa: colher, caneca, latinha e tampinha", `
${mesa(250, 180, 260)}
${colher(160, 172, 70)}${caneca(220, 180)}${latinha(270, 180)}${tampinha(320, 178)}
${g(80, 242, caio("frente"))}
${imaMelancia(116, 154, 0.8)}${clipe(134, 158, 90)}
<path d="M0 240 H400"/>
`);
svg(IB + "2.svg", "A bacia com água e a rolha boiando com a agulha, apontando para o norte, e Caio e a tia Rosa olhando", `
${mesa(200, 200, 220)}
${bacia(200, 200, 150)}
${rolhaAgulha(200, 184, -10)}
${setaNorte(270, 120)}
${g(60, 242, caio("frente"))}
${g(340, 242, rosa("frenteEsq"))}
<path d="M0 240 H400"/>
`);

// ================= CONVIVÊNCIA =================
// ---------- O jogo que Pedro perdeu ----------
const JP = pasta("o-jogo-que-pedro-perdeu");
svg(JP + "capa.svg", "Pedro e Andrés apertando as mãos em cima do tabuleiro, com o dado e as peças", `
${g(130, 300, pedro("frente"), "scale(1.4)")}
${g(270, 300, andres("frenteEsq"), "scale(1.4)")}
${mesa(200, 236, 320).replace(/V240/g, "V300")}
${tabuleiro(200, 236, 160)}${peca(160, 226)}${peca(230, 222)}
${dado(56, 226, 1.4)}
`, 300);
svg(JP + "1.svg", "Pedro dando um tapa no tabuleiro, com as peças voando, e os colegas assustados na mesa", `
${g(80, 240, joana("baixo"))}
${g(150, 240, pedro("frente", '<path d="M-6 -72 l4 -3 M6 -72 l-4 -3" stroke-width="2"/>'))}
${g(250, 240, andres("baixo"))}
${g(320, 240, kiara("baixo"))}
${mesa(200, 196, 330)}
${tabuleiro(200, 196, 140)}
${peca(150, 140)}${peca(230, 120)}${peca(290, 150)}${dado(110, 130)}
<path d="M140 150 l-8 -8 M232 130 l4 -10 M294 160 l8 -6" stroke-width="1.4"/>
<path d="M0 240 H400"/>
`);
svg(JP + "2.svg", "Pedro comemorando de braços para cima, e os colegas de cara fechada em volta da mesa", `
${g(200, 236, pedro("cima"))}
${g(80, 240, pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", sorriso: false, braco: "cintura" }))}
${g(310, 240, pessoa({ crianca: true, cabelo: "curto", roupa: "calca", sorriso: false, extra: `<path d="M-14 -64 h-6 v26 h6" ${B}/>` }))}
${g(360, 240, pessoa({ crianca: true, cabelo: "crespo", roupa: "vestido", sorriso: false, braco: "cintura" }))}
${mesa(200, 200, 300)}
${tabuleiro(200, 200, 140)}${peca(170, 190)}${peca(240, 188)}
<path d="M170 110 l-10 -6 M230 110 l10 -6 M200 96 v-10" stroke-width="1.6"/>
<path d="M0 240 H400"/>
`);

// ---------- O jeito do Gabriel ----------
const GB = pasta("o-jeito-do-gabriel");
svg(GB + "capa.svg", "Gabriel com os fones grandes nas orelhas, segurando o trenzinho azul de madeira", `
${g(170, 290, gabriel("frente"), "scale(2.2)")}
${trenzinho(290, 170, 1.6)}
<path d="M250 140 l-8 -8 M330 130 l6 -10" stroke-width="1.6"/>
<path d="M0 290 H400"/>
`, 300);
svg(GB + "1.svg", "Gabriel encolhido no chão, com os fones nas orelhas, e Pedro assustado ao lado", `
<path d="M0 240 H400"/>
${g(220, 240, `<path d="M-30 0 Q-34 -40 -10 -50 Q14 -54 26 -30 Q34 -10 30 0 Z" ${B}/><circle cx="-6" cy="-60" r="13" ${B}/>${g(-6, 22, fones.replace(/-80/g, "-82").replace(/-96/g, "-98"))}<path d="M-12 -60 h4 M-2 -60 h4"/><path d="M-12 -40 q-4 10 6 18 M14 -40 q4 10 -4 18"/>`)}
<path d="M190 170 q-8 6 0 12 M260 170 q8 6 0 12" stroke-width="1.6"/>
${g(110, 242, pedro("abertos", '<circle cx="0" cy="-71" r="2.5"/>'))}
${trenzinho(300, 236, 0.8)}
`);
svg(GB + "2.svg", "O Gabriel com o trenzinho na mão, contando sobre trens, e a turma em volta ouvindo", `
${g(200, 244, gabriel("frente"))}
${trenzinho(246, 172, 0.7)}
${g(80, 244, pedro("baixo"), "scale(0.9)")}
${g(130, 244, joana("baixo"), "scale(0.9)")}
${g(290, 244, kiara("baixo"), "scale(0.9)")}
${g(350, 244, miguel("rodas"), "scale(0.9)")}
<path d="M230 120 q20 -20 50 -10 q20 -20 40 0 q14 10 -6 20 h-70 q-20 -4 -14 -10 Z" ${B}/>${trenzinho(282, 116, 0.5)}
<path d="M0 242 H400"/>
`);

// ---------- A bisa que esquecia ----------
const BS = pasta("a-bisa-que-esquecia");
svg(BS + "capa.svg", "A bisa Lurdes, de coque branco e óculos, abraçando a Joana", `
${g(160, 290, bisa("frente"), "scale(1.6)")}
${g(270, 290, joana("frenteEsq"), "scale(1.6)")}
<path d="M215 120 q-6 -8 0 -12 q6 4 0 12 Z M215 120 q6 -8 12 -4 q-2 6 -12 4" ${B}/>
<path d="M0 290 H400"/>
`, 300);
svg(BS + "1.svg", "Joana chorando atrás do pé de limão, no quintal da casa da bisa", `
${casinha(70, 240, 1)}
${limoeiro(250, 240, 1.3)}
${g(310, 242, pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", sorriso: false, braco: '<path d="M-10 -60 Q-18 -70 -7 -78 M10 -60 Q18 -70 7 -78"/><circle cx="-7" cy="-79" r="3.5" fill="#FFFFFF"/><circle cx="7" cy="-79" r="3.5" fill="#FFFFFF"/>', extra: '<path d="M-5 -72 l-1 6 M5 -72 l1 6" stroke-width="1.4"/>' }))}
${chao(240, 0)}
`);
svg(BS + "2.svg", "A bisa Lurdes e Joana sentadas no sofá, olhando o álbum de fotos e cantando juntas", `
${sofa(200, 240, 220)}
${g(165, 262, bisa("frente"))}
${g(240, 250, joana("frenteEsq"))}
<path d="M92 218 h216 v44 h-216 Z" fill="#FFFFFF"/><path d="M92 218 h216"/>
${album(204, 214)}
${nota(120, 80)}${nota(290, 70)}${nota(320, 100)}
<path d="M0 240 H400"/>
`);

// ---------- A praça de todos ----------
const PR = pasta("a-praca-de-todos");
svg(PR + "capa.svg", "Ana voando no balanço vermelho consertado, na praça limpa", `
${sol(350, 50)}
${balanco(190, 286)}
${g(190, 254, ana("cima"), "scale(1.1)")}
${arvore(340, 286, 1.2)}${flor(60, 286, 1.3)}
<path d="M0 286 H400"/>
`, 300);
svg(PR + "1.svg", "A praça suja, com lixo no chão, bancos riscados e o balanço vermelho quebrado, e Ana olhando triste", `
${balanco(300, 240, true)}
${banco(150, 240, 110, true)}
${lixoChao([[60, 238], [100, 236], [210, 238], [240, 236], [350, 238], [380, 236]])}
${g(40, 242, pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido", sorriso: false }))}
<path d="M0 240 H400"/>
`);
svg(PR + "2.svg", "Os vizinhos limpando a praça juntos, crianças catando lixo, seu Antônio consertando o balanço e as lixeiras coloridas", `
${balanco(360, 240)}
${g(300, 242, antonio("frente", capacete.replace("-122", "-128").replace("-142", "-146").replace("-142", "-146")))}
${g(40, 242, mae("frente"))}${vassoura(78, 220, 15)}
${g(110, 242, ana("baixo"))}
${lixeiras(145, 240)}
<path d="M0 240 H400"/>
`);
console.log("ok");
