// Gerador dos SVGs dos contos históricos do segundo lote. Uso: node desenhos/historicas2.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, pessoa, chao, estrelas, lua, montanhas, mata, casinha } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";

// ---------- Vital Brazil ----------
const VB = pasta("vital-brazil");
const vital = (braco) => pessoa({ cabelo: "curto", barba: true, roupa: "calca", braco, extra: `<path d="M-6 -96 l6 8 l6 -8 M0 -88 v40"/>` });
const cobra = (x, y, s = 1) => g(x, y, `<path d="M-40 0 Q-30 -14 -16 -4 Q-2 8 10 -4 Q22 -16 34 -6 Q42 0 50 -6" stroke-width="6"/><path d="M-40 0 Q-30 -14 -16 -4 Q-2 8 10 -4 Q22 -16 34 -6 Q42 0 50 -6" stroke="#FFFFFF" stroke-width="2"/><ellipse cx="56" cy="-8" rx="8" ry="5" ${B}/><circle cx="58" cy="-10" r="1.2" ${C}/><path d="M64 -8 l6 -2 M64 -8 l6 2"/>`, s !== 1 ? `scale(${s})` : "");
const caixa = (x, y) => `<path d="M${x - 16} ${y} h32 v-20 h-32 Z" ${B}/><path d="M${x - 16} ${y - 10} h32 M${x - 8} ${y - 20} v20 M${x + 8} ${y - 20} v20"/>`;
const trem = `<path d="M-120 -10 h80 v-44 h-80 Z M-40 -10 h50 v-60 h-50 Z" ${B}/><path d="M-30 -60 h30 v20 h-30 Z M-30 -70 v-20 h12 v20"/><path d="M10 -10 L24 -10 L10 -30 Z" ${B}/><circle cx="-100" cy="-6" r="10" ${B}/><circle cx="-60" cy="-6" r="10" ${B}/><circle cx="-20" cy="-6" r="10" ${B}/><circle cx="0" cy="-6" r="7" ${B}/><path d="M-24 -96 q-8 -10 0 -18 q10 -6 6 -16 M-14 -100 q8 -10 0 -20"/>`;

svg(VB + "1.svg", "Vital Brazil segurando uma cobra com a vara de gancho, com cuidado", `
${sol(360, 40)}
${mata(40, 220, 1)}${mata(360, 222, 0.8)}
${chao(232)}
${g(180, 236, vital(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -96 46 -100"/><circle cx="48" cy="-100" r="3.5" ${B}/>`))}
<path d="M226 136 L300 200 M300 200 q6 6 0 12"/>
${cobra(300, 220, 0.9)}
${grama([[120, 250], [280, 254]])}
`);

svg(VB + "2.svg", "O trem chegando à estação com caixas de cobras, e o soro sendo entregue", `
${nuvem(80, 40)}
<path d="M0 214 H400 M0 222 H400"/>
${g(180, 212, trem)}
${caixa(250, 236)}${caixa(286, 236)}${caixa(268, 216)}
${g(340, 238, pessoa({ cabelo: "curto", chapeu: "aba", roupa: "calca", braco: "frenteEsq" }))}
<path d="M300 140 h8 v14 h-8 Z M302 136 h4 v4 h-4 Z" ${B}/>
`);

svg(VB + "capa.svg", "Vital Brazil com um vidrinho de soro, e uma cobra enrolada num galho", `
${sol(330, 60)}
${mata(330, 270, 1.2)}
<path d="M240 180 Q300 170 330 190" stroke-width="5"/>
${cobra(290, 182, 0.8)}
${chao(280)}
${g(140, 284, vital(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -104 30 -122"/><path d="M24 -146 h12 v22 h-12 Z M26 -150 h8 v4 h-8 Z" ${B}/><path d="M24 -136 h12"/>`), "scale(1.5)")}
`, 300);

// ---------- Dom Pedro II ----------
const DP = pasta("dom-pedro-e-o-telefone");
const pedro = (braco, extra = "") => pessoa({ cabelo: "careca", barba: true, roupa: "calca", braco, extra: `<path d="M-14 -96 L-6 -60 M14 -96 L6 -60"/>${extra}` });
const telescopio = `<path d="M0 0 L-16 -40 M0 0 L16 -40 M0 0 V-40"/><path d="M-30 -70 L40 -40 L36 -32 L-34 -62 Z" ${B}/><path d="M-36 -76 l-4 20" />`;

svg(DP + "1.svg", "Dom Pedro II, de barba branca, olhando as estrelas por um telescópio", `
${lua(60, 50)}${estrelas([[130, 30], [200, 60], [260, 24], [330, 50], [380, 90], [160, 100]])}
${chao(236, 4)}
${g(240, 236, telescopio)}
${g(180, 238, pedro(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -100 44 -104"/>`))}
<path d="M330 236 V150 H390 V236 M330 150 L360 120 L390 150"/>
`);

const aparelho = `<path d="M0 0 v-30 h24 v30 Z" ${B}/><circle cx="12" cy="-18" r="7"/><path d="M24 -10 Q60 10 100 -2"/>`;
svg(DP + "2.svg", "Dom Pedro com o aparelho no ouvido, espantado, e as pessoas se aproximando", `
<path d="M0 100 H400"/>
<path d="M20 100 V30 M120 100 V30 M280 100 V30 M380 100 V30 M10 30 H390"/>
${chao(240, 0)}
<path d="M60 240 V200 H200 V240 M60 200 H200" ${B}/>
${g(90, 198, aparelho)}
${g(150, 244, pedro(`<path d="M-14 -90 Q-30 -100 -22 -118"/><path d="M14 -90 Q26 -70 24 -56"/>`, `<path d="M-30 -132 h12 v16 h-12 Z" fill="#FFFFFF"/><path d="M-4 -104 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0"/>`))}
${g(260, 244, pessoa({ cabelo: "curto", chapeu: "cartola", roupa: "calca", barba: true, braco: "frenteEsq" }))}
${g(320, 244, pessoa({ cabelo: "coque", roupa: "vestido", braco: "cima" }))}
${g(370, 244, pessoa({ cabelo: "curto", chapeu: "cartola", braco: "baixo" }))}
<path d="M120 112 l-8 -8 M110 124 h-10 M130 108 l0 -10"/>
`);

svg(DP + "capa.svg", "Dom Pedro II de coroa e manto, segurando um livro", `
<path d="M40 280 V60 H360 V280"/>
<path d="M60 60 V40 H340 V60 M200 40 V20"/>
<path d="M140 280 V170 Q140 130 200 130 Q260 130 260 170 V280" ${B}/>
${chao(282, 0)}
${g(200, 284, pessoa({ cabelo: "careca", barba: true, chapeu: "coroa", roupa: "manto", braco: "frente", extra: `<path d="M28 -84 h22 v-18 h-22 Z M39 -102 v18" fill="#FFFFFF"/>` }), "scale(1.6)")}
`, 300);

// ---------- Padre voador ----------
const PV = pasta("o-padre-voador");
const padre = (braco) => pessoa({ cabelo: "curto", roupa: "manto", braco, extra: `<path d="M-3 -96 h6 v6 h-6 Z" fill="#FFFFFF"/>` });
const balao = (x, y, s = 1) => g(x, y, `<path d="M0 -60 Q-34 -60 -34 -28 Q-34 -4 -10 6 L10 6 Q34 -4 34 -28 Q34 -60 0 -60 Z" ${B}/><path d="M0 -60 Q-14 -30 -10 6 M0 -60 Q14 -30 10 6 M-33 -30 h66"/><path d="M-10 6 L-6 18 M10 6 L6 18"/><path d="M-6 18 h12 v6 h-12 Z" ${B}/><path d="M0 18 q-4 -6 0 -10 q4 4 0 10" ${B}/>`, s !== 1 ? `scale(${s})` : "");

svg(PV + "1.svg", "Bartolomeu observando a fumaça da fogueira subir, com uma ideia na cabeça", `
${lua(340, 50)}${estrelas([[60, 40], [140, 30], [260, 40]])}
${chao(232)}
${g(140, 230, `<path d="M-24 0 l48 -12 M-24 -12 l48 12"/><path d="M-14 -8 Q-16 -30 0 -40 Q4 -26 10 -32 Q18 -18 12 -8 Z" ${B}/>`)}
<path d="M136 180 q-10 -20 4 -36 q12 -16 0 -34 M148 176 q10 -20 -2 -40 q-8 -16 4 -36"/>
<path d="M130 90 l-3 -3 M156 76 l3 -4 M140 60 l-2 -4"/>
${g(250, 236, padre(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q22 -110 10 -118"/>`))}
<circle cx="276" cy="80" r="12"/><path d="M270 92 v6 h12 v-6 M276 62 v-8 M256 70 l-6 -6 M296 70 l6 -6"/>
`);

svg(PV + "2.svg", "O balãozinho de papel subindo no salão do palácio, com o rei e a corte olhando para cima", `
<path d="M0 30 H400"/>
<path d="M20 30 V240 M380 30 V240"/>
<path d="M20 30 Q50 60 30 120 Q60 140 50 240 M380 30 Q350 60 370 120 Q340 140 350 240"/>
${balao(200, 90, 0.9)}
${chao(240, 0)}
${g(110, 244, pessoa({ cabelo: "cacheado", chapeu: "coroa", roupa: "manto", braco: "baixo" }))}
${g(160, 246, pessoa({ cabelo: "coque", roupa: "vestido", braco: "cima" }), "scale(0.9)")}
${g(270, 244, padre("abertos"))}
${g(330, 246, pessoa({ cabelo: "cacheado", roupa: "calca", braco: "frenteEsq" }), "scale(0.9)")}
`);

svg(PV + "capa.svg", "O balão de papel de Bartolomeu subindo pelo céu", `
${nuvem(60, 60)}${nuvem(320, 90, 0.9)}${passaro(300, 40)}
${balao(200, 140, 2)}
${chao(282)}
${g(80, 284, padre(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q26 -110 34 -124"/>`), "scale(1.2)")}
<path d="M290 282 V230 H370 V282 M280 230 L330 196 L380 230" ${B}/>
`, 300);

// ---------- Machado de Assis ----------
const MA = pasta("machado-de-assis");
svg(MA + "1.svg", "O menino Joaquim lendo um jornal, sentado na escada do morro", `
${sol(350, 40)}
<path d="M0 150 L60 150 L60 120 L120 120 L120 90 L200 90" />
${casinha(320, 180, 0.8)}${casinha(60, 120, 0.5)}
<path d="M120 250 V220 H180 V190 H240 V160 H300" />
${chao(250, 0)}
${g(200, 222, `<path d="M-12 -2 h-14 v28 M12 -2 h6 v28"/><path d="M-12 -40 L-14 -4 L14 -4 L12 -40 Z" ${B}/><circle cx="0" cy="-54" r="12" ${B}/><path d="M-12 -56 q2 -10 12 -10 q10 0 12 10"/><circle cx="-4" cy="-54" r="1.4" fill="currentColor"/><circle cx="4" cy="-54" r="1.4" fill="currentColor"/><path d="M-30 -30 L-6 -24 L-6 -2 L-30 -8 Z M-6 -24 L18 -30 L18 -8 L-6 -2 Z" ${B}/><path d="M-26 -24 l16 4 M-26 -18 l16 4 M-2 -20 l16 -4 M-2 -14 l16 -4"/>`, "scale(1.3)")}
`);

svg(MA + "2.svg", "Machado de Assis adulto, de barba e óculos, escrevendo com uma pena na escrivaninha cheia de livros", `
<path d="M300 30 V200 M300 50 H390 M300 90 H390 M300 130 H390 M300 170 H390"/>
<path d="M310 50 v-24 h8 v24 M322 50 v-28 h10 v28 M336 50 v-20 h8 v20 M310 90 v-26 h10 v26 M326 90 v-22 h8 v22 M340 90 v-28 h12 v28 M310 130 v-24 h12 v24 M326 130 v-20 h8 v20"/>
${chao(240, 0)}
<path d="M60 170 H260 V180 H60 Z M80 180 V240 M240 180 V240" ${B}/>
${g(150, 236, pessoa({ cabelo: "curto", barba: true, oculos: true, roupa: "calca", braco: "frente" }))}
<path d="M120 168 l40 -6 l40 6 l-40 4 Z" ${B}/>
<path d="M180 146 L196 124 M180 146 l-3 6"/>
<path d="M230 170 v-14 h14 v14" ${B}/>
`);

svg(MA + "capa.svg", "Machado de Assis segurando um livro aberto", `
<path d="M20 60 h50 v30 h-50 Z M330 40 h50 v30 h-50 Z" />
<path d="M30 70 h30 M30 80 h20 M340 50 h30 M340 60 h20"/>
${chao(282, 0)}
${g(200, 284, pessoa({ cabelo: "curto", barba: true, oculos: true, roupa: "calca", braco: "frente" }), "scale(1.6)")}
<path d="M226 150 L252 142 L252 168 L226 176 Z M252 142 L278 150 L278 176 L252 168 Z" ${B}/>
<path d="M230 156 l18 -6 M230 164 l18 -6 M256 150 l18 6 M256 158 l18 6"/>
`, 300);

// ---------- Ana Néri ----------
const AN = pasta("ana-neri");
const ana = (braco) => pessoa({ cabelo: "coque", roupa: "vestido", braco, extra: `<path d="M-10 -82 h20 v10 h-20 Z M0 -82 v10 M-5 -77 h10" fill="#FFFFFF"/>` });

svg(AN + "1.svg", "Ana Néri se despedindo da sua casa, com uma mala na mão", `
${sol(360, 40)}
${casinha(110, 230)}
${p.palmeira(30, 230, 0.7)}
${chao(232)}
${g(240, 236, ana(`<path d="M-14 -90 Q-30 -66 -26 -54 M14 -90 Q30 -106 26 -128"/><circle cx="26" cy="-131" r="3.5" fill="#FFFFFF"/>`))}
<path d="M196 170 h28 v24 h-28 Z M204 170 v-6 h12 v6" ${B}/>
<path d="M300 210 h40 M310 200 h30"/>
`);

svg(AN + "2.svg", "Ana Néri cuidando de um soldado deitado na cama do hospital", `
<path d="M20 240 L60 60 L200 30 L340 60 L380 240"/>
<path d="M200 30 V240"/>
${chao(240, 0)}
<path d="M40 200 H220 V214 H40 Z M50 214 V240 M210 214 V240 M40 200 V180" ${B}/>
<path d="M64 200 v-12 h24 v12" ${B}/>
<path d="M90 200 Q90 186 130 186 H210 V200 Z" ${B}/>
<circle cx="76" cy="182" r="12" ${B}/><path d="M68 178 h16"/><path d="M71 186 q5 3 10 0"/>
${g(270, 244, ana(`<path d="M-14 -90 Q-40 -80 -54 -66 M14 -90 Q24 -70 22 -56"/><circle cx="-56" cy="-64" r="3.5" fill="#FFFFFF"/>`))}
`);

svg(AN + "capa.svg", "Ana Néri de avental, com uma bacia e panos nas mãos", `
${sol(70, 60)}
${chao(282)}
${g(200, 284, ana(`<path d="M-14 -90 Q-20 -70 -10 -62 M14 -90 Q20 -70 10 -62"/>`), "scale(1.6)")}
<path d="M176 190 Q200 210 224 190 Z" ${B}/><path d="M180 186 h40"/>
<path d="M330 282 V220 H380 V282 M320 220 L355 190 L390 220" ${B}/><path d="M346 240 h18 M355 231 v18"/>
`, 300);

// ---------- Marie Curie ----------
const MC = pasta("marie-curie");
const marie = (braco) => pessoa({ cabelo: "coque", roupa: "vestido", braco });
const vela = (x, y) => `<path d="M${x - 6} ${y} h12 v-24 h-12 Z" ${B}/><path d="M${x} ${y - 24} v-4"/><path d="M${x} ${y - 28} q-6 -8 0 -16 q6 8 0 16 Z" ${B}/><path d="M${x - 14} ${y - 34} l-6 -4 M${x + 14} ${y - 34} l6 -4 M${x} ${y - 48} v-6"/>`;

svg(MC + "1.svg", "Maria estudando à noite, à luz de vela, cercada de livros", `
<path d="M300 30 h80 v70 h-80 Z M340 30 v70 M300 65 h80"/>${lua(350, 54, 10)}
${chao(240, 0)}
<path d="M60 180 H300 V190 H60 Z M80 190 V240 M280 190 V240" ${B}/>
${vela(250, 180)}
<path d="M80 180 v-24 h40 v24 M84 156 v-10 h32 v10 M180 180 l-20 -4 l40 -6 l40 6 l-40 4 Z" ${B}/>
${g(170, 236, marie("frente"), "scale(0.95)")}
`);

const frasco = (x, y, s = 1) => g(x, y, `<path d="M-6 -30 h12 v10 l12 20 h-36 l12 -20 Z" ${B}/><path d="M-12 -8 h24"/><path d="M-22 -14 l-8 -4 M22 -14 l8 -4 M0 -40 v-8 M-16 -32 l-6 -6 M16 -32 l6 -6"/>`, s !== 1 ? `scale(${s})` : "");
svg(MC + "2.svg", "Marie Curie no laboratório, olhando um frasquinho que brilha no escuro", `
<path d="M20 40 H380"/><path d="M40 40 v-10 M360 40 v-10"/>
${chao(240, 0)}
<path d="M30 170 H370 V180 H30 Z M50 180 V240 M350 180 V240" ${B}/>
<path d="M60 170 v-30 h20 v30 M260 170 q0 -30 20 -30 q20 0 20 30 M320 170 v-40 h8 v40"/>
${frasco(200, 170, 1.2)}
${g(140, 236, marie("frente"))}
`);

svg(MC + "capa.svg", "Marie Curie segurando um frasco que brilha", `
${estrelas([[60, 40], [340, 50], [300, 100], [80, 120]])}
${chao(282, 0)}
${g(200, 284, marie(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -100 30 -118"/>`), "scale(1.6)")}
${frasco(268, 92, 1.2)}
`, 300);
