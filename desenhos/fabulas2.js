// Gerador dos SVGs das fábulas do segundo lote. Uso: node desenhos/fabulas2.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, girafa, pomba, pessoa, chao, estrelas, lua, casinha, pinheiro, agua, aguaCheia, montanhas, leao, rato, raposa, corvo, galinha, lobo, ovelha, passaroPousado } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";

// ---------- Leão e ratinho ----------
const LR = pasta("o-leao-e-o-ratinho");
const rede = (x, y, l = 120, a = 90) => {
  let d = "";
  for (let i = 0; i <= l; i += 16) d += `M${x + i} ${y} Q${x + i + 6} ${y - a / 2} ${x + i} ${y - a} `;
  for (let j = 0; j <= a; j += 16) d += `M${x} ${y - j} Q${x + l / 2} ${y - j - 8} ${x + l} ${y - j} `;
  return `<path d="${d}"/>`;
};
const acacia = (x, y, s = 1) => g(x, y, `<path d="M-4 0 V-70 L-30 -96 M4 0 V-70 L30 -96 M0 -70 V-100"/><path d="M-80 -100 Q-60 -130 0 -128 Q60 -130 80 -100 Q40 -92 0 -96 Q-40 -92 -80 -100 Z" ${B}/>`, s !== 1 ? `scale(${s})` : "");

svg(LR + "1.svg", "O leão segurando o ratinho com a pata e dando risada", `
${sol(350, 40)}
${acacia(110, 230, 1.2)}
${chao(232)}
${g(220, 236, leao, "scale(1.8)")}
${g(338, 208, rato, "scale(1.1)")}
<path d="M326 222 q12 4 24 0"/>
${grama([[30, 250], [340, 252]])}
`);

svg(LR + "2.svg", "O ratinho roendo as cordas da rede para soltar o leão", `
${acacia(300, 220, 1.1)}
${chao(232)}
${g(170, 236, leao, "scale(1.6)")}
${rede(90, 236, 170, 110)}
${g(270, 236, rato, "scale(1.3)")}
<path d="M292 214 l6 -4 M294 222 l8 0"/>
`);

svg(LR + "capa.svg", "O leão e o ratinho, amigos, debaixo de uma árvore", `
${sol(70, 60)}
${acacia(260, 270, 1.6)}
${chao(282)}
${g(170, 286, leao, "scale(2.4)")}
${g(300, 286, rato, "scale(1.8)")}
<path d="M290 220 q-4 -8 2 -10 q4 -2 4 4 q0 -6 4 -4 q6 2 2 10 l-6 6 Z" ${B}/>
`, 300);

// ---------- Raposa e uvas ----------
const RU = pasta("a-raposa-e-as-uvas");
const cacho = (x, y) => `<path d="M${x} ${y - 14} v-6"/>${[[0, 0], [-6, -8], [6, -8], [-10, -16], [0, -16], [10, -16], [-4, 8], [4, 8], [0, 16]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="5" ${B}/>`).join("")}`;
const parreira = `<path d="M40 230 V80 M360 230 V80 M30 80 H370"/><path d="M30 80 q30 20 60 0 q30 20 60 0 q30 20 60 0 q30 20 60 0 q30 20 60 0 q30 20 70 0"/>`;

svg(RU + "1.svg", "A raposa pulando o mais alto que pode, tentando alcançar as uvas", `
${sol(360, 30, 12)}
${parreira}
${cacho(140, 110)}${cacho(220, 104)}${cacho(300, 112)}
${chao(232)}
${g(200, 200, raposa, "scale(1.6) rotate(-30)")}
<path d="M150 230 q6 -10 12 0 M240 230 q6 -10 12 0"/>
`);

svg(RU + "2.svg", "A girafa entregando um cacho de uvas para a raposa, e o passarinho no galho", `
${parreira}
${cacho(120, 110)}${cacho(310, 112)}
${chao(232)}
${g(260, 234, girafa, "scale(1.4)")}
${cacho(322, 92)}
${g(140, 236, raposa, "scale(1.4)")}
${g(80, 80, passaroPousado, "scale(1.1)")}
`);

svg(RU + "capa.svg", "A raposa olhando os cachos de uvas pendurados no alto", `
${sol(60, 40, 14)}
<path d="M30 290 V80 M370 290 V80 M20 80 H380"/>
<path d="M20 80 q30 20 60 0 q30 20 60 0 q30 20 60 0 q30 20 60 0 q30 20 60 0 q30 20 60 0"/>
${cacho(110, 112)}${cacho(200, 106)}${cacho(290, 114)}
${chao(286)}
${g(190, 288, raposa, "scale(2.6)")}
`, 300);

// ---------- Corvo e raposa ----------
const CR = pasta("o-corvo-e-a-raposa");
const queijo = (x, y) => `<path d="M${x - 8} ${y} l16 -6 v8 l-16 6 Z" ${B}/><circle cx="${x}" cy="${y}" r="1.2"/>`;
const galhoArvore = `<path d="M230 260 V40 M250 260 V40"/><path d="M240 120 L340 100 M240 70 L140 54"/><path d="M180 40 Q200 0 260 6 Q330 0 340 40 Q300 50 240 44 Q200 50 180 40 Z" ${B}/>`;

svg(CR + "1.svg", "A raposa elogiando o corvo, que segura o queijo no bico, lá no galho", `
${galhoArvore}
${g(320, 102, corvo, "scale(1.6)")}
${queijo(366, 64)}
${chao(236)}
${g(110, 240, raposa, "scale(1.6)")}
<path d="M210 196 q6 -6 12 0 M200 206 q8 -6 16 0"/>
`);

svg(CR + "2.svg", "O corvo abrindo o bico para cantar e o queijo caindo na boca da raposa", `
${galhoArvore}
${g(320, 102, corvo.replace('<path d="M18 -24 l10 2 l-10 4 Z"', '<path d="M18 -26 l10 -6 l-8 8 l10 4 l-12 -2 Z"'), "scale(1.6)")}
<path d="M370 50 l10 -10 M374 60 h14"/>
${queijo(330, 170)}
<path d="M332 130 v14 M330 150 v6" stroke-dasharray="3 5"/>
${chao(236)}
${g(280, 240, raposa, "scale(-1.6 1.6)")}
`);

svg(CR + "capa.svg", "O corvo no galho com o queijo, e a raposa olhando lá de baixo", `
<path d="M260 300 V40 M284 300 V40"/><path d="M272 120 L380 96 M272 80 L150 60"/>
<path d="M200 40 Q220 -4 290 4 Q370 0 380 40 Q330 52 270 46 Q230 52 200 40 Z" ${B}/>
${g(160, 66, corvo, "scale(2)")}
${queijo(214, 18)}
${chao(286)}
${g(110, 290, raposa, "scale(2.2)")}
`, 300);

// ---------- Galinha dos ovos de ouro ----------
const GO = pasta("a-galinha-dos-ovos-de-ouro");
const ninho = (x, y) => `<path d="M${x - 30} ${y} Q${x - 30} ${y - 16} ${x} ${y - 16} Q${x + 30} ${y - 16} ${x + 30} ${y} Z" ${B}/><path d="M${x - 24} ${y - 8} l10 4 M${x - 6} ${y - 12} l12 4 M${x + 12} ${y - 10} l10 4"/>`;
const ovoOuro = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${8 * s}" ry="${10 * s}" ${B}/><path d="M${x - 16 * s} ${y - 6 * s} l-6 -4 M${x + 16 * s} ${y - 6 * s} l6 -4 M${x} ${y - 18 * s} v-6 M${x - 14 * s} ${y + 6 * s} l-6 2 M${x + 14 * s} ${y + 6 * s} l6 2"/>`;
const galinheiro = `<path d="M240 230 V120 H390 V230" ${B}/><path d="M230 124 L315 80 L400 124"/><path d="M260 160 H370 M260 190 H370"/>`;

svg(GO + "1.svg", "Dona Lurdes encontrando o ovo de ouro brilhando no ninho da galinha", `
${sol(60, 40)}
${galinheiro}
${chao(232, 0)}
${ninho(300, 210)}
${ovoOuro(300, 190, 1.1)}
${g(350, 230, galinha, "scale(1.1)")}
${g(170, 236, pessoa({ cabelo: "coque", roupa: "vestido", braco: "cima" }))}
`);

svg(GO + "2.svg", "Seu Tonho gritando com a galinha assustada, e dona Lurdes preocupada", `
${galinheiro}
${chao(232, 0)}
${ninho(300, 210)}
${g(300, 200, galinha, "scale(1.2)")}
<path d="M332 150 l6 -10 M340 160 l10 -6 M280 150 l-4 -10"/>
${g(190, 236, pessoa({ cabelo: "careca", chapeu: "aba", roupa: "calca", braco: "abertos", sorriso: false }))}
<path d="M216 116 l10 -6 M218 126 h12"/>
${g(80, 236, pessoa({ cabelo: "coque", roupa: "vestido", braco: "cintura", sorriso: false }))}
`);

svg(GO + "capa.svg", "A galinha Pintada no ninho, ao lado de um ovo de ouro brilhante", `
${sol(330, 60)}
${chao(282)}
${ninho(200, 270)}
${g(190, 254, galinha, "scale(3)")}
${ovoOuro(300, 250, 1.8)}
${casinha(70, 280, 0.8)}
`, 300);

// ---------- Pastorzinho ----------
const PM = pasta("o-pastorzinho-mentiroso");
const pedro = (braco) => pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco });
const pedra = (x, y, l = 60, a = 30) => `<path d="M${x - l / 2} ${y} Q${x - l / 2 + 4} ${y - a} ${x} ${y - a} Q${x + l / 2 - 4} ${y - a} ${x + l / 2} ${y} Z" ${B}/>`;

svg(PM + "1.svg", "Pedro rindo em cima da pedra, e os moradores chegando ofegantes com vassouras", `
${sol(360, 40)}
<path d="M0 180 Q200 150 400 180"/>
${chao(240, 10)}
${g(80, 230, ovelha, "scale(0.7)")}${g(140, 236, ovelha, "scale(0.6)")}
${pedra(230, 236, 80, 36)}
${g(230, 202, pedro("cintura"))}
${g(320, 244, pessoa({ cabelo: "curto", chapeu: "bone", roupa: "calca", braco: "cima", sorriso: false }), "scale(0.9)")}
<path d="M340 130 L350 90 M346 98 l10 -6"/>
${g(370, 246, pessoa({ cabelo: "coque", roupa: "vestido", braco: "frenteEsq", sorriso: false }), "scale(0.85)")}
`);

svg(PM + "2.svg", "O lobo de verdade aparecendo entre as moitas e as ovelhas fugindo assustadas", `
${sol(70, 60, 14)}
<path d="M0 170 Q200 140 400 170"/>
${chao(240, 10)}
<path d="M20 240 Q20 200 60 200 Q100 196 104 240 Z" ${B}/>
${g(90, 238, lobo, "scale(1.4)")}
${g(230, 226, ovelha, "scale(0.8)")}${g(290, 238, ovelha, "scale(0.7)")}${g(340, 222, ovelha, "scale(0.6)")}
<path d="M210 220 h-14 M212 232 h-12 M280 240 h-14"/>
${pedra(340, 248, 70, 30)}
${g(340, 220, pedro("cima"))}
`);

svg(PM + "capa.svg", "O pastorzinho Pedro com o cajado, no alto do morro, entre as ovelhas", `
${sol(320, 60)}${nuvem(80, 60)}
${montanhas(220)}
${chao(282, 10)}
${g(200, 284, pedro("frente"), "scale(1.6)")}
<path d="M246 284 V140 q0 -16 -14 -14"/>
${g(80, 280, ovelha, "scale(0.9)")}${g(320, 284, ovelha, "scale(-0.9 0.9)")}
`, 300);

// ---------- Formiga e pomba ----------
const FP = pasta("a-formiga-e-a-pomba");
const formiga = `<path d="M-18 -10 l-6 10 M-8 -10 l-2 10 M4 -12 l4 12 M10 -12 l10 12"/><ellipse cx="-20" cy="-16" rx="12" ry="9" ${B}/><ellipse cx="0" cy="-18" rx="8" ry="6" ${B}/><circle cx="14" cy="-24" r="8" ${B}/><circle cx="17" cy="-26" r="1.3" ${C}/><path d="M16 -31 q4 -10 12 -12 M12 -31 q0 -10 6 -14"/>`;
const folha = (x, y, s = 1) => g(x, y, `<path d="M-24 0 Q0 -16 24 0 Q0 12 -24 0 Z" ${B}/><path d="M-20 0 H22"/>`, s !== 1 ? `scale(${s})` : "");

svg(FP + "1.svg", "A pomba jogando uma folha na água para a formiguinha subir", `
${arvore(320, 150, 1.4)}
<path d="M0 150 H400"/>
${g(260, 76, pomba(0, 0, false), "scale(1.4)")}
<path d="M240 90 L220 130" stroke-dasharray="3 5"/>
${aguaCheia(170, 5)}
${folha(200, 212, 1.6)}
${g(200, 206, formiga, "scale(0.8)")}
${agua(230, 4)}
<path d="M20 160 q-4 -30 4 -50 M380 160 q4 -20 0 -30"/>
`);

svg(FP + "2.svg", "A formiga picando o pé do caçador, e a pomba voando para longe", `
${arvore(100, 236, 1.8)}
${chao(236)}
${g(220, 240, pessoa({ cabelo: "curto", chapeu: "aba", roupa: "calca", braco: "cima", sorriso: false }))}
<path d="M190 120 Q220 80 252 120"/>
<path d="M190 120 l6 10 M252 120 l-6 10 M206 104 l8 14 M236 104 l-8 14"/>
<path d="M240 214 l10 -6 M244 226 l12 -2"/>
${g(238, 240, formiga, "scale(0.7)")}
${g(330, 60, pomba(0, 0, false), "scale(1.2)")}
${passaro(360, 40)}
`);

svg(FP + "capa.svg", "A pomba e a formiga, amigas, na beira do riacho", `
${sol(60, 60)}
${arvore(300, 210, 1.8)}
<path d="M0 210 H400"/>
${g(290, 196, pomba(0, 0, false), "scale(2.2)")}
${g(150, 210, formiga, "scale(2.6)")}
${aguaCheia(240, 5)}
${folha(110, 270, 1.4)}
${agua(266, 4)}
`, 300);
