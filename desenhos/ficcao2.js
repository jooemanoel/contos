// Gerador dos SVGs dos contos de ficção do segundo lote. Uso: node desenhos/ficcao2.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, girafa, pessoa, chao, estrelas, estrela, lua, flor, casinha, castelo, cachorro, passaroPousado } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";

// ---------- Robô jardineiro ----------
const RJ = pasta("o-robo-jardineiro");
const robo = (braco = "baixo") => {
  const bracos = {
    baixo: `<path d="M-24 -60 h-10 v30 M24 -60 h10 v30"/><path d="M-38 -30 h8 v6 h-8 Z M30 -30 h8 v6 h-8 Z" ${B}/>`,
    frente: `<path d="M-24 -60 h-10 v30 M24 -60 h26"/><path d="M-38 -30 h8 v6 h-8 Z" ${B}/><path d="M50 -66 h8 v12 h-8 Z" ${B}/>`,
    cima: `<path d="M-24 -60 h-10 v-30 M24 -60 h10 v-30"/><path d="M-38 -96 h8 v6 h-8 Z M30 -96 h8 v6 h-8 Z" ${B}/>`,
  }[braco];
  return `<circle cx="-14" cy="-6" r="7" ${B}/><circle cx="14" cy="-6" r="7" ${B}/><path d="M-20 -14 h40 v-56 h-40 Z" ${B}/>${bracos}<path d="M-10 -56 h20 v14 h-20 Z"/><circle cx="-4" cy="-49" r="2" ${C}/><circle cx="4" cy="-49" r="2"/><path d="M-18 -78 h36 v-36 h-36 Z" ${B}/><circle cx="-7" cy="-98" r="5" ${B}/><circle cx="7" cy="-98" r="5" ${B}/><circle cx="-7" cy="-98" r="2" ${C}/><circle cx="7" cy="-98" r="2" ${C}/><path d="M-8 -86 h16"/><path d="M-10 -114 l-4 -12 M10 -114 l4 -12"/><circle cx="-14" cy="-128" r="3" ${B}/><circle cx="14" cy="-128" r="3" ${B}/><path d="M-20 -70 v56"/>`;
};
const vaso = (x, y, conteudo = "") => `${conteudo}<path d="M${x - 16} ${y - 24} h32 l-4 24 h-24 Z" ${B}/><path d="M${x - 18} ${y - 24} h36"/>`;
const plantinha = (x, y, h = 30, comFlor = false) => `<path d="M${x} ${y} V${y - h} M${x} ${y - h * 0.4} q10 -8 16 -4 q-6 8 -16 4 M${x} ${y - h * 0.6} q-10 -8 -16 -4 q6 8 16 4"/>${comFlor ? g(x, y - h + 22, `<circle cx="-7" cy="-30" r="5" ${B}/><circle cx="7" cy="-30" r="5" ${B}/><circle cx="-5" cy="-38" r="5" ${B}/><circle cx="5" cy="-38" r="5" ${B}/><circle cx="0" cy="-33" r="4" ${B}/>`) : ""}`;
const fabrica = `<path d="M0 60 L60 30 V60 L120 30 V60 L180 30 V60 H400"/><path d="M330 60 V10 h20 V60"/>`;

svg(RJ + "1.svg", "O robô Parafuso olhando a sementinha na palma da mão, e o passarinho na janela", `
${fabrica}
<path d="M260 90 h100 v70 h-100 Z M310 90 v70 M260 125 h100"/>
${g(310, 124, passaroPousado, "scale(0.9)")}
${chao(240, 0)}
<path d="M30 190 H250 V200 H30 Z M40 200 V240 M240 200 V240" ${B}/>
${g(140, 238, robo("frente"), "scale(1.2)")}
<ellipse cx="208" cy="148" rx="3" ry="2" ${C}/>
<path d="M206 136 l-4 -6 M214 136 l4 -6 M210 132 v-6"/>
`);

svg(RJ + "2.svg", "Parafuso regando a flor amarela no vaso, perto da janela ensolarada", `
<path d="M220 30 h140 v110 h-140 Z M290 30 v110 M220 85 h140"/>${sol(330, 60, 12)}
${chao(240, 0)}
<path d="M200 140 H380 V150 H200 Z" ${B}/>
${vaso(280, 140, plantinha(280, 116, 50, true))}
${vaso(340, 140, plantinha(340, 116, 26))}
${g(130, 238, robo("frente"), "scale(1.2)")}
<path d="M196 162 l12 -8 h16 l-4 8 Z" ${B}/><path d="M224 154 l16 -10 M228 164 l12 -2" stroke-dasharray="2 4"/>
`);

svg(RJ + "capa.svg", "O robô Parafuso segurando um vaso com uma flor", `
${fabrica.replace(/60/g, "80").replace(/30/g, "50")}
${sol(60, 40, 14)}
${chao(282, 0)}
${g(200, 280, robo("cima"), "scale(1.6)")}
${vaso(200, 124, plantinha(200, 100, 40, true))}
${vaso(60, 282, plantinha(60, 258, 34, true))}${vaso(340, 282, plantinha(340, 258, 28))}
`, 300);

// ---------- Girafa de pescoço curto ----------
const GP = pasta("a-girafa-de-pescoco-curto");
const girafaCurta = `<path d="M-14 -40 v40 M-6 -40 v40 M8 -40 v40 M16 -40 v40"/><path d="M-22 -50 q-6 6 -4 14"/><ellipse cx="0" cy="-50" rx="23" ry="13" ${B}/><path d="M12 -58 L18 -76 L28 -74 L24 -50 Z" ${B}/><path d="M22 -83 l-2 -8 M28 -84 v-8"/><ellipse cx="30" cy="-78" rx="12" ry="7" ${B}/><circle cx="32" cy="-81" r="1.5" ${C}/><circle cx="-8" cy="-52" r="3"/><circle cx="4" cy="-46" r="3"/><circle cx="10" cy="-55" r="2.5"/>`;
const acacia = (x, y, s = 1) => g(x, y, `<path d="M-4 0 V-70 L-30 -96 M4 0 V-70 L30 -96 M0 -70 V-100"/><path d="M-80 -100 Q-60 -130 0 -128 Q60 -130 80 -100 Q40 -92 0 -96 Q-40 -92 -80 -100 Z" ${B}/>`, s !== 1 ? `scale(${s})` : "");
const pedra = (x, y, l = 60, a = 30) => `<path d="M${x - l / 2} ${y} Q${x - l / 2 + 4} ${y - a} ${x} ${y - a} Q${x + l / 2 - 4} ${y - a} ${x + l / 2} ${y} Z" ${B}/>`;

svg(GP + "1.svg", "A girafinha Gigi, de pescoço curto, ao lado das outras girafas de pescoço comprido", `
${sol(360, 36)}
${acacia(80, 232, 1.2)}
${chao(236)}
${g(130, 240, girafa, "scale(1.3)")}
${g(250, 240, girafa, "scale(1.4)")}
${g(330, 242, girafaCurta, "scale(1.2)")}
`);

svg(GP + "2.svg", "Gigi entre as pedras, enchendo a cabaça de água para as outras girafas", `
${sol(60, 36)}
${chao(220)}
${pedra(160, 236, 90, 50)}${pedra(260, 236, 90, 46)}
<ellipse cx="210" cy="236" rx="24" ry="6"/>
${g(210, 236, girafaCurta, "scale(1.1) rotate(10)")}
<path d="M240 186 q8 -14 18 -4 q8 14 -4 20 q-14 4 -14 -16 Z" ${B}/>
${g(340, 222, girafa, "scale(1.1)")}${g(70, 222, girafa, "scale(-1 1)")}
`);

svg(GP + "capa.svg", "A girafinha Gigi, de pescoço curtinho, sorrindo na savana", `
${sol(320, 60)}
${acacia(90, 270, 1.4)}
${chao(282)}
${g(210, 286, girafaCurta, "scale(2.6)")}
${grama([[40, 296], [360, 294]])}
`, 300);

// ---------- Estrelinha perdida ----------
const EP = pasta("a-estrelinha-perdida");
const estrelinha = (x, y, r = 16, rosto = true) => `<path d="M${x} ${y - r} L${x + r * 0.32} ${y - r * 0.4} L${x + r} ${y - r * 0.3} L${x + r * 0.5} ${y + r * 0.15} L${x + r * 0.62} ${y + r * 0.85} L${x} ${y + r * 0.5} L${x - r * 0.62} ${y + r * 0.85} L${x - r * 0.5} ${y + r * 0.15} L${x - r} ${y - r * 0.3} L${x - r * 0.32} ${y - r * 0.4} Z" ${B}/>${rosto ? `<circle cx="${x - r * 0.2}" cy="${y - r * 0.05}" r="1.4" ${C}/><circle cx="${x + r * 0.2}" cy="${y - r * 0.05}" r="1.4" ${C}/><path d="M${x - 3} ${y + r * 0.2} q3 3 6 0"/>` : ""}`;
const lia = (braco) => pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido", braco });

svg(EP + "1.svg", "A menina Lia, de pijama, encontrando a estrelinha brilhando no meio da grama do quintal", `
${lua(340, 40)}${estrelas([[40, 40], [110, 30], [180, 60], [260, 30]])}
${casinha(70, 220, 0.9)}
${arvore(340, 226, 1.4)}
${chao(230, 4)}
${g(180, 236, lia("frente"))}
${estrelinha(230, 214, 14)}
<path d="M230 194 v-8 M210 204 l-6 -4 M250 204 l6 -4 M214 226 l-6 2 M246 226 l6 2"/>
${grama([[150, 248], [290, 248]])}
`);

svg(EP + "2.svg", "A estrelinha subindo pelo raio de luz até o céu, e Lia acenando lá de baixo", `
${estrelinha(300, 40, 22, false)}${estrelas([[60, 40], [140, 30], [200, 70], [380, 90]])}
<path d="M290 60 L170 220 M310 60 L200 220" stroke-dasharray="6 6"/>
${estrelinha(250, 120, 12)}
${chao(236, 4)}
${g(150, 240, lia("acenando"))}
${arvore(70, 238, 1.2)}${g(60, 140, `<ellipse cx="0" cy="0" rx="10" ry="12" ${B}/><circle cx="-4" cy="-3" r="3"/><circle cx="4" cy="-3" r="3"/><path d="M-2 3 l2 3 l2 -3"/>`)}
`);

svg(EP + "capa.svg", "A estrelinha sorrindo no colo da menina Lia, de noite", `
${lua(70, 60)}${estrelas([[150, 40], [230, 60], [300, 30], [360, 80], [120, 110], [340, 140]])}
${chao(282, 4)}
${g(200, 286, lia(`<path d="M-10 -60 Q-16 -46 -4 -42 M10 -60 Q16 -46 4 -42"/>`), "scale(1.8)")}
${estrelinha(200, 196, 20)}
<path d="M200 168 v-8 M174 184 l-8 -4 M226 184 l8 -4"/>
`, 300);

// ---------- Guarda-chuva ----------
const GC = pasta("o-guarda-chuva-que-queria-voar");
const guardaChuva = (aberto = true) =>
  aberto
    ? `<path d="M-50 0 Q-50 -44 0 -46 Q50 -44 50 0 Q42 -8 33 0 Q25 -8 17 0 Q8 -8 0 0 Q-8 -8 -17 0 Q-25 -8 -33 0 Q-42 -8 -50 0 Z" ${B}/><path d="M0 -46 v-6 M-17 0 Q-14 -30 0 -46 M17 0 Q14 -30 0 -46"/><path d="M0 0 V50 q0 10 -10 10 q-8 0 -8 -8"/><circle cx="-8" cy="-26" r="1.6" ${C}/><circle cx="8" cy="-26" r="1.6" ${C}/><path d="M-5 -18 q5 4 10 0"/>`
    : `<path d="M0 -60 L-10 0 H10 Z" ${B}/><path d="M0 0 V24 q0 10 -10 10 q-8 0 -8 -8 M0 -60 v-6"/><circle cx="-3" cy="-22" r="1.2" ${C}/><circle cx="3" cy="-22" r="1.2" ${C}/>`;
const clara = (braco) => pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco });

svg(GC + "1.svg", "O guarda-chuva Bento pendurado no cabideiro, olhando os passarinhos pela janela", `
<path d="M220 40 h140 v120 h-140 Z M290 40 v120 M220 100 h140"/>
${passaro(250, 70)}${passaro(310, 60, 0.8)}${passaro(320, 120)}${nuvem(330, 140, 0.6)}
${chao(240, 0)}
<path d="M120 240 V70 M100 240 h40 M100 80 h40"/>
${g(132, 150, guardaChuva(false), "scale(1.2)")}
<path d="M104 80 q-14 10 -14 40 h28 q0 -30 -14 -40 Z" ${B}/>
<path d="M92 80 q-12 0 -14 12 h32 q-2 -12 -18 -12" ${B}/>
<path d="M60 240 v-30 h18 l6 30 Z M84 240 v-30 h18 l6 30 Z" ${B}/>
`);

svg(GC + "2.svg", "Bento voando pelo céu, aberto, entre os passarinhos, por cima do parque", `
${nuvem(70, 50)}${nuvem(330, 70, 0.9)}
${g(210, 80, guardaChuva(true), "rotate(-20) scale(1.1)")}
<path d="M120 90 q20 -10 30 4 M130 110 q20 -6 26 8 M290 60 q10 -14 26 -10"/>
${passaro(300, 120)}${passaro(140, 50, 0.8)}
${arvore(60, 240, 1.2)}${arvore(340, 240, 1.4)}
${chao(240)}
<path d="M190 240 V200 M240 240 V200 M180 200 L215 180 L250 200 Z" ${B}/>
${g(130, 244, clara("cima"), "scale(0.8)")}
`);

svg(GC + "capa.svg", "O guarda-chuva amarelo Bento, sorrindo, aberto no céu com os passarinhos", `
${sol(70, 60)}${nuvem(320, 60)}
${g(200, 170, guardaChuva(true), "scale(2.4)")}
${passaro(80, 140)}${passaro(330, 140)}${passaro(300, 110, 0.8)}
`, 300);

// ---------- Monstro ----------
const MS = pasta("o-monstro-que-tinha-medo-de-crianca");
// Bóris: peludo (contorno ondulado), três olhos, chifrinhos moles, rabo com pompom. Base em (0,0).
const boris = (olhos = "abertos") =>
  `<path d="M30 -20 q30 0 30 -24"/><circle cx="60" cy="-48" r="6" ${B}/><path d="M-30 0 Q-40 -10 -36 -30 Q-44 -50 -30 -62 Q-30 -82 -10 -84 Q0 -96 14 -84 Q32 -84 32 -62 Q44 -50 36 -30 Q40 -10 30 0 Z" ${B}/><path d="M-16 -82 q-8 -14 -2 -20 M16 -82 q8 -14 2 -20"/>${olhos === "fechados" ? `<path d="M-16 -54 h8 M8 -54 h8 M-4 -66 h8"/>` : `<circle cx="-12" cy="-54" r="6" ${B}/><circle cx="12" cy="-54" r="6" ${B}/><circle cx="0" cy="-68" r="6" ${B}/><circle cx="-12" cy="-53" r="2.4" ${C}/><circle cx="12" cy="-53" r="2.4" ${C}/><circle cx="0" cy="-67" r="2.4" ${C}/>`}<path d="M-8 -38 q8 6 16 0"/><path d="M-24 0 v6 M-8 0 v6 M8 0 v6 M24 0 v6"/>`;
const cama = `<path d="M40 150 H360 V170 H40 Z M50 170 V240 M350 170 V240 M40 150 V100 M360 150 V120" ${B}/><path d="M60 150 v-14 h50 v14" ${B}/>`;
const tomas = (braco) => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco });

svg(MS + "1.svg", "O monstro Bóris, peludo e de três olhos, escondido debaixo da cama, tremendo", `
<path d="M280 30 h70 v60 h-70 Z M315 30 v60 M280 60 h70"/>${lua(330, 46, 8)}
${chao(240, 0)}
<path d="M40 150 H360 V170 H40 Z M40 150 V100 M360 150 V120" ${B}/><path d="M60 150 v-14 h50 v14" ${B}/>
<path d="M120 150 Q120 130 170 130 H360 V150 Z" ${B}/>
${g(200, 240, boris(), "scale(0.8)")}
<path d="M140 210 l-6 -2 M140 220 l-8 2 M262 210 l6 -2 M262 220 l8 2"/>
<path d="M50 170 V240 M350 170 V240"/>
`);

svg(MS + "2.svg", "Tomás e Bóris sentados na cama, rindo juntos, com a lanterna e o ursinho", `
<path d="M280 30 h70 v60 h-70 Z M315 30 v60 M280 60 h70"/>${estrelas([[296, 46], [334, 72]])}
${chao(240, 0)}
${cama}
${g(150, 152, tomas("frente"), "scale(1)")}
${g(260, 152, boris(), "scale(0.9)")}
${g(206, 150, `<circle cx="0" cy="-20" r="8" ${B}/><circle cx="-7" cy="-27" r="3" ${B}/><circle cx="7" cy="-27" r="3" ${B}/><ellipse cx="0" cy="-6" rx="9" ry="8" ${B}/><circle cx="-3" cy="-21" r="1" ${C}/><circle cx="3" cy="-21" r="1" ${C}/>`)}
<path d="M100 150 l10 -4 h12 v8 h-12 Z" ${B}/><path d="M86 140 l14 6 M86 156 l14 -4" stroke-dasharray="2 3"/>
`);

svg(MS + "capa.svg", "O monstro peludo Bóris, de três olhos e rabo de pompom, sorrindo", `
${lua(330, 50)}${estrelas([[60, 40], [120, 80], [260, 30], [360, 110]])}
${chao(282, 0)}
${g(190, 282, boris(), "scale(2.4)")}
`, 300);

// ---------- Lápis ----------
const LA = pasta("o-lapis-que-desenhava-sozinho");
const lapis = (x, y, a = -40, s = 1) => g(x, y, `<path d="M0 0 L8 -8 L70 54 L62 62 Z" ${B}/><path d="M0 0 L-6 -14 L8 -8 Z" ${B}/><path d="M62 62 l8 -8 l6 6 l-8 8 Z" ${B}/>${estrela(74, 70, 5)}`, `rotate(${a}) scale(${s})`);
const theo = (braco) => pessoa({ crianca: true, cabelo: "cacheado", roupa: "bermuda", braco });
const papel = (x, y, l = 140, a = 90) => `<path d="M${x} ${y} h${l} v${-a} h${-l} Z" ${B}/>`;

svg(LA + "1.svg", "O lápis mágico desenhando sozinho um castelo no papel, e Theo de boca aberta", `
${chao(240, 0)}
<path d="M40 170 H300 V180 H40 Z M50 180 V240 M290 180 V240" ${B}/>
<path d="M70 170 L90 110 H260 L270 170 Z" ${B}/>
${castelo(170, 158, 0.32)}
${lapis(226, 120, -20)}
<path d="M250 110 l6 -8 M262 120 l8 -4"/>
${g(340, 240, theo("cima"))}
<ellipse cx="340" cy="156" rx="3" ry="4"/>
`);

svg(LA + "2.svg", "O desenho de Theo, feito à mão, com a família torta e o cachorro de orelha caída", `
${papel(40, 240, 320, 210)}
<path d="M60 60 q4 -6 8 0 q4 6 8 0 M330 60 q-4 -6 -8 0" />
<circle cx="320" cy="70" r="16"/><path d="M320 46 v-6 M342 70 h6 M300 70 h-6 M336 54 l4 -4"/>
${g(110, 214, pessoa({ cabelo: "curto", roupa: "calca", braco: "frente", extra: `<path d="M-8 -104 q4 -3 8 0 q4 -3 8 0"/>` }), "rotate(-5)")}
${g(180, 216, theo("abertos"), "rotate(3)")}
${g(250, 214, pessoa({ cabelo: "comprido", roupa: "vestido", braco: "frenteEsq", oculos: true }), "rotate(-4)")}
${g(310, 216, `<path d="M-18 -16 v16 M-8 -16 v16 M8 -16 v16 M18 -16 v16"/><ellipse cx="0" cy="-24" rx="24" ry="13" ${B}/><circle cx="24" cy="-38" r="11" ${B}/><path d="M18 -48 l-2 -12 l8 8 M30 -46 q8 4 6 14" ${B}/><circle cx="26" cy="-40" r="1.4" ${C}/><circle cx="34" cy="-36" r="2" ${C}/>`)}
${chao(236, 0)}
`);

svg(LA + "capa.svg", "O lápis mágico com uma estrelinha na ponta e o menino Theo desenhando", `
${papel(40, 280, 200, 120)}
${casinha(110, 270, 0.6)}<circle cx="200" cy="190" r="12"/>
${lapis(170, 40, 30, 1.3)}
<path d="M150 40 l-6 -8 M136 56 l-10 -2 M200 30 l4 -8"/>
${chao(282, 0)}
${g(320, 286, theo("frenteEsq"), "scale(1.4)")}
`, 300);
