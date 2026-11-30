// Gerador dos SVGs do quinto lote de contos educativos (bichos, ciência, convivência).
// Uso: node desenhos/educativos5.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, arvore, pessoa, chao, flor, lua, estrela, estrelas, casinha, cabeloDe } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const esc = (s) => (s !== 1 ? `scale(${s})` : "");
const SOMBRA = 'fill="currentColor" fill-opacity="0.3" stroke="none"';

// ---------- Personagens fixos (os mesmos dos outros lotes) ----------
const bigode = `<path d="M-8 -105 q4 -3 8 0 q4 -3 8 0"/>`;
const lia = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco, extra });
const vo = (braco = "baixo", extra = "") => pessoa({ cabelo: "careca", oculos: true, sorriso: false, roupa: "calca", braco, extra: bigode + extra });
const caio = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco, extra });
const rosa = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", oculos: true, roupa: "calca", braco, extra });
const pedro = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco, extra });
const joana = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", braco, extra });
const kiara = (braco = "baixo") => pessoa({ crianca: true, cabelo: "crespo", roupa: "vestido", braco });
const clara = (braco = "baixo", extra = "") => pessoa({ cabelo: "coque", roupa: "vestido", braco, extra });
const fones = `<path d="M-14 -80 Q-14 -96 0 -96 Q14 -96 14 -80" stroke-width="3"/><rect x="-18" y="-84" width="7" height="12" rx="3" ${B}/><rect x="11" y="-84" width="7" height="12" rx="3" ${B}/>`;
const gabriel = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "curto", roupa: "bermuda", braco, extra: fones + extra });
const ana = (braco = "baixo", extra = "") => pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido", braco, extra });
const mae = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", roupa: "calca", braco, extra });
const paiPedro = (braco = "baixo", extra = "") => pessoa({ cabelo: "curto", roupa: "calca", braco, extra });
// Lara: cabelo cacheado, óculos escuros e bengala branca na mão esquerda.
const oculosEscuros = `<path d="M-9 -80 h6 v4 h-6 Z M3 -80 h6 v4 h-6 Z M-3 -78 h6" fill="currentColor"/>`;
const lara = (braco = "baixo", bengala = true) => pessoa({ crianca: true, cabelo: "cacheado", roupa: "vestido", braco, extra: oculosEscuros + (bengala ? `<path d="M-18 -28 L-34 0" stroke-width="2.4"/>` : "") });
// Amira: cabelo comprido e vestido bordado.
const amira = (braco = "baixo", bordado = false) => pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", braco, extra: bordado ? `<path d="M-10 -20 q5 -4 10 0 q5 -4 10 0 M-12 -10 q6 -4 12 0 q6 -4 12 0 M-4 -60 l4 6 l4 -6" stroke-width="1.3"/>` : "" });
const miguel = (braco = "rodas") => {
  const corpo = `<path d="M-6 -36 L-4 -70 L14 -70 L16 -36 Z" ${B}/>`;
  const pernas = `<path d="M0 -38 H30 V-6 M14 -38 H34 V-8"/><path d="M28 -6 h10 M32 -8 h10"/>`;
  const cabeca = `<circle cx="6" cy="-84" r="12" ${B}/>${g(6, 0, cabeloDe("cacheado", 12, -84))}<circle cx="11" cy="-85" r="3.6"/><circle cx="12" cy="-85" r="1.4" ${C}/><path d="M8 -78 q4 3 7 0"/>`;
  const bracos = braco === "cima" ? `<path d="M12 -66 Q24 -76 26 -96"/><circle cx="26" cy="-99" r="3.5" ${B}/>` : `<path d="M10 -66 Q16 -50 6 -34"/><circle cx="6" cy="-32" r="3.5" ${B}/>`;
  const cadeira = `<path d="M-14 -80 V-36 H34 M-14 -80 h-8 M30 -36 V-10"/><circle cx="0" cy="-26" r="26" ${B}/><circle cx="0" cy="-26" r="20"/><circle cx="0" cy="-26" r="3" ${C}/><circle cx="34" cy="-6" r="6" ${B}/>`;
  return `${cadeira}${pernas}${corpo}${bracos}${cabeca}`;
};
// Pessoa deitada de costas (vista de lado), cabeça à esquerda, no chão y=0.
const deitado = (crianca = false, cabelo = "curto") => {
  const L = crianca ? 70 : 96, r = crianca ? 11 : 13;
  const cab = cabelo === "comprido" ? `<path d="M${-r - 2} ${-r + 2} q-10 4 -12 12" />` : cabelo === "espetado" ? `<path d="M${-r} ${-r + 2} l-6 -4 l2 6 l-6 0 l4 4" />` : "";
  return `<path d="M${r} -10 h${L * 0.55} v10 h${-L * 0.55} Z" ${B}/><path d="M${r + L * 0.55} -6 h${L * 0.45} M${r + L * 0.55} -2 h${L * 0.45}"/><circle cx="0" cy="${-r}" r="${r}" ${B}/>${cab}<circle cx="-3" cy="${-r - 4}" r="1.3" ${C}/><path d="M2 ${-r - 2} q3 3 0 6"/><path d="M${r + 6} -10 l10 -10 M${r + 14} -10 l12 -6"/>`;
};

// ---------- Bichos e objetos ----------
// Coruja-buraqueira de frente, pés em (0,0).
const coruja = (olhando = 0) =>
  `<path d="M-6 0 V-16 M6 0 V-16 M-10 0 h8 M2 0 h8"/><path d="M-16 -16 Q-22 -50 0 -54 Q22 -50 16 -16 Q0 -10 -16 -16 Z" ${B}/>` +
  `<path d="M-10 -30 l3 3 M2 -34 l3 3 M-4 -24 l3 3 M8 -26 l3 3" stroke-width="1.2"/>` +
  `<circle cx="0" cy="-62" r="16" ${B}/><circle cx="-7" cy="-64" r="6" ${B}/><circle cx="7" cy="-64" r="6" ${B}/><circle cx="${-7 + olhando}" cy="-64" r="2.6" ${C}/><circle cx="${7 + olhando}" cy="-64" r="2.6" ${C}/><path d="M-2 -58 l2 4 l2 -4 Z" fill="currentColor"/><path d="M-12 -74 q12 -6 24 0" stroke-width="1.3"/>`;
const corujaVoando = (x, y, s = 1) => g(x, y, `<path d="M0 0 Q-20 -24 -60 -18 Q-40 -10 -36 0 Q-24 -6 -14 6 Z M0 0 Q20 -24 60 -18 Q40 -10 36 0 Q24 -6 14 6 Z" ${B}/><path d="M-50 -16 l-4 6 M-40 -14 l-3 6 M50 -16 l4 6 M40 -14 l3 6" stroke-width="1.2"/><ellipse cx="0" cy="4" rx="10" ry="14" ${B}/><circle cx="0" cy="-12" r="10" ${B}/><circle cx="-4" cy="-13" r="3.4" ${B}/><circle cx="4" cy="-13" r="3.4" ${B}/><circle cx="-4" cy="-13" r="1.4" ${C}/><circle cx="4" cy="-13" r="1.4" ${C}/>`, esc(s));
const cerca = (x1, x2, y, passo = 70) => { let s = `<path d="M${x1} ${y - 50} H${x2} M${x1} ${y - 30} H${x2}" stroke-width="1.3"/>`; for (let x = x1; x <= x2; x += passo) s += `<path d="M${x - 5} ${y} V${y - 62} h10 V${y} Z" ${B}/>`; return s; };
const buraco = (x, y, w = 40) => `<path d="M${x - w / 2} ${y} q${w / 2} -18 ${w} 0 Z" fill="currentColor" fill-opacity="0.85"/><path d="M${x - w / 2 - 14} ${y} q${w / 2 + 14} -30 ${w + 28} 0"/>`;
const capim = (x, y) => `<path d="M${x} ${y} q-2 -16 -8 -24 M${x + 4} ${y} q0 -18 4 -28 M${x + 8} ${y} q4 -12 10 -18"/>`;
// Preguiça andando no chão (de lado, para a direita), braços esticados.
const preguicaChao = (x, y, s = 1) => g(x, y, `<path d="M-22 -12 Q-30 -2 -26 0 M-6 -14 Q4 -2 16 0 M18 -22 Q36 -14 44 -2" stroke-width="3"/><path d="M14 0 l4 -3 M16 0 l5 -1 M42 -2 l4 -3 M44 -2 l5 0 M-26 0 l-4 -2 M-26 0 l-5 1" stroke-width="1.5"/><ellipse cx="-4" cy="-24" rx="28" ry="15" ${B}/><path d="M-26 -30 q4 -6 8 0 M-12 -36 q4 -6 8 0 M2 -36 q4 -6 8 0" stroke-width="1.2"/>${preguicaRosto(26, -30)}`, esc(s));
const preguicaRosto = (x, y) => `<circle cx="${x}" cy="${y}" r="12" ${B}/><path d="M${x - 10} ${y - 2} q4 -6 8 -2 q4 -4 8 2 q-4 4 -8 2 q-4 4 -8 -2 Z" fill="currentColor" fill-opacity="0.35"/><circle cx="${x - 5}" cy="${y - 2}" r="1.4" ${C}/><circle cx="${x + 4}" cy="${y - 2}" r="1.4" ${C}/><path d="M${x - 3} ${y + 5} q3 3 6 0"/>`;
// Preguiça pendurada num galho (galho em y=0).
const preguicaPendurada = (x, y, s = 1) => g(x, y, `<path d="M-30 6 Q-26 0 -22 2 M30 6 Q26 0 22 2 M-28 0 l-2 -6 M28 0 l2 -6" stroke-width="2"/><path d="M-26 4 Q-20 34 0 40 Q20 34 26 4" stroke-width="3"/><ellipse cx="0" cy="34" rx="22" ry="14" ${B}/>${preguicaRosto(0, 52)}`, esc(s));
const caminhonete = (x, y, s = 1) => g(x, y, `<path d="M-70 -14 V-40 H0 L20 -64 H50 L62 -40 H74 V-14 Z" ${B}/><path d="M24 -60 h24 l8 18 h-40 Z" stroke-width="1.5"/><circle cx="-40" cy="-12" r="14" ${B}/><circle cx="46" cy="-12" r="14" ${B}/><circle cx="-40" cy="-12" r="5"/><circle cx="46" cy="-12" r="5"/><path d="M72 -34 h6 v6 h-6 Z" ${B}/>`, esc(s));
const estrada = (y) => `<path d="M0 ${y} H400 M0 ${y + 20} H400"/><path d="M10 ${y + 10} h30 M70 ${y + 10} h30 M130 ${y + 10} h30 M190 ${y + 10} h30 M250 ${y + 10} h30 M310 ${y + 10} h30 M370 ${y + 10} h30" stroke-width="1.5"/>`;
const embauba = (x, y, s = 1) => g(x, y, `<path d="M-4 0 V-150 M4 0 V-150 M-4 -60 h8 M-4 -100 h8" /><path d="M0 -150 q-30 -6 -50 10 M0 -150 q30 -6 50 10 M0 -150 q-10 -24 -30 -30 M0 -150 q10 -24 30 -30 M0 -120 q-30 0 -46 14 M0 -120 q30 0 46 14"/>` + [[-50, -140], [50, -140], [-30, -180], [30, -180], [-46, -106], [46, -106]].map(([a, b]) => `<path d="M${a} ${b} l-8 -8 l8 -6 l8 6 Z" ${B} stroke-width="1.5"/>`).join(""), esc(s));
// Tatu-galinha de lado, para a direita.
const tatu = (x, y, s = 1) => g(x, y, `<path d="M-30 -12 q-20 4 -30 0" stroke-width="3"/><path d="M-18 -6 v6 M-6 -6 v6 M12 -6 v6 M22 -6 v6 M12 0 l4 0 M22 0 l4 0"/><path d="M-32 -8 Q-34 -40 0 -42 Q30 -40 30 -8 Z" ${B}/><path d="M-16 -40 V-8 M-8 -42 V-8 M0 -42 V-8 M8 -42 V-8 M16 -40 V-8" stroke-width="1.3"/><path d="M28 -18 Q36 -26 44 -22 L58 -14 Q46 -8 30 -10 Z" ${B}/><path d="M34 -24 l-2 -10 l6 6" ${B}/><circle cx="42" cy="-18" r="1.4" ${C}/>`, esc(s));
const tatuBola = (x, y, r = 30) => `<circle cx="${x}" cy="${y - r}" r="${r}" ${B}/><path d="M${x - r * 0.9} ${y - r * 1.4} Q${x} ${y - r * 0.6} ${x + r * 0.9} ${y - r * 1.4} M${x - r} ${y - r} Q${x} ${y - r * 0.2} ${x + r} ${y - r} M${x - r * 0.8} ${y - r * 0.4} Q${x} ${y + r * 0.1} ${x + r * 0.8} ${y - r * 0.4}" stroke-width="1.5"/><path d="M${x - r * 0.3} ${y - r * 1.9} l${r * 0.15} ${-r * 0.2} l${r * 0.15} ${r * 0.2}" stroke-width="1.5"/>`;
const toca = (x, y, w = 50) => `<path d="M${x - w / 2 - 24} ${y} q${w / 2 + 24} -50 ${w + 48} 0" ${B}/><path d="M${x - w / 2} ${y} q${w / 2} -40 ${w} 0 Z" fill="currentColor" fill-opacity="0.85"/><path d="M${x - w / 2 - 40} ${y} q20 -14 40 -6 M${x + w / 2 + 6} ${y - 4} q20 -10 40 4" stroke-width="1.5"/>`;
// Lacraia vista de cima, cabeça para a direita.
const lacraia = (x, y, s = 1, ang = 0) => {
  let corpo = "";
  for (let i = 0; i < 9; i++) { const cx = -40 + i * 9; corpo += `<path d="M${cx} -4 l-3 -10 M${cx} 4 l-3 10" stroke-width="1.4"/><rect x="${cx - 4}" y="-5" width="9" height="10" rx="2" ${B}/>`; }
  return g(x, y, `${corpo}<ellipse cx="44" cy="0" rx="7" ry="6" ${B}/><path d="M50 -3 q8 -8 14 -6 M50 3 q8 8 14 6 M48 -4 l6 2 M48 4 l6 -2" stroke-width="1.5"/><path d="M-44 -2 l-10 -6 M-44 2 l-10 6" stroke-width="1.4"/>`, `rotate(${ang})${s !== 1 ? ` scale(${s})` : ""}`);
};
const gongolo = (x, y, s = 1) => g(x, y, `<path d="M0 0 m-20 0 a20 20 0 1 0 40 0 a16 16 0 1 0 -32 0 a12 12 0 1 0 24 0 a8 8 0 1 0 -16 0" stroke-width="7"/><path d="M0 0 m-20 0 a20 20 0 1 0 40 0 a16 16 0 1 0 -32 0 a12 12 0 1 0 24 0 a8 8 0 1 0 -16 0" stroke-width="3" stroke="#FFFFFF"/>`, esc(s));
const vasoBarro = (x, y, s = 1) => g(x, y, `<path d="M-24 -50 h48 l-6 50 h-36 Z" ${B}/><path d="M-28 -50 h56 v-8 h-56 Z" ${B}/><path d="M-10 -58 q-10 -30 -20 -34 M0 -58 v-40 M10 -58 q10 -30 22 -32"/>`, esc(s));
const luva = `<circle cx="0" cy="0" r="0"/>`;
// Céu e luz.
const copoLeite = (x, y) => `<path d="M${x - 26} ${y - 90} l6 90 h40 l6 -90" ${B}/><path d="M${x - 24} ${y - 70} q12 -6 24 0 q12 6 24 0"/><path d="M${x - 24} ${y - 70} l4 70 h40 l4 -70" fill="currentColor" fill-opacity="0.15" stroke="none"/>`;
const lanterna = (x, y, ang = 0, feixe = true) => g(x, y, `<path d="M0 -6 h22 v12 h-22 Z" ${B}/><path d="M22 -9 h7 v18 h-7 Z" ${B}/>${feixe ? `<path d="M29 -9 L90 -26 M29 9 L90 26" stroke-dasharray="3 5"/>` : ""}`, `rotate(${ang})`);
// Germes e soldadinhos.
const germe = (x, y, s = 1) => g(x, y, `<circle r="9" ${B}/><path d="M-9 0 h-5 M9 0 h5 M0 -9 v-5 M0 9 v5 M-6 -6 l-4 -4 M6 6 l4 4 M6 -6 l4 -4 M-6 6 l-4 4" stroke-width="1.4"/><path d="M-4 -3 l3 1 M4 -3 l-3 1" stroke-width="1.2"/><path d="M-3 4 q3 -3 6 0" stroke-width="1.2"/>`, esc(s));
const soldadinho = (x, y, s = 1) => g(x, y, `<circle cx="0" cy="-8" r="7" ${B}/><circle cx="-2.5" cy="-9" r="1" ${C}/><circle cx="2.5" cy="-9" r="1" ${C}/><path d="M-6 -14 h12 v-4 h-12 Z" ${B}/><path d="M-6 -1 h12 v16 h-12 Z" ${B}/><path d="M6 2 q10 0 10 8 q0 8 -10 8 Z" ${B}/>`, esc(s));
const seringa = (x, y, ang = 0) => g(x, y, `<path d="M0 0 h30 v8 h-30 Z" ${B}/><path d="M30 4 h12 M-8 4 h8 M-8 0 v8" stroke-width="1.6"/>`, `rotate(${ang})`);
const carteirinha = (x, y) => `<path d="M${x} ${y} h40 v28 h-40 Z" ${B}/><path d="M${x + 4} ${y + 6} h14 M${x + 4} ${y + 12} h14 M${x + 4} ${y + 18} h14"/><circle cx="${x + 30}" cy="${y + 10}" r="5" stroke-width="1.2"/><circle cx="${x + 30}" cy="${y + 21}" r="4" stroke-width="1.2"/>`;
const enfermeira = (braco = "frenteEsq") => pessoa({ cabelo: "coque", roupa: "vestido", braco, extra: `<path d="M-6 -134 h12 v-6 h-12 Z M-2 -138 h4" stroke-width="1.3"/>` });
const brilhos = (pts) => pts.map(([x, y], i) => estrela(x, y, i % 2 ? 3 : 4)).join("");
const pratoAgua = (x, y, w = 180) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 6}" ${B}/><ellipse cx="${x}" cy="${y}" rx="${w / 2 - 14}" ry="${w / 6 - 6}"/>`;
const pimentas = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" ${C}/>`).join("");
const torneira = (x, y) => `<path d="M${x} ${y} h30 v-10 h-20 v-14 h-10 Z" ${B}/><path d="M${x + 26} ${y + 4} q2 10 0 20 M${x + 22} ${y + 6} q2 8 0 16" stroke-dasharray="2 3"/>`;
// Coração.
const coracao = (x, y, s = 1) => g(x, y, `<path d="M0 12 C-30 -8 -24 -30 -8 -28 C-2 -27 0 -22 0 -18 C0 -22 2 -27 8 -28 C24 -30 30 -8 0 12 Z" ${B}/>`, esc(s));
const funilMangueira = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} q${(x2 - x1) / 2} 60 ${x2 - x1} ${y2 - y1}" stroke-width="3"/><path d="M${x1 - 10} ${y1 - 8} l20 0 l-6 10 h-8 Z" ${B}/>`;
const corda = (x, y, w = 60) => `<path d="M${x - w / 2} ${y - 60} Q${x} ${y + 30} ${x + w / 2} ${y - 60}" stroke-width="1.6"/>`;
// Telas e casa.
const tablet = (x, y, ang = 0) => g(x, y, `<rect x="-14" y="-10" width="28" height="20" rx="3" ${B}/><rect x="-10" y="-7" width="20" height="14" stroke-width="1"/>`, `rotate(${ang})`);
const sofa = (x, y, w = 200) => `<path d="M${x - w / 2} ${y} v-56 q0 -10 10 -10 h${w - 20} q10 0 10 10 v56" ${B}/><path d="M${x - w / 2 - 10} ${y} v-34 h22 v34 M${x + w / 2 + 10} ${y} v-34 h-22 v34" ${B}/><path d="M${x - w / 2 + 12} ${y - 22} h${w - 24}"/>`;
const janela = (x, y, w = 80, h = 70) => `<path d="M${x} ${y} h${w} v${h} h${-w} Z" ${B}/><path d="M${x + w / 2} ${y} v${h} M${x} ${y + h / 2} h${w}"/>`;
const bicicleta = (x, y, s = 1) => g(x, y, `<circle cx="-24" cy="-14" r="14" ${B}/><circle cx="24" cy="-14" r="14" ${B}/><path d="M-24 -14 L-6 -36 L18 -36 L24 -14 M-6 -36 L0 -14 L18 -36 M-24 -14 L0 -14 M18 -36 l4 -10 h8 M-6 -36 l-4 -6 h-8"/>`, esc(s));
const pessoaPedalando = (svgPessoa) => svgPessoa;
// Escola.
const portaoEscola = (x, y, w = 130) => `<path d="M${x} ${y} V${y - 110} M${x + w} ${y} V${y - 110}" stroke-width="5"/><path d="M${x - 6} ${y - 116} h${w + 12} v-20 h${-w - 12} Z" ${B}/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${x + 10 + i * 22} ${y} V${y - 50}" stroke-width="1.5"/>`).join("") + `<path d="M${x} ${y - 50} h${w}" stroke-width="1.5"/>`;
const abacaxi = (x, y, s = 1) => g(x, y, `<ellipse cx="0" cy="0" rx="14" ry="20" ${B}/><path d="M-10 -10 l20 20 M-12 4 l14 14 M-4 -18 l16 16 M10 -10 l-20 20 M12 4 l-14 14 M4 -18 l-16 16" stroke-width="1"/><path d="M0 -20 l-10 -16 l8 6 l2 -12 l3 12 l8 -6 Z" ${B}/>`, esc(s));
const asas = (x, y) => `<path d="M${x - 14} ${y - 6} q-16 -14 -26 -4 q10 2 26 10 M${x + 14} ${y - 6} q16 -14 26 -4 q-10 2 -26 10" ${B}/>`;
const mesa = (x, y, w) => `<path d="M${x - w / 2} ${y} h${w} v8 h${-w} Z" ${B}/><path d="M${x - w / 2 + 10} ${y + 8} V240 M${x + w / 2 - 10} ${y + 8} V240"/>`;
const pratoMesa = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="4" ${B}/>`;
const livroBraille = (x, y, s = 1) => g(x, y, `<path d="M0 0 L-40 -10 V-44 L0 -34 Z M0 0 L40 -10 V-44 L0 -34 Z" ${B}/>` + [-34, -26, -18].map((yy) => [-32, -26, -18, -12, 10, 16, 24, 30].map((xx, i) => `<circle cx="${xx}" cy="${yy + (xx < 0 ? -xx * 0.24 : xx * -0.24) + 4}" r="1.3" ${(i + yy) % 3 ? C : 'fill="none"'}/>`).join("")).join(""), esc(s));
const caixaBiscoitos = (x, y, s = 1) => g(x, y, `<path d="M-40 0 h80 v-24 h-80 Z" ${B}/><path d="M-40 -24 l10 -10 h60 l10 10" ${B}/>` + [-26, -9, 8, 25].map((xx) => `<circle cx="${xx}" cy="-30" r="7" ${B}/><path d="M${xx - 3} -32 l3 3 l3 -3" stroke-width="1"/>`).join(""), esc(s));
const luaEstrela = (x, y, s = 1) => g(x, y, `${lua(0, 0, 14)}${estrela(16, -6, 5)}`, esc(s));
const varal = (x1, x2, y) => `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + 14} ${x2} ${y}"/>`;
const bandeirola = (x, y) => `<path d="M${x - 8} ${y} l8 14 l8 -14 Z" ${B}/>`;

// ================= BICHOS DE VERDADE =================
// ---------- A coruja do mourão ----------
const CO = pasta("a-coruja-do-mourao");
svg(CO + "capa.svg", "Uma coruja-buraqueira de olhos amarelos enormes, em cima de um mourão de cerca", `
${sol(70, 60, 18)}
<path d="M190 300 V200 h28 V300 Z" ${B}/><path d="M0 230 H190 M218 230 H400 M0 260 H190 M218 260 H400" stroke-width="1.5"/>
${g(204, 202, coruja(), "scale(2.3)")}
${capim(30, 300)}${capim(330, 300)}
`, 300);
svg(CO + "1.svg", "A corujinha de olhos amarelos em cima do mourão da cerca, e Lia olhando de perto da porteira", `
${sol(370, 34, 14)}
${cerca(120, 400, 240)}
${g(260, 178, coruja(-3), "scale(0.9)")}
${buraco(300, 240, 26)}
${g(60, 242, lia("frente"))}
<path d="M0 240 H400"/>
`);
svg(CO + "2.svg", "A coruja voando baixinho, de asas abertas, sobre o capim, e o vô e Lia olhando", `
${sol(360, 40, 16)}
${corujaVoando(230, 110, 1.4)}
<path d="M150 130 q-30 10 -60 0" stroke-dasharray="3 6"/>
${capim(150, 240)}${capim(200, 240)}${capim(250, 240)}${capim(300, 240)}${capim(350, 240)}
${g(50, 242, vo("frente"), "scale(0.9)")}
${g(100, 242, lia("cima"), "scale(0.9)")}
<path d="M0 240 H400"/>
`);

// ---------- O bicho-preguiça ----------
const PR = pasta("o-bicho-preguica");
svg(PR + "capa.svg", "Um bicho-preguiça pendurado num galho, de olhos fechados, sorrindo", `
<path d="M0 80 Q200 60 400 90" stroke-width="7"/><path d="M290 76 q20 -30 50 -40 M90 72 q-10 -30 -40 -40"/>
<path d="M330 40 l-10 -10 l10 -6 l10 6 Z M60 36 l-10 -10 l10 -6 l10 6 Z" ${B}/>
${preguicaPendurada(200, 72, 2.6).replace(/<circle cx="(-?\d+(\.\d+)?)" cy="50" r="1.4" fill="currentColor"\/>/g, '<path d="M$1 50 h-3"/>')}
`, 300);
svg(PR + "1.svg", "A caminhonete parada na estradinha, e o bicho-preguiça atravessando devagarinho na frente dela", `
${sol(350, 40, 16)}
${estrada(210)}
${caminhonete(110, 220, 1)}
${preguicaChao(270, 222, 1)}
${arvore(380, 200, 0.7)}
<path d="M200 168 l-8 -8 M210 164 l-2 -10" stroke-width="1.4"/>
`);
svg(PR + "2.svg", "A preguiça subindo pelo tronco da árvore, com as garras compridas, e Lia acenando", `
${embauba(250, 240, 1.2)}
${g(250, 140, `<ellipse cx="0" cy="0" rx="14" ry="24" ${B}/><path d="M-12 -14 q-10 -6 -6 -18 M12 -14 q10 -6 6 -18 M-12 16 q-10 4 -8 14 M12 16 q10 4 8 14" stroke-width="3"/>${preguicaRosto(0, -28)}`)}
${g(110, 242, lia("acenando"))}
${g(50, 242, vo("baixo"), "scale(0.95)")}
<path d="M0 240 H400"/>
`);

// ---------- O tatu que vira bola ----------
const TA = pasta("o-tatu-que-vira-bola");
svg(TA + "capa.svg", "Um tatu-bola enrolado como uma bola, ao lado de um tatu aberto", `
${sol(340, 60, 18)}
${tatuBola(130, 260, 60)}
${tatu(290, 260, 1.8)}
<path d="M0 262 H400"/>
${capim(20, 262)}${capim(370, 262)}
`, 300);
svg(TA + "1.svg", "Lia e o vô olhando a toca redonda do tatu, com o monte de terra fofa na frente", `
${sol(360, 36)}
<path d="M200 240 Q260 150 400 140"/>
${toca(300, 240, 44)}
${g(90, 242, vo("frenteEsq"))}
${g(160, 242, lia("frente"))}
<path d="M0 240 H400"/>
`);
svg(TA + "2.svg", "O tatu-bola enrolado como uma bola, ao lado do tatu-galinha aberto, com a armadura de placas", `
${lua(60, 40, 18)}${estrelas([[160, 30], [340, 50]])}
${tatuBola(120, 230, 36)}
${tatu(270, 230, 1.5)}
<path d="M0 230 H400"/>
`);

// ---------- A lacraia e o gongolo ----------
const LC = pasta("a-lacraia-e-o-gongolo");
svg(LC + "capa.svg", "Uma lacraia comprida vista de cima, e um gongolo enrolado em espiral", `
${lacraia(170, 120, 2.4, -10)}
${gongolo(290, 230, 1.6)}
`, 300);
svg(LC + "1.svg", "Lia de luvas segurando o vaso levantado, e os dois bichos compridos na terra embaixo dele", `
<path d="M0 240 H400"/>
<ellipse cx="250" cy="236" rx="80" ry="10" fill="currentColor" fill-opacity="0.15" stroke="none"/>
${lacraia(220, 232, 0.7, 10)}
${gongolo(310, 228, 0.6)}
${g(160, 242, lia("frente", '<circle cx="28" cy="-52" r="6" fill="#FFFFFF"/>'))}
${vasoBarro(200, 180, 0.9)}
${vasoBarro(370, 240, 0.8)}
`);
svg(LC + "2.svg", "A lacraia achatada com as presas na cabeça, e o gongolo enrolado em espiral, lado a lado", `
${lacraia(120, 110, 1.8, 0)}
${gongolo(300, 120, 1.4)}
<path d="M0 220 H400"/>
<path d="M60 200 q20 -10 40 0 M280 200 q20 -10 40 0" stroke-width="1.4"/>
`);

// ================= COMO FUNCIONA =================
// ---------- Por que o céu é azul ----------
const CE = pasta("por-que-o-ceu-e-azul");
svg(CE + "capa.svg", "O céu com o sol alto de um lado e o pôr do sol do outro, sobre o horizonte", `
${sol(110, 80, 26)}
${nuvem(270, 70, 1.3)}
<path d="M0 230 H400"/>
<path d="M300 230 a40 40 0 0 1 80 0" ${B}/>
<path d="M290 200 l-10 -6 M340 176 v-12 M390 200 l10 -6" stroke-width="1.6"/>
<path d="M0 250 q50 -6 100 0 q50 6 100 0 q50 -6 100 0 q50 6 100 0"/>
`, 300);
svg(CE + "1.svg", "Caio e a tia Rosa deitados na grama do quintal, olhando o céu azul com nuvens", `
${sol(350, 40, 16)}
${nuvem(120, 70, 1.3)}${nuvem(260, 100, 1)}
${g(70, 230, deitado(false, "comprido"))}
${g(210, 230, deitado(true, "espetado"))}
<path d="M0 232 H400"/>
${capim(20, 232)}${capim(330, 232)}
`);
svg(CE + "2.svg", "O copo de água com leite iluminado pela lanterna: azulado visto de lado e alaranjado visto de frente", `
${mesa(200, 200, 300)}
${copoLeite(200, 200)}
${lanterna(80, 150, 0)}
<path d="M240 140 l30 0 M240 150 l40 4 M240 160 l30 8" stroke-dasharray="2 4"/>
${g(330, 200, `<circle cx="0" cy="-40" r="10" ${B}/><circle cx="-3" cy="-41" r="1.3" fill="currentColor"/>`)}
<path d="M200 60 v20 M180 70 l8 10 M220 70 l-8 10" stroke-width="1.4"/>
`);

// ---------- A vacina e os soldadinhos ----------
const VA = pasta("a-vacina-e-os-soldadinhos");
svg(VA + "capa.svg", "Soldadinhos de escudo protegendo contra germes com cara de bravo", `
${soldadinho(130, 180, 3)}${soldadinho(230, 200, 2.4)}
${germe(330, 100, 2.2)}${germe(300, 220, 1.6)}${germe(60, 70, 1.4)}
`, 300);
svg(VA + "1.svg", "O desenho do corpo do menino, com os soldadinhos de escudo e os germes com cara de bravo", `
<path d="M90 20 h220 v210 h-220 Z" ${B}/>
${g(200, 220, `<circle cx="0" cy="-160" r="20" ${B}/><path d="M-30 -136 h60 l10 70 h-20 l-4 60 h-12 l-4 -50 l-4 50 h-12 l-4 -60 h-20 Z" ${B}/>`)}
${soldadinho(180, 120, 0.9)}${soldadinho(214, 150, 0.9)}${soldadinho(196, 186, 0.8)}
${germe(270, 80, 0.9)}${germe(130, 140, 0.9)}${germe(280, 180, 0.8)}
`);
svg(VA + "2.svg", "Caio no posto de saúde segurando a mão da tia Rosa, e a enfermeira com a carteira de vacinação", `
<path d="M0 60 H400" stroke-width="1"/><path d="M30 60 v-30 h60 v30 M45 45 h30 M60 30 v30" stroke-width="1.5"/>
${g(110, 242, rosa("frente"))}
${g(170, 242, caio("frenteEsq"))}
${g(290, 242, enfermeira("frenteEsq"))}
${carteirinha(220, 140)}
<path d="M0 240 H400"/>
`);

// ---------- A pimenta que fugiu do sabão ----------
const PS = pasta("a-pimenta-que-fugiu-do-sabao");
svg(PS + "capa.svg", "Um prato de água com pimenta fugindo para a beirada e um dedo com sabão no meio", `
${pratoAgua(200, 200, 300)}
${pimentas([[80, 200], [90, 186], [100, 214], [300, 190], [316, 208], [306, 220], [180, 166], [224, 168], [200, 234], [130, 172], [270, 230], [120, 226]])}
<path d="M200 60 V180 q0 10 -10 10 q-10 0 -10 -10 V60" ${B}/>
<circle cx="190" cy="186" r="6" stroke-dasharray="2 2"/>
<path d="M150 200 h-20 l6 -4 M130 200 l6 4 M250 200 h20 l-6 -4 M270 200 l-6 4" stroke-width="1.4"/>
`, 300);
svg(PS + "1.svg", "Caio com purpurina brilhando nas mãos, no nariz e no copo, e a tia Rosa mostrando o potinho", `
${mesa(260, 196, 200)}
<path d="M220 196 l4 -30 h20 l4 30 Z" ${B}/>
${g(110, 242, caio("abertos"))}
${brilhos([[80, 158], [140, 158], [108, 158], [114, 148], [232, 176], [240, 186], [76, 166]])}
${g(320, 242, rosa("frenteEsq"))}
<path d="M270 164 h12 v12 h-12 Z" ${B}/>
${brilhos([[276, 158], [270, 150]])}
<path d="M0 240 H400"/>
`);
svg(PS + "2.svg", "O prato de água com pimenta e o dedo com sabão no meio, e a pimenta fugindo para a beirada", `
${pratoAgua(200, 180, 260)}
${pimentas([[90, 180], [100, 166], [110, 196], [290, 172], [306, 188], [296, 200], [180, 150], [226, 150], [200, 212], [140, 156], [262, 208], [130, 204], [310, 176], [86, 172]])}
<path d="M200 30 V160 q0 10 -10 10 q-10 0 -10 -10 V30" ${B}/>
<path d="M150 180 h-20 l6 -4 M130 180 l6 4 M250 180 h20 l-6 -4 M270 180 l-6 4" stroke-width="1.4"/>
`);

// ---------- O tum-tum do coração ----------
const CR = pasta("o-tum-tum-do-coracao");
svg(CR + "capa.svg", "Um coração grande desenhado, com as batidas tum-tum saindo dele", `
${coracao(200, 170, 4.2)}
<path d="M60 150 h40 l10 -20 l14 40 l10 -20 h40 M240 150 h40 l10 -20 l14 40 l10 -20 h40" stroke-width="2"/>
<path d="M110 70 l-10 -10 M290 70 l10 -10" stroke-width="1.6"/>
`, 300);
svg(CR + "1.svg", "Caio com a ponta da mangueira na orelha e a tia Rosa com o funil encostado no peito", `
${g(140, 242, rosa("frente"))}
${funilMangueira(146, 148, 264, 164)}
${g(270, 242, caio("frenteEsq"))}
${coracao(130, 150, 0.4)}
<path d="M200 110 q4 6 0 12 M210 106 q6 10 0 20" stroke-width="1.4"/>
<path d="M0 240 H400"/>
`);
svg(CR + "2.svg", "Caio pulando corda no quintal, vermelho e sorrindo, com o coração desenhado batendo forte", `
${sol(360, 40, 16)}
${g(200, 222, caio("abertos"))}
${corda(200, 228, 90)}
<path d="M186 236 l-6 6 M214 236 l6 6" stroke-width="1.4"/>
${coracao(300, 120, 1.4)}
<path d="M276 96 l-8 -8 M300 88 v-12 M324 96 l8 -8" stroke-width="1.6"/>
<path d="M0 240 H400"/>
`);

// ================= CONVIVÊNCIA =================
// ---------- O tablet que não desligava ----------
const TB = pasta("o-tablet-que-nao-desligava");
svg(TB + "capa.svg", "Um tablet desligado em cima da mesa, e uma bicicleta esperando lá fora", `
${janela(220, 40, 160, 140)}
${sol(300, 90, 18)}
${bicicleta(300, 176, 1.1)}
${mesa(110, 200, 160)}
${tablet(100, 192, 0).replace(/<rect x="-10"[^>]*\/>/, '<rect x="-10" y="-7" width="20" height="14" fill="currentColor" fill-opacity="0.4" stroke="none"/>')}
<path d="M0 240 H400"/>
`, 300);
svg(TB + "1.svg", "O Pedro deitado no sofá, grudado no tablet, e o pai chamando perto da janela com o sol lá fora", `
${janela(290, 40, 90, 80)}${sol(335, 80, 10)}
${sofa(140, 240, 200)}
${g(70, 196, deitado(true, "curto"))}
${tablet(110, 166, -10)}
${g(310, 242, paiPedro("acenando"))}
<path d="M0 240 H400"/>
`);
svg(TB + "2.svg", "O Pedro andando de bicicleta sozinho na praça, e o pai correndo atrás de braços abertos", `
${sol(360, 40, 16)}
${arvore(380, 240, 0.8)}
${g(232, 214, pedro("frente"), "scale(0.85)")}
${bicicleta(240, 240, 1.4)}
${g(110, 242, paiPedro("abertos"))}
<path d="M160 190 h20 M164 206 h14" stroke-width="1.4"/>
<path d="M0 240 H400"/>
`);

// ---------- A Lara enxerga com as mãos ----------
const LR = pasta("a-lara-enxerga-com-as-maos");
svg(LR + "capa.svg", "A Lara de óculos escuros, com a bengala branca, sorrindo", `
${g(200, 290, lara("frente", true), "scale(2.2)")}
<path d="M280 120 q10 6 0 14 M296 112 q16 12 0 28" stroke-width="1.6"/>
<path d="M0 290 H400"/>
`, 300);
svg(LR + "1.svg", "O Pedro guiando a Lara pelo cotovelo no corredor da escola, e a Lara com a bengala branca", `
<path d="M0 60 H400" stroke-width="1"/><path d="M40 240 V100 h60 V240 M300 240 V100 h60 V240" stroke-width="1.5"/>
${g(230, 242, pedro("baixo"))}
${g(190, 242, lara("frente", true))}
<path d="M0 240 H400"/>
`);
svg(LR + "2.svg", "A Lara passando os dedos pelos pontinhos do livro em braille, e os colegas em volta olhando", `
${mesa(200, 190, 240)}
${g(180, 240, lara("frente", false))}
${livroBraille(250, 188, 0.9)}
${g(90, 242, miguel("rodas"), "scale(0.9)")}
${g(320, 242, joana("baixo"), "scale(0.9)")}
<path d="M0 240 H400"/>
`);

// ---------- A senha da família ----------
const SF = pasta("a-senha-da-familia");
svg(SF + "capa.svg", "Um abacaxi com asas, a senha secreta da família", `
${abacaxi(200, 170, 3.4)}
${asas(200, 150).replace(/M(\d+) /g, "M$1 ")}
<path d="M120 80 l-10 -10 M280 80 l10 -10 M100 170 h-14 M300 170 h14" stroke-width="1.6"/>
`, 300);
svg(SF + "1.svg", "Ana e a mãe na mesa do jantar, cantando os números do telefone, com um abacaxi desenhado num papel", `
${g(130, 236, mae("frente"))}
${g(260, 236, ana("frenteEsq"))}
${mesa(200, 196, 280)}
${pratoMesa(150, 192)}${pratoMesa(250, 192)}
<path d="M182 194 l4 -18 h28 l-4 18 Z" ${B}/>${abacaxi(198, 184, 0.35)}
<path d="M150 90 v-14 l8 -3 v14 M210 80 v-14 l8 -3 v14" stroke-width="1.5"/><circle cx="147" cy="90" r="3" fill="currentColor"/><circle cx="207" cy="80" r="3" fill="currentColor"/>
<path d="M0 240 H400"/>
`);
svg(SF + "2.svg", "Ana abraçada na mãe no portão da escola, com o porteiro ao lado", `
${portaoEscola(230, 240)}
${g(170, 242, mae("frente"))}
${g(130, 242, ana("frente"))}
${g(300, 242, pessoa({ cabelo: "curto", chapeu: "bone", roupa: "calca", braco: "baixo" }))}
<path d="M0 240 H400"/>
`);

// ---------- A festa da Amira ----------
const AM = pasta("a-festa-da-amira");
svg(AM + "capa.svg", "A Amira de vestido bordado, segurando uma caixa de biscoitos, com lua e estrela no varal de enfeites", `
${varal(10, 390, 40)}
${luaEstrela(80, 70, 1.2)}${bandeirola(160, 46)}${bandeirola(200, 48)}${bandeirola(240, 46)}${luaEstrela(320, 70, 1.2)}
${g(200, 296, amira("frente", true), "scale(2)")}
${caixaBiscoitos(270, 220, 1)}
<path d="M0 296 H400"/>
`, 300);
svg(AM + "1.svg", "Amira contando para a turma, sentada na roda, e a professora Clara ao lado", `
${g(200, 242, amira("acenando"))}
${g(300, 242, clara("baixo"))}
${g(60, 244, pedro("baixo"), "scale(0.85)")}${g(110, 244, joana("baixo"), "scale(0.85)")}${g(360, 244, kiara("baixo"), "scale(0.85)")}
${luaEstrela(130, 60, 1)}
<path d="M0 242 H400"/>
`);
svg(AM + "2.svg", "Amira de vestido bordado abrindo a caixa de biscoitos, e a turma em volta comemorando", `
${varal(10, 390, 30)}${bandeirola(60, 36)}${bandeirola(140, 40)}${bandeirola(260, 40)}${bandeirola(340, 36)}${luaEstrela(200, 54, 0.8)}
${mesa(200, 196, 160)}
${g(170, 242, amira("frente", true))}
${caixaBiscoitos(240, 196, 1)}
${g(80, 242, joana("cima"), "scale(0.9)")}${g(320, 242, pedro("cima"), "scale(0.9)")}${g(360, 244, gabriel("baixo"), "scale(0.8)")}
<path d="M0 240 H400"/>
`);
console.log("ok");
