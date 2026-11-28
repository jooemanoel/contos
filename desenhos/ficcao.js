// Gerador dos SVGs deste(s) conto(s). Uso: node desenhos/<arquivo>.js  (sobrescreve os SVGs; depois rode npm run folhas)
const { B, C, svg, g, sol, passaro, grama, nuvem, arvore } = require("./comum");
const N = require("node:path").join(__dirname, "../contos/a-nuvem-que-nao-sabia-chover") + "/";
const F = require("node:path").join(__dirname, "../contos/o-dragao-que-tinha-medo-do-escuro") + "/";

// Nina: nuvem com rosto. Centro em (0,0), tamanho 1 = travesseiro.
const nina = (expressao = "feliz") =>
  `<path d="M-40 14 Q-56 14 -54 -2 Q-52 -16 -36 -14 Q-34 -34 -12 -32 Q-2 -46 16 -38 Q32 -40 34 -22 Q54 -22 52 -4 Q52 14 36 14 Z" ${B}/><circle cx="-12" cy="-6" r="2.5" ${C}/><circle cx="12" cy="-6" r="2.5" ${C}/>${expressao === "feliz" ? `<path d="M-8 4 q8 7 16 0"/>` : expressao === "forca" ? `<path d="M-6 6 h12 M-20 -12 l6 3 M20 -12 l-6 3"/><path d="M-30 -4 a4 4 0 0 1 8 0 M22 -4 a4 4 0 0 1 8 0"/>` : `<path d="M-6 6 q6 -5 12 0"/>`}`;
const nuvemGrande = (x, y, s) => g(x, y, `<path d="M-40 14 Q-56 14 -54 -2 Q-52 -16 -36 -14 Q-34 -34 -12 -32 Q-2 -46 16 -38 Q32 -40 34 -22 Q54 -22 52 -4 Q52 14 36 14 Z" ${B}/>`, `scale(${s})`);
const vento = (x, y) => `<path d="M${x} ${y} h60 q14 0 14 -12 q0 -10 -10 -10 q-8 0 -8 8 M${x + 10} ${y + 14} h80 q12 0 12 10 q0 10 -10 10 q-8 0 -8 -8 M${x - 10} ${y + 28} h40"/>`;
const milho = (x, y, murcho = false) =>
  g(x, y, murcho ? `<path d="M0 0 Q2 -30 -4 -46 Q-14 -50 -20 -40 M0 -20 Q14 -30 18 -14 M-2 -34 Q-16 -30 -20 -18"/>` : `<path d="M0 0 V-60 M0 -20 Q16 -34 24 -48 M0 -34 Q-16 -46 -22 -60 M0 -48 Q10 -60 12 -76"/><path d="M2 -40 q10 -8 8 -24 q-10 4 -8 24 Z" ${B}/>`);
const crianca = (x, y, cabelo) =>
  g(x, y, `<path d="M-6 -30 L-12 -2 M6 -30 L14 -4"/><path d="M-11 -62 L-12 -30 L12 -30 L11 -62 Z" ${B}/><path d="M-11 -56 L-24 -74 M11 -56 L24 -74"/><circle cx="0" cy="-74" r="11" ${B}/>${cabelo}<circle cx="-4" cy="-74" r="1.3" ${C}/><circle cx="4" cy="-74" r="1.3" ${C}/><path d="M-4 -68 q4 4 8 0"/>`);

svg(N + "1.svg", "A nuvem Nina, pequenininha, no meio das nuvens grandes", `
${sol(360, 40, 14)}
${nuvemGrande(80, 80, 1.6)}${nuvemGrande(300, 110, 1.9)}${nuvemGrande(150, 190, 1.4)}
${g(210, 100, nina("feliz"), "scale(0.8)")}
${passaro(40, 200)}${passaro(330, 220, 0.8)}
`);

svg(N + "2.svg", "Nina, já grande, sendo levada pelo Vento por cima do mar", `
${g(210, 104, nina("feliz"), "scale(2)")}
${g(70, 60, nina("feliz"), "scale(0.5)")}${g(350, 50, nina("feliz"), "scale(0.45)")}
${vento(20, 140)}
<path d="M0 210 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 M0 236 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0"/>
<path d="M120 196 q-4 -10 0 -20 q4 -10 0 -20 M200 192 q-4 -10 0 -20 q4 -10 0 -20 M280 196 q-4 -10 0 -20 q4 -10 0 -20" stroke-dasharray="4 6"/>
`);

svg(N + "3.svg", "A chuva caindo sobre o milharal, com crianças pulando nas poças", `
${g(200, 78, nina("feliz"), "scale(1.8)")}
${[40, 70, 100, 130, 160, 190, 220, 250, 280, 310, 340, 370].map((x, i) => `<path d="M${x} ${120 + (i % 3) * 14} l-4 12 M${x + 12} ${150 + (i % 2) * 16} l-4 12"/>`).join("")}
<path d="M0 230 Q200 222 400 230"/>
${[24, 48, 72, 330, 356, 380].map((x) => milho(x, 232)).join("")}
<ellipse cx="180" cy="244" rx="40" ry="7"/><ellipse cx="270" cy="246" rx="30" ry="6"/>
${crianca(170, 228, `<path d="M-11 -78 Q0 -92 11 -78"/>`)}
${crianca(266, 226, `<path d="M-11 -76 Q-12 -90 0 -88 Q12 -90 11 -76 M-12 -76 q-4 10 -2 16 M12 -76 q4 10 2 16"/>`)}
<path d="M150 236 l-8 -6 M196 236 l8 -6 M246 238 l-8 -6 M290 238 l8 -6"/>
`);

svg(N + "capa.svg", "A nuvem Nina sorrindo, com algumas gotas de chuva", `
${sol(70, 70, 18)}
${g(220, 130, nina("feliz"), "scale(2.8)")}
${[150, 190, 230, 270, 300].map((x, i) => `<path d="M${x} ${190 + (i % 2) * 18} q-6 10 0 14 q6 -4 0 -14 Z" ${B}/>`).join("")}
<path d="M0 270 Q200 262 400 270"/>
${[30, 60, 340, 370].map((x) => milho(x, 272)).join("")}
`, 300);

// ---------- Faísca ----------
// Faísca sentado, de lado, virado para a direita. Base em (0,0).
const faisca = (cabeca = "acordado") => `
<path d="M-40 -10 Q-90 0 -110 -20 Q-120 -30 -108 -36 Q-96 -20 -50 -26" ${B}/>
<path d="M-98 -28 l-4 -12 l10 6 M-80 -20 l-2 -12 l10 8 M-62 -18 l0 -12 l10 10" ${B}/>
<path d="M-20 -80 Q-70 -150 -100 -120 Q-80 -110 -84 -96 Q-66 -100 -64 -84 Q-46 -92 -40 -76 Z" ${B}/>
<path d="M-20 -80 L-80 -118 M-20 -80 L-64 -90"/>
<ellipse cx="-8" cy="-44" rx="44" ry="40" ${B}/>
<path d="M14 -76 Q30 -56 26 -16 Q10 -4 -4 -6 Q14 -40 14 -76 Z" ${B}/>
<path d="M12 -60 h12 M16 -44 h12 M16 -28 h10"/>
<path d="M-30 -4 h20 v4 h-22 Z M10 -4 h22 v4 h-22 Z" ${B}/>
<path d="M-20 -60 l6 -10 l6 10 M-36 -50 l6 -10 l6 10" />
<path d="M8 -70 Q20 -110 40 -116 L52 -100 Q34 -96 30 -66 Z" ${B}/>
${cabeca === "dormindo" ? "" : `
<path d="M30 -130 l-6 -16 l14 10 M44 -132 l2 -16 l8 14" ${B}/>
<path d="M22 -118 Q24 -138 44 -136 Q58 -134 62 -122 L82 -118 Q90 -108 82 -100 L52 -98 Q30 -96 22 -118 Z" ${B}/>
<circle cx="44" cy="-122" r="5" ${B}/><circle cx="45" cy="-122" r="2" ${C}/>
<circle cx="80" cy="-114" r="1.6" ${C}/><path d="M60 -104 q8 4 16 0"/>`}
<path d="M24 -36 q10 -4 14 4" />`;
const estrela = (x, y, r = 5) => `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z"/>`;
const lua = (x, y, r = 18) => `<path d="M${x} ${y - r} A${r} ${r} 0 1 0 ${x} ${y + r} A${r * 0.75} ${r} 0 1 1 ${x} ${y - r} Z" ${B}/>`;
const lumi = (x, y) => g(x, y, `<path d="M-10 -6 q-8 -10 2 -12 q4 4 4 10 M2 -6 q6 -12 12 -6 q-4 6 -10 8"/><ellipse cx="0" cy="0" rx="7" ry="5" ${B}/><circle cx="-9" cy="2" r="3.5" ${C}/><path d="M6 -2 l5 -6 M7 2 l6 -2 M-14 -2 l-7 -4 M-14 4 l-7 2 M-11 9 l-4 6"/>`);
const montanhaCaverna = `<path d="M0 260 L0 120 L90 40 L170 70 L240 30 L400 150 L400 260 Z" ${B} stroke="none"/><path d="M0 120 L90 40 L170 70 L240 30 L400 150"/>`;

svg(F + "1.svg", "O dragão Faísca na frente da caverna, no alto da montanha", `
${sol(350, 40, 14)}
<path d="M0 230 L60 170 L120 200 L200 120 L300 180 L400 140"/>
<path d="M0 260 L0 236 Q200 222 400 236 L400 260 Z" ${B} stroke="none"/>
<path d="M0 236 Q200 222 400 236"/>
<path d="M60 236 Q60 140 130 130 Q200 140 200 236 Z" ${B}/><path d="M90 236 Q90 180 130 176 Q170 180 170 236"/>
${g(270, 236, faisca(), "scale(0.95)")}
${grama([[20, 252], [210, 252]])}
${passaro(40, 60)}
`);

svg(F + "2.svg", "Faísca sentado do lado de fora da caverna, olhando as estrelas com a vaga-lume Lumi", `
${lua(340, 50)}
${[[30, 30], [80, 60], [140, 20], [190, 70], [250, 30], [300, 90], [40, 110], [370, 130], [220, 110]].map(([x, y], i) => estrela(x, y, i % 2 ? 4 : 6)).join("")}
<path d="M0 236 Q200 222 400 236"/>
${g(180, 236, faisca(), "scale(0.95)")}
${lumi(286, 104)}
<path d="M276 96 l-4 -4 M296 96 l4 -4 M286 90 v-6"/>
${[[40, 200], [70, 220], [320, 210], [360, 196], [380, 224]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" ${C}/><path d="M${x - 6} ${y} h-3 M${x + 6} ${y} h3 M${x} ${y - 6} v-3"/>`).join("")}
`);

svg(F + "3.svg", "Faísca dormindo encolhido na caverna, com a vaga-lume piscando perto dele", `
<path d="M0 0 H400 V260 H0 Z" ${B} stroke="none"/>
<path d="M20 240 Q20 30 200 20 Q380 30 380 240"/>
<path d="M0 240 H400"/>
${estrela(170, 60, 5)}${estrela(230, 80, 4)}${estrela(200, 110, 4)}
<path d="M90 236 Q60 236 60 210 Q60 180 100 170 Q140 150 200 160 Q270 166 290 200 Q300 236 260 236 Z" ${B}/>
<path d="M110 172 Q160 120 230 150 Q190 150 170 172"/>
<path d="M260 236 Q320 236 330 214 Q336 200 324 196 Q320 214 270 220" ${B}/>
<path d="M300 204 l2 -10 l6 8 M314 200 l4 -10 l4 10" ${B}/>
<path d="M70 210 Q40 190 60 170 Q86 160 100 182 Q104 204 84 214 Z" ${B}/>
<path d="M54 172 l-8 -14 l14 6 M70 164 l0 -16 l10 12" ${B}/>
<path d="M60 190 q6 4 12 0 M82 184 q6 4 12 0"/>
<circle cx="64" cy="204" r="1.6" ${C}/>
<path d="M110 120 h8 l-8 8 h8 M126 100 h10 l-10 10 h10"/>
${lumi(150, 200)}
<path d="M140 190 l-4 -4 M160 190 l4 -4"/>
`);

svg(F + "capa.svg", "O dragão Faísca e a vaga-lume Lumi debaixo das estrelas", `
${lua(80, 60, 22)}
${[[150, 30], [200, 70], [260, 26], [330, 50], [370, 100], [40, 140]].map(([x, y], i) => estrela(x, y, i % 2 ? 5 : 7)).join("")}
<path d="M0 270 Q200 258 400 270"/>
${g(200, 272, faisca(), "scale(1.3)")}
${lumi(330, 140)}
<path d="M318 130 l-4 -4 M342 130 l4 -4 M330 124 v-6"/>
`, 300);
