// Gerador dos SVGs dos contos de fadas do segundo lote. Uso: node desenhos/fadas2.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, pessoa, chao, estrelas, lua, castelo, casinha, flor, pinheiro, agua, aguaCheia, lobo, galinha, pato, cachorro, gato, burro, galo, rato, vaca } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";

// ---------- Chapeuzinho ----------
const CV = pasta("chapeuzinho-vermelho");
const chapeuzinho = (braco) => pessoa({ crianca: true, cabelo: "trancas", chapeu: "capuz", roupa: "vestido", braco });
const cesta = (x, y) => `<path d="M${x - 10} ${y} h20 l-3 12 h-14 Z" ${B}/><path d="M${x - 8} ${y} q8 -12 16 0"/>`;
const loboEmPe = `${lobo}`;

svg(CV + "1.svg", "Chapeuzinho colhendo flores fora da trilha, e o lobo espiando atrás de uma árvore", `
${pinheiro(40, 220, 1.3)}${pinheiro(370, 226, 1.4)}
${chao(232)}
<path d="M120 240 Q200 226 300 250" stroke-dasharray="6 8"/>
${arvore(300, 236, 1.5)}
${g(300, 200, loboEmPe, "scale(-0.9 0.9)")}
${g(170, 236, chapeuzinho("frente"))}
${cesta(146, 214)}
${flor(200, 240)}${flor(220, 244, 0.8)}${flor(110, 244, 0.9)}
`);

svg(CV + "2.svg", "O lobo vestido com a touca da vovó, deitado na cama, e Chapeuzinho espantada", `
<path d="M300 40 h70 v60 h-70 Z M335 40 v60 M300 70 h70"/>
${chao(240, 0)}
<path d="M40 190 H260 V204 H40 Z M50 204 V240 M250 204 V240 M40 190 V150 M260 190 V170" ${B}/>
<path d="M100 190 Q100 172 150 172 H260 V190 Z" ${B}/>
${g(80, 182, `<path d="M-14 -4 L-12 -30 L-2 -18 L6 -30 L8 -6 L30 2 L8 10 Q-12 12 -14 -4 Z" ${B}/><path d="M-20 -14 Q-4 -40 14 -16 Q4 -22 -20 -14 Z" ${B}/><circle cx="2" cy="0" r="1.6" fill="currentColor"/><circle cx="29" cy="2" r="2" fill="currentColor"/><path d="M14 8 l3 4 l3 -4"/>`, "scale(1.3)")}
${g(320, 244, chapeuzinho("cima"))}
`);

svg(CV + "capa.svg", "Chapeuzinho Vermelho com a cesta, andando pela trilha da floresta", `
${sol(330, 60)}
${pinheiro(50, 250, 1.6)}${pinheiro(110, 240, 1.1)}${pinheiro(350, 256, 1.7)}
${chao(280)}
<path d="M120 300 Q200 270 280 300" stroke-dasharray="6 8"/>
${g(200, 286, chapeuzinho("frente"), "scale(1.8)")}
${cesta(250, 186)}
${flor(130, 290)}${flor(280, 294, 0.8)}
`, 300);

// ---------- Gata Borralheira ----------
const GB = pasta("a-gata-borralheira");
const cinderela = (braco, festa = false) => pessoa({ cabelo: festa ? "coque" : "rabo", roupa: "vestido", braco });
const fada = pessoa({ cabelo: "coque", chapeu: "capuz", roupa: "manto", braco: "frente", oculos: false });
const carruagem = `<circle cx="-36" cy="-14" r="14" ${B}/><circle cx="36" cy="-14" r="14" ${B}/><path d="M-36 -14 l10 -8 M36 -14 l-10 -8"/><path d="M-50 -30 Q-56 -90 0 -96 Q56 -90 50 -30 Z" ${B}/><path d="M-30 -32 Q-34 -80 0 -86 M30 -32 Q34 -80 0 -86 M0 -96 v-8 M-14 -70 h28 v20 h-28 Z"/>`;

svg(GB + "1.svg", "A fada madrinha transformando a abóbora em carruagem com a varinha", `
${lua(350, 40)}${estrelas([[60, 40], [140, 26], [260, 50]])}
${chao(232)}
${g(110, 236, fada)}
<path d="M138 132 L176 108"/>${p.estrela(180, 104, 8)}
<path d="M196 112 l8 -4 M190 92 l4 -8 M200 124 l10 2"/>
${g(270, 232, carruagem, "scale(1.2)")}
${g(330, 234, rato, "scale(0.9)")}${g(350, 238, rato, "scale(0.7)")}
`);

const escada = `<path d="M0 260 L60 220 H400 M40 260 L100 220 M80 260 L140 220 M120 260 L180 220 M160 260 L220 220 M200 260 L260 220"/>`;
svg(GB + "2.svg", "Cinderela fugindo pela escadaria do palácio, e o sapatinho ficando no degrau", `
${castelo(300, 150, 0.9)}
${lua(60, 40)}${estrelas([[120, 30], [180, 60]])}
<circle cx="300" cy="60" r="14"/><path d="M300 60 v-8 M300 60 h6"/>
<path d="M0 150 H400"/>
<path d="M0 260 L70 150 H400 V260 Z" ${B} stroke="none"/>
<path d="M30 260 L80 180 H400 M60 260 L104 190 M100 260 L132 200 M140 260 L162 210 M180 260 L194 222 M220 260 L226 234"/>
${g(110, 196, cinderela("abertos", true))}
<path d="M200 226 l12 -2 l4 -6 l4 8 Z" ${B}/>
`);

svg(GB + "capa.svg", "Cinderela com vestido de baile diante do castelo", `
${castelo(200, 190, 1.1)}
${estrelas([[40, 40], [360, 50], [320, 100], [70, 110]])}${lua(340, 40, 14)}
${chao(282, 0)}
${g(200, 286, cinderela("cintura", true), "scale(1.5)")}
<path d="M168 286 h-6 l-4 -6 l4 -2 Z M232 286 h6 l4 -6 l-4 -2 Z" ${B}/>
`, 300);

// ---------- Patinho feio ----------
const PF = pasta("o-patinho-feio");
const patinhoFeio = `<path d="M-4 0 v-8 M4 0 v-8"/><path d="M-20 -16 Q-22 -30 -8 -26 Q4 -32 16 -24 Q20 -10 0 -8 Q-18 -8 -20 -16 Z" ${B}/><path d="M10 -26 Q14 -46 18 -50" stroke-width="5"/><path d="M10 -26 Q14 -46 18 -50" stroke="#FFFFFF" stroke-width="1.5"/><circle cx="20" cy="-52" r="6" ${B}/><path d="M25 -52 l7 1 l-7 3 Z" ${B}/><circle cx="21" cy="-53" r="1" ${C}/><path d="M-12 -18 l4 -4 l4 4 l4 -4"/>`;
const cisne = `<path d="M-30 0 Q-36 -20 -14 -18 Q6 -30 24 -14 Q30 0 0 2 Q-24 2 -30 0 Z" ${B}/><path d="M16 -16 Q8 -50 22 -60 Q34 -64 36 -54" stroke-width="5"/><path d="M16 -16 Q8 -50 22 -60 Q34 -64 36 -54" stroke="#FFFFFF" stroke-width="1.5"/><path d="M36 -56 l10 2 l-10 4 Z" ${B}/><circle cx="30" cy="-57" r="1.2" ${C}/><path d="M-20 -10 q12 -10 30 -2"/>`;

svg(PF + "1.svg", "O patinho cinzento sozinho, olhando os irmãos amarelos nadarem juntos", `
${sol(350, 40)}
<path d="M0 150 Q100 140 200 150 T400 146"/>
${aguaCheia(160, 4)}
${g(120, 176, pato)}${g(160, 184, pato, "scale(0.9)")}${g(200, 178, pato)}${g(240, 186, pato, "scale(0.8)")}
${g(330, 210, patinhoFeio, "scale(1.2)")}
${agua(196, 3)}
<path d="M20 160 q-4 -30 4 -50 M30 160 q4 -24 0 -40 M380 160 q-4 -30 2 -44"/>
`);

svg(PF + "2.svg", "O cisne branco olhando o próprio reflexo na água, com os outros cisnes chegando", `
${sol(70, 50)}${nuvem(300, 40)}
<path d="M0 130 Q100 120 200 130 T400 126"/>
${aguaCheia(140, 3)}
${g(200, 180, cisne, "scale(1.4)")}
${g(200, 192, cisne, "scale(1.4 -1.1)")}
${g(70, 166, cisne, "scale(0.8)")}${g(340, 162, cisne, "scale(-0.7 0.7)")}
${agua(200, 3)}${agua(230, 3)}
`);

svg(PF + "capa.svg", "O patinho feio e, ao lado, o cisne em que ele se transformou", `
${sol(330, 60)}
<path d="M0 170 Q100 160 200 170 T400 166"/>
${aguaCheia(190, 4)}
${g(110, 240, patinhoFeio, "scale(2.2)")}
${g(280, 236, cisne, "scale(2)")}
${agua(250, 4)}
`, 300);

// ---------- Pé de feijão ----------
const PJ = pasta("joao-e-o-pe-de-feijao");
const joao = (braco) => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco });
const feijao = (x, base, topo) => {
  let d = `M${x} ${base}`;
  for (let y = base, i = 0; y > topo; y -= 30, i++) d += ` Q${x + (i % 2 ? -20 : 20)} ${y - 15} ${x} ${y - 30}`;
  const folhas = [];
  for (let y = base - 20, i = 0; y > topo + 10; y -= 34, i++) folhas.push(`<path d="M${x} ${y} q${i % 2 ? -26 : 26} -6 ${i % 2 ? -34 : 34} -22 q${i % 2 ? 4 : -4} 16 ${i % 2 ? 34 : -34} 22 Z" ${B}/>`);
  return `<path d="${d}" stroke-width="6"/><path d="${d}" stroke="#FFFFFF" stroke-width="2"/>${folhas.join("")}`;
};

svg(PJ + "1.svg", "João subindo pelo pé de feijão gigante, entre as folhas, em direção às nuvens", `
${nuvem(200, 30, 1.8)}${nuvem(60, 60)}${nuvem(340, 70)}
${feijao(200, 260, 30)}
${g(214, 170, joao(`<path d="M-10 -60 Q-6 -80 -12 -90 M10 -60 Q20 -74 16 -88"/>`), "scale(0.9)")}
${passaro(80, 140)}${passaro(300, 160)}
${casinha(330, 250, 0.5)}
`);

svg(PJ + "2.svg", "João e a mãe cortando o pé de feijão com o machado, e a galinha ao lado", `
${nuvem(260, 30, 1.6)}
${chao(236)}
${g(10, 0, feijao(190, 236, 20), "rotate(8 190 236)")}
${g(130, 240, pessoa({ cabelo: "coque", roupa: "vestido", braco: "frente" }))}
<path d="M154 150 L190 190 M184 180 l12 -2 l-2 16 Z" ${B}/>
${g(250, 240, joao("frenteEsq"))}
${g(320, 240, galinha, "scale(1.3)")}
${p.casinha(360, 236, 0.5)}
`);

svg(PJ + "capa.svg", "O pé de feijão gigante subindo até as nuvens, com o castelo lá em cima", `
${nuvem(180, 70, 2.2)}${nuvem(300, 60, 1.6)}
${castelo(200, 84, 0.45)}
${feijao(120, 290, 60)}
${chao(290, 0)}
${g(170, 292, joao("acenando"), "scale(1.2)")}
${g(330, 292, vaca, "scale(0.9)")}
`, 300);

// ---------- Roupa nova do rei ----------
const RR = pasta("a-roupa-nova-do-rei");
const tecelao = (braco) => pessoa({ cabelo: "careca", barba: true, roupa: "tunica", braco });
const tear = `<path d="M-50 0 V-90 M50 0 V-90 M-56 -90 H56 M-50 -20 H50 M-40 -90 V-20 M-20 -90 V-20 M0 -90 V-20 M20 -90 V-20 M40 -90 V-20"/>`;
const reiCeroulas = (braco) =>
  `<path d="M-14 1 h8 M6 1 h8"/><path d="M-16 -96 L-18 -40 L-10 0 L-2 0 L0 -36 L2 0 L10 0 L18 -40 L16 -96 Z" ${B}/><path d="M-17 -46 h34"/>${p.bracos(braco)}<circle cx="0" cy="-112" r="14" ${B}/><path d="M-12 -122 L-12 -136 L-6 -129 L0 -139 L6 -129 L12 -136 L12 -122 Z" ${B}/><circle cx="-5" cy="-112" r="1.6" ${C}/><circle cx="5" cy="-112" r="1.6" ${C}/><path d="M-4 -105 q4 3 8 0"/>`;

svg(RR + "1.svg", "Os dois tecelões fingindo tecer num tear vazio, e o ministro de boca aberta", `
<path d="M0 40 H400"/>
${chao(240, 0)}
${g(200, 240, tear)}
${g(110, 244, tecelao("frente"))}
${g(290, 244, tecelao("frenteEsq"))}
${g(360, 246, pessoa({ cabelo: "curto", chapeu: "cartola", roupa: "manto", braco: "cima", sorriso: false }), "scale(0.9)")}
<ellipse cx="360" cy="146" rx="3" ry="4" />
`);

svg(RR + "2.svg", "O rei desfilando de ceroulas e coroa, e o menino apontando nos ombros do pai", `
${sol(360, 40)}
<path d="M0 120 h60 v-40 h40 v40 h50 M250 120 h40 v-50 h50 v50 h60"/>
${chao(240, 0)}
${g(180, 244, reiCeroulas("cintura"), "scale(1.1)")}
${g(300, 244, pessoa({ cabelo: "curto", roupa: "calca", braco: "cima" }))}
${g(300, 132, pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco: "frenteEsq" }), "translate(0 0) scale(0.8)")}
${g(60, 244, pessoa({ cabelo: "coque", roupa: "vestido", braco: "cima" }))}
${g(110, 246, pessoa({ cabelo: "curto", roupa: "calca", braco: "baixo", sorriso: false }), "scale(0.9)")}
`);

svg(RR + "capa.svg", "O rei de coroa, todo orgulhoso, achando que está com roupa nova", `
<path d="M60 40 h280 v230 h-280 Z" />
<path d="M80 60 h240 v190 h-240 Z" />
${chao(282, 0)}
${g(200, 286, reiCeroulas("cintura"), "scale(1.6)")}
`, 300);

// ---------- Músicos de Bremen ----------
const MB = pasta("os-musicos-de-bremen");
const notas = (x, y) => `<path d="M${x} ${y} v-14 l10 -3 v14"/><circle cx="${x - 3}" cy="${y}" r="3" ${C}/><circle cx="${x + 7}" cy="${y - 3}" r="3" ${C}/>`;

svg(MB + "1.svg", "O burro, o cachorro, o gato e o galo andando juntos pela estrada", `
${sol(360, 40)}${nuvem(80, 40)}
${chao(232)}
${g(80, 236, burro, "scale(1.3)")}
${g(170, 238, cachorro, "scale(1.1)")}
${g(240, 238, gato)}
${g(310, 238, galo, "scale(1.1)")}
${notas(130, 120)}${notas(280, 150)}
${grama([[30, 252], [350, 254]])}
`);

svg(MB + "2.svg", "Os quatro bichos empilhados na janela, cantando, e os ladrões fugindo assustados", `
${lua(60, 40)}${estrelas([[130, 30], [200, 50]])}
<path d="M220 240 V80 H390 V240" ${B}/><path d="M210 80 L305 30 L400 80"/>
<path d="M250 110 h50 v50 h-50 Z"/>
${chao(240, 0)}
${g(150, 240, `${burro}`, "scale(1.2)")}
${g(152, 172, cachorro, "scale(0.9)")}
${g(162, 142, gato, "scale(0.8)")}
${g(178, 112, galo, "scale(0.8)")}
${notas(110, 80)}${notas(230, 60)}
${g(330, 244, pessoa({ cabelo: "curto", chapeu: "bone", roupa: "calca", braco: "cima" }), "scale(0.9)")}
`);

svg(MB + "capa.svg", "O burro, o cachorro, o gato e o galo empilhados, cantando", `
${lua(330, 50)}${estrelas([[60, 40], [120, 80], [270, 30], [370, 110]])}
${chao(286)}
${g(200, 288, burro, "scale(1.9)")}
${g(210, 190, cachorro, "scale(1.3)")}
${g(224, 146, gato, "scale(1.1)")}
${g(244, 104, galo, "scale(1.1)")}
${notas(120, 80)}${notas(330, 160)}
`, 300);
