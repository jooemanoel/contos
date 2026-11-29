// Mais peças para os geradores: pessoas genéricas, cenários e objetos.
// Pessoas: pés em (0,0), de frente. Adulto ~126 de altura, criança ~90.
// A cabeça encosta no corpo (base da cabeça na altura do ombro) e o cabelo fica em volta da cabeça.
const comum = require("./comum");
const { B, C, g } = comum;

// Pontos em volta da cabeça, de um lado ao outro por cima (ângulos em graus, 180 = esquerda, 0 = direita).
const emVolta = (raio, cy, de, ate, n) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((de + ((ate - de) * i) / (n - 1)) * Math.PI) / 180;
    return [+(raio * Math.cos(a)).toFixed(1), +(cy - raio * Math.sin(a)).toFixed(1)];
  });
// Nuvem de cachos: arcos redondos em volta da cabeça, sem passar muito do raio.
function cachos(r, cy, folga, de, ate, n) {
  const pts = emVolta(r + folga * 0.4, cy, de, ate, n);
  const corda = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
  const rb = (corda / 2 + folga * 0.15).toFixed(1);
  return `M${pts[0][0]} ${pts[0][1]}` + pts.slice(1).map(([x, y]) => ` A${rb} ${rb} 0 0 1 ${x} ${y}`).join("");
}

// cabelo: curto | espetado | comprido | coque | trancas | careca | cacheado | crespo | veu | turbante | rabo
function cabeloDe(tipo, r, cy) {
  const t = cy - r;
  switch (tipo) {
    case "espetado":
      {
      const pts = emVolta(r, cy, 175, 5, 11).map(([x, y], i) => (i % 2 ? [+(x * 1.35).toFixed(1), +(cy + (y - cy) * 1.35).toFixed(1)] : [x, y]));
      return `<path d="M${pts.map((q) => q.join(" ")).join(" L")}"/>`;
    }
    case "comprido":
      return `<path d="M${-r} ${cy} Q${-r - 1} ${t - 2} 0 ${t - 1} Q${r + 1} ${t - 2} ${r} ${cy} L${r + 2} ${cy + r + 8} M${-r} ${cy} L${-r - 2} ${cy + r + 8} M${-r + 4} ${cy - r + 5} q${r - 4} 6 ${2 * r - 8} 0"/>`;
    case "rabo":
      return `<path d="M${-r} ${cy - 1} Q0 ${t - 6} ${r} ${cy - 1} M${r - 2} ${t + 4} q12 2 10 18"/>`;
    case "coque":
      return `<circle cx="0" cy="${t - 5}" r="6" ${B}/><path d="M${-r} ${cy - 2} Q0 ${t - 8} ${r} ${cy - 2}"/>`;
    case "trancas":
      return `<path d="M${-r} ${cy - 2} Q${-r + 2} ${t - 2} 0 ${t - 1} Q${r - 2} ${t - 2} ${r} ${cy - 2} M${-r} ${cy - 2} q-5 ${r * 0.6} -3 ${r + 2} M${r} ${cy - 2} q5 ${r * 0.6} 3 ${r + 2}"/><circle cx="${-r - 3}" cy="${cy + r + 2}" r="2.5" ${B}/><circle cx="${r + 3}" cy="${cy + r + 2}" r="2.5" ${B}/>`;
    case "careca":
      return `<path d="M${-r + 1} ${cy - 6} q-5 4 -2 12 M${r - 1} ${cy - 6} q5 4 2 12"/>`;
    case "cacheado":
      return `<path d="${cachos(r, cy, 4, 200, -20, 8)}"/>`;
    case "crespo":
      return ""; // desenhado atrás da cabeça (ver crespoAtras)
    case "veu":
      return `<path d="M${-r - 3} ${cy + r + 10} Q${-r - 6} ${t - 6} 0 ${t - 4} Q${r + 6} ${t - 6} ${r + 3} ${cy + r + 10}" ${B}/>`;
    case "turbante":
      return `<path d="M${-r - 2} ${cy - 2} Q${-r} ${t - 12} 0 ${t - 10} Q${r} ${t - 12} ${r + 2} ${cy - 2} Z" ${B}/><path d="M${-r + 2} ${cy - 8} q${r} -8 ${2 * r - 4} 0"/>`;
    case "nenhum":
      return "";
    default:
      return `<path d="M${-r} ${cy - 1} q2 ${-(r - 2)} ${r} ${-(r - 1)} q${r - 2} 0 ${r} ${r - 1}"/>`;
  }
}

// chapeu: coroa | aba | bone | cartola | capuz | gorro
function chapeuDe(tipo, r, cy) {
  const t = cy - r;
  switch (tipo) {
    case "coroa":
      return `<path d="M${-r + 2} ${t + 5} L${-r + 2} ${t - 10} L${-r / 2} ${t - 3} L0 ${t - 13} L${r / 2} ${t - 3} L${r - 2} ${t - 10} L${r - 2} ${t + 5} Z" ${B}/>`;
    case "aba":
      return `<path d="M${-r + 1} ${t + 5} Q0 ${t - 14} ${r - 1} ${t + 5} Z" ${B}/><path d="M${-r - 8} ${t + 5} H${r + 8}"/>`;
    case "bone":
      return `<path d="M${-r} ${t + 5} Q0 ${t - 12} ${r} ${t + 5} Z M${r - 2} ${t + 5} h12" ${B}/>`;
    case "cartola":
      return `<path d="M${-r + 3} ${t + 4} V${t - 18} H${r - 3} V${t + 4} Z" ${B}/><path d="M${-r - 6} ${t + 4} H${r + 6}"/>`;
    case "capuz":
      return `<path d="M${-r - 5} ${cy + r + 2} Q${-r - 7} ${t - 9} 0 ${t - 9} Q${r + 7} ${t - 9} ${r + 5} ${cy + r + 2} L${r + 1} ${cy + r - 4} Q${r + 2} ${t - 2} 0 ${t - 2} Q${-r - 2} ${t - 2} ${-r - 1} ${cy + r - 4} Z" ${B}/>`;
    case "gorro":
      return `<path d="M${-r} ${t + 5} Q${-r + 4} ${t - 20} ${r + 10} ${t - 14} Q${r - 2} ${t - 6} ${r} ${t + 5} Z" ${B}/><circle cx="${r + 11}" cy="${t - 14}" r="3" ${B}/>`;
    default:
      return "";
  }
}

// Cabelo crespo, grande e redondo, atrás da cabeça.
const crespoAtras = (r, cy) => `<path d="${cachos(r + 4, cy - 2, 8, 220, -40, 10)} Z" ${B}/>`;

function medidas(crianca) {
  return crianca ? { r: 12, cy: -78, ombro: -66, cintura: -32, larg: 12 } : { r: 14, cy: -112, ombro: -96, cintura: -46, larg: 16 };
}

// Braços: baixo | acenando | abertos | frente | frenteEsq | cima | cintura
function bracos(tipo = "baixo", crianca = false) {
  const { ombro, larg } = medidas(crianca);
  const e = `M${-larg + 2} ${ombro + 6}`;
  const d = `M${larg - 2} ${ombro + 6}`;
  const eBaixo = `${e} Q${-larg - 8} ${ombro + 24} ${-larg - 6} ${ombro + 40}`;
  const dBaixo = `${d} Q${larg + 8} ${ombro + 24} ${larg + 6} ${ombro + 40}`;
  const mao = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" ${B}/>`;
  switch (tipo) {
    case "acenando":
      return `<path d="${eBaixo} ${d} Q${larg + 18} ${ombro - 8} ${larg + 12} ${ombro - 30}"/>${mao(larg + 12, ombro - 33)}`;
    case "abertos":
      return `<path d="${e} L${-larg - 22} ${ombro - 14} ${d} L${larg + 22} ${ombro - 14}"/>${mao(-larg - 24, ombro - 15)}${mao(larg + 24, ombro - 15)}`;
    case "frente":
      return `<path d="${eBaixo} ${d} Q${larg + 14} ${ombro + 10} ${larg + 26} ${ombro + 14}"/>${mao(larg + 28, ombro + 14)}`;
    case "frenteEsq":
      return `<path d="${dBaixo} ${e} Q${-larg - 14} ${ombro + 10} ${-larg - 26} ${ombro + 14}"/>${mao(-larg - 28, ombro + 14)}`;
    case "cima":
      return `<path d="${e} Q${-larg - 10} ${ombro - 12} ${-larg - 8} ${ombro - 36} ${d} Q${larg + 10} ${ombro - 12} ${larg + 8} ${ombro - 36}"/>${mao(-larg - 8, ombro - 38)}${mao(larg + 8, ombro - 38)}`;
    case "cintura":
      return `<path d="${e} L${-larg - 12} ${ombro + 20} L${-larg + 1} ${ombro + 36} ${d} L${larg + 12} ${ombro + 20} L${larg - 1} ${ombro + 36}"/>`;
    default:
      return `<path d="${eBaixo} ${dBaixo}"/>`;
  }
}

/**
 * Pessoa de frente.
 * roupa: calca | bermuda | vestido | tunica | manto
 */
function pessoa({ cabelo = "curto", chapeu = "", roupa = "calca", barba = false, braco = "baixo", crianca = false, sorriso = true, oculos = false, extra = "" } = {}) {
  const { r, cy, ombro, cintura, larg } = medidas(crianca);
  let corpo;
  if (roupa === "vestido" || roupa === "tunica" || roupa === "manto") {
    const barra = roupa === "tunica" ? cintura + 20 : -4;
    const abre = roupa === "manto" ? 12 : 8;
    corpo =
      (roupa === "tunica" ? `<path d="M-7 ${barra} L-8 0 M7 ${barra} L8 0"/>` : "") +
      `<path d="M-12 1 h8 M4 1 h8"/><path d="M${-larg + 4} ${ombro} L${-larg - abre} ${barra} L${larg + abre} ${barra} L${larg - 4} ${ombro} Z" ${B}/>` +
      (roupa !== "vestido" ? `<path d="M${-larg - 2} ${cintura} h${2 * larg + 4}"/>` : "");
  } else {
    corpo = `<path d="M-7 ${cintura} L-8 0 M7 ${cintura} L8 0 M-14 1 h8 M6 1 h8"/>`;
    if (roupa === "bermuda") corpo += `<path d="M${-larg + 1} ${cintura - 2} h${2 * larg - 2} v14 h${-2 * larg + 2} Z" ${B}/>`;
    corpo += `<path d="M${-larg} ${ombro} L${-larg - 2} ${cintura} L${larg + 2} ${cintura} L${larg} ${ombro} Z" ${B}/>`;
  }
  const olho = r / 2.6;
  const rosto =
    `<circle cx="${-olho}" cy="${cy}" r="1.6" ${C}/><circle cx="${olho}" cy="${cy}" r="1.6" ${C}/>` +
    (barba ? "" : sorriso ? `<path d="M-4 ${cy + 6} q4 4 8 0"/>` : `<path d="M-3 ${cy + 7} h6"/>`) +
    (oculos ? `<circle cx="${-olho}" cy="${cy}" r="4"/><circle cx="${olho}" cy="${cy}" r="4"/>` : "");
  const barbaSvg = barba
    ? `<path d="M${-r + 1} ${cy + 2} Q${-r} ${cy + r + 12} 0 ${cy + r + 16} Q${r} ${cy + r + 12} ${r - 1} ${cy + 2} Q${r / 2} ${cy + 8} 0 ${cy + 7} Q${-r / 2} ${cy + 8} ${-r + 1} ${cy + 2} Z" ${B}/>`
    : "";
  const atras = (cabelo === "veu" ? cabeloDe("veu", r, cy) : cabelo === "crespo" ? crespoAtras(r, cy) : "") + (chapeu === "capuz" ? chapeuDe("capuz", r, cy) : "");
  const frente = (cabelo !== "veu" ? cabeloDe(cabelo, r, cy) : "") + (chapeu !== "capuz" ? chapeuDe(chapeu, r, cy) : "");
  const armas = typeof braco === "string" && braco.trimStart().startsWith("<") ? braco : bracos(braco, crianca); // aceita um traçado próprio de braços
  return `${corpo}${armas}${atras}<circle cx="0" cy="${cy}" r="${r}" ${B}/>${frente}${rosto}${barbaSvg}${extra}`;
}

const chao = (y = 230, curva = 8) => `<path d="M0 ${y} Q200 ${y - curva} 400 ${y}"/>`;
const casinha = (x, y, s = 1) =>
  g(x, y, `<path d="M-50 0 V-64 H50 V0 Z" ${B}/><path d="M-62 -60 L0 -104 L62 -60 Z" ${B}/><path d="M-12 0 V-36 H12 V0 M-38 -50 h18 v16 h-18 Z M20 -50 h18 v16 h-18 Z M-29 -50 v16 M29 -50 v16"/>`, s !== 1 ? `scale(${s})` : "");
const castelo = (x, y, s = 1) =>
  g(x, y, `<path d="M-70 0 V-70 H70 V0 Z" ${B}/><path d="M-90 0 V-110 H-60 V0 Z M60 0 V-110 H90 V0 Z" ${B}/><path d="M-90 -110 v-10 h8 v6 h7 v-6 h8 v6 h7 v-6 h8 v10 M60 -110 v-10 h8 v6 h7 v-6 h8 v6 h7 v-6 h8 v10 M-70 -70 v-8 h10 v5 h10 v-5 h10 v5 h10 v-5 h10 v5 h10 v-5 h10 v5 h10 v-5 h10 v8"/><path d="M-16 0 V-36 Q0 -52 16 -36 V0 M-80 -90 v-12 h10 v12 Z M70 -90 v-12 h10 v12 Z M-40 -50 v-10 h8 v10 Z M32 -50 v-10 h8 v10 Z"/><path d="M-75 -120 V-150 L-55 -142 L-75 -136"/>`, s !== 1 ? `scale(${s})` : "");
const estrela = (x, y, r = 5) => `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z"/>`;
const lua = (x, y, r = 18) => `<path d="M${x} ${y - r} A${r} ${r} 0 1 0 ${x} ${y + r} A${r * 0.75} ${r} 0 1 1 ${x} ${y - r} Z" ${B}/>`;
const agua = (y, amp = 6) => `<path d="M0 ${y}${" q20 -" + amp + " 40 0 q20 " + amp + " 40 0".repeat(1)}${(" q20 -" + amp + " 40 0 q20 " + amp + " 40 0").repeat(4)}"/>`;
const aguaCheia = (y, amp = 6) => `<path d="M0 ${y}${(" q20 -" + amp + " 40 0 q20 " + amp + " 40 0").repeat(5)} V300 H0 Z" ${B} stroke="none"/>${agua(y, amp)}`;
const flor = (x, y, s = 1) =>
  g(x, y, `<path d="M0 0 V-22 M0 -10 q8 -6 12 -2 q-6 6 -12 2"/><circle cx="-6" cy="-30" r="4" ${B}/><circle cx="6" cy="-30" r="4" ${B}/><circle cx="-4" cy="-37" r="4" ${B}/><circle cx="4" cy="-37" r="4" ${B}/><circle cx="0" cy="-32" r="3.5" ${B}/>`, s !== 1 ? `scale(${s})` : "");
const pinheiro = (x, y, s = 1) => g(x, y, `<path d="M0 0 v-14"/><path d="M-26 -14 L0 -50 L26 -14 Z M-20 -40 L0 -72 L20 -40 Z M-14 -64 L0 -92 L14 -64 Z" ${B}/>`, s !== 1 ? `scale(${s})` : "");
const palmeira = (x, y, s = 1) =>
  g(x, y, `<path d="M0 0 Q6 -60 0 -110"/><path d="M0 -110 Q-30 -124 -50 -100 Q-26 -108 0 -110 Q-14 -140 -40 -146 Q-12 -130 0 -110 Q14 -140 40 -144 Q14 -128 0 -110 Q30 -126 52 -102 Q26 -108 0 -110" ${B}/>`, s !== 1 ? `scale(${s})` : "");
const mata = (x, y, s = 1) =>
  g(x, y, `<path d="M-6 0 V-90 M6 0 V-90 M0 -60 l-14 -14"/><path d="M0 -86 C-50 -84 -52 -130 -20 -132 C-20 -160 24 -160 26 -134 C56 -136 58 -86 0 -86 Z" ${B}/><path d="M-20 -110 q6 -5 12 0 M10 -124 q6 -5 12 0 M14 -100 q6 -5 12 0"/>`, s !== 1 ? `scale(${s})` : "");
const montanhas = (y = 150) => `<path d="M0 ${y} L70 ${y - 70} L120 ${y - 25} L190 ${y - 95} L270 ${y - 15} L320 ${y - 55} L400 ${y}"/>`;
const estrelas = (pontos) => pontos.map(([x, y], i) => estrela(x, y, i % 2 ? 4 : 6)).join("");

// Bichos extras (virados para a direita, pés em (0,0)).
const leao = `<path d="M-30 -20 v20 M-18 -20 v20 M14 -20 v20 M26 -20 v20"/><path d="M-36 -32 q-14 -4 -16 -20 q4 6 10 4"/><ellipse cx="0" cy="-30" rx="36" ry="16" ${B}/><circle cx="34" cy="-48" r="22" ${B}/><path d="M14 -60 l-6 -6 M16 -38 l-8 4 M26 -70 l-2 -8 M44 -70 l4 -7 M54 -56 l7 -3 M54 -38 l6 4 M40 -26 l2 7"/><circle cx="36" cy="-46" r="12" ${B}/><circle cx="33" cy="-49" r="1.5" ${C}/><circle cx="41" cy="-49" r="1.5" ${C}/><path d="M35 -42 l2 2 l2 -2 M32 -38 q5 3 10 0"/>`;
const rato = `<path d="M-14 -6 q-14 2 -22 -6"/><ellipse cx="0" cy="-8" rx="14" ry="9" ${B}/><circle cx="6" cy="-18" r="5" ${B}/><circle cx="14" cy="-10" r="6" ${B}/><path d="M20 -10 l4 1"/><circle cx="15" cy="-12" r="1.2" ${C}/><path d="M-6 0 v2 M6 0 v2"/>`;
const raposa = `<path d="M-24 -26 Q-50 -30 -54 -10 Q-40 -16 -26 -16" ${B}/><path d="M-16 -18 v18 M-6 -18 v18 M8 -18 v18 M18 -18 v18"/><ellipse cx="0" cy="-26" rx="26" ry="12" ${B}/><path d="M18 -32 L24 -52 L32 -40 L40 -52 L42 -32 L58 -26 L40 -18 Q24 -16 18 -32 Z" ${B}/><circle cx="34" cy="-30" r="1.6" ${C}/><circle cx="58" cy="-26" r="2" ${C}/>`;
const passaroPousado = `<path d="M-2 0 v-4 M2 0 v-4"/><path d="M-12 -12 l-10 -4 l2 8 Z" ${B}/><ellipse cx="0" cy="-10" rx="12" ry="8" ${B}/><circle cx="10" cy="-18" r="6" ${B}/><path d="M15 -18 l7 1 l-7 3"/><circle cx="11" cy="-19" r="1" ${C}/><path d="M-6 -12 q6 -6 12 0"/>`;
const galinha = `<path d="M-4 0 v-8 M4 0 v-8 M-8 1 h6 M2 1 h6"/><path d="M-22 -22 q-6 -14 4 -14 q-2 8 4 12" ${B}/><ellipse cx="0" cy="-18" rx="20" ry="13" ${B}/><circle cx="16" cy="-32" r="8" ${B}/><path d="M12 -40 q2 -6 4 -2 q2 -6 4 0 q3 -4 3 2"/><path d="M24 -32 l6 2 l-6 2 Z" ${B}/><path d="M22 -27 q2 4 0 6"/><circle cx="18" cy="-33" r="1.2" ${C}/><path d="M-6 -20 q8 -8 16 0"/>`;
const pato = `<path d="M-4 0 v-6 M4 0 v-6"/><path d="M-20 -14 Q-22 -28 -8 -24 Q4 -30 16 -22 Q20 -8 0 -6 Q-18 -6 -20 -14 Z" ${B}/><circle cx="14" cy="-30" r="7" ${B}/><path d="M20 -30 l8 1 l-8 3 Z" ${B}/><circle cx="15" cy="-31" r="1.2" ${C}/><path d="M-10 -18 q8 -4 14 2"/>`;
const peixe = `<path d="M-16 0 Q0 -12 16 0 Q0 12 -16 0 Z M-16 0 l-8 -7 v14 Z" ${B}/><circle cx="8" cy="-2" r="1.3" ${C}/>`;
const cachorro = `<path d="M-18 -16 v16 M-8 -16 v16 M8 -16 v16 M18 -16 v16"/><path d="M-22 -26 q-8 -8 -4 -16"/><ellipse cx="0" cy="-24" rx="24" ry="11" ${B}/><circle cx="26" cy="-36" r="11" ${B}/><path d="M18 -42 q-6 10 0 16" ${B}/><path d="M34 -34 l6 2"/><circle cx="28" cy="-39" r="1.4" ${C}/><circle cx="38" cy="-34" r="2" ${C}/>`;
const gato = `<path d="M-14 -14 v14 M-6 -14 v14 M6 -14 v14 M14 -14 v14"/><path d="M-20 -22 q-12 -10 -6 -24"/><ellipse cx="0" cy="-20" rx="20" ry="10" ${B}/><circle cx="22" cy="-32" r="10" ${B}/><path d="M15 -38 l-2 -10 l8 5 M24 -42 l5 -8 l2 10" ${B}/><circle cx="20" cy="-33" r="1.3" ${C}/><circle cx="27" cy="-33" r="1.3" ${C}/><path d="M22 -28 l2 2 l2 -2 M28 -29 h8 M28 -27 l8 2"/>`;
const burro = `<path d="M-20 -24 v24 M-10 -24 v24 M12 -24 v24 M22 -24 v24"/><path d="M-30 -36 q-8 6 -6 16"/><ellipse cx="0" cy="-34" rx="30" ry="14" ${B}/><path d="M22 -42 L34 -72 L50 -66 L40 -38 Z" ${B}/><path d="M34 -72 l-4 -16 l8 12 M42 -70 l4 -16 l2 16"/><ellipse cx="50" cy="-62" rx="9" ry="12" ${B}/><circle cx="44" cy="-68" r="1.4" ${C}/><circle cx="54" cy="-56" r="1.2" ${C}/>`;
const galo = `${galinha}<path d="M10 -40 q0 -10 4 -6 q2 -8 5 -2 q3 -6 5 2"/><path d="M-22 -22 q-10 -20 6 -18 q-6 6 -2 14"/>`;
const elefantinho = comum.elefante;
const vaca = `<path d="M-24 -24 v24 M-14 -24 v24 M14 -24 v24 M24 -24 v24"/><path d="M-34 -36 q-8 6 -6 18"/><path d="M-34 -48 H30 V-22 H-34 Z" ${B}/><path d="M-20 -48 q8 10 0 20 M6 -40 q10 4 6 14"/><path d="M28 -54 h26 v26 h-26 Z" ${B}/><path d="M28 -56 l-6 -8 M54 -56 l6 -8"/><ellipse cx="41" cy="-30" rx="13" ry="6" ${B}/><circle cx="35" cy="-46" r="1.5" ${C}/><circle cx="47" cy="-46" r="1.5" ${C}/>`;
const boi = `${vaca}<path d="M26 -56 q-10 -6 -12 -14 M56 -56 q10 -6 12 -14"/>`;
const ovelha = comum.ovelha;
const lobo = `<path d="M-20 -18 v18 M-10 -18 v18 M10 -18 v18 M20 -18 v18"/><path d="M-26 -28 Q-46 -26 -50 -10 Q-38 -16 -26 -20" ${B}/><ellipse cx="0" cy="-28" rx="28" ry="13" ${B}/><path d="M20 -36 L22 -58 L32 -46 L40 -58 L44 -38 L66 -30 L44 -22 Q26 -20 20 -36 Z" ${B}/><circle cx="36" cy="-36" r="1.6" ${C}/><circle cx="65" cy="-30" r="2" ${C}/><path d="M48 -24 l3 4 l3 -4"/>`;
const corvo = `<path d="M-2 0 v-4 M3 0 v-4"/><path d="M-12 -12 l-14 -2 l6 8 Z" ${B}/><ellipse cx="0" cy="-12" rx="14" ry="9" ${B}/><circle cx="12" cy="-22" r="7" ${B}/><path d="M18 -24 l10 2 l-10 4 Z" ${B}/><circle cx="13" cy="-24" r="1.3" ${C}/><path d="M-8 -14 q8 -8 16 -2"/>`;

module.exports = { ...comum, cabeloDe, pessoa, bracos, chao, casinha, castelo, estrela, estrelas, lua, agua, aguaCheia, flor, pinheiro, palmeira, mata, montanhas, leao, rato, raposa, passaroPousado, galinha, galo, pato, peixe, cachorro, gato, burro, elefantinho, vaca, boi, ovelha, lobo, corvo };
