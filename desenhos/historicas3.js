// Gerador dos SVGs dos contos históricos do terceiro lote. Uso: node desenhos/historicas3.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, pessoa, chao, estrela, estrelas, lua, agua, casinha, flor, palmeira, montanhas, galinha, boi, cachorro } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const bigode = `<path d="M-8 -105 q4 -3 8 0 q4 -3 8 0"/>`;
const jaleco = (o = {}) => pessoa({ roupa: "calca", extra: `<path d="M-6 -96 l6 10 l6 -10 M0 -86 v40 M-18 -46 L-20 -30 M18 -46 L20 -30"/>${o.extra ?? ""}`, ...o, extra: `<path d="M-6 -96 l6 10 l6 -10 M0 -86 v40"/>${o.extra ?? ""}` });
const mosquito = (x, y, s = 1) => g(x, y, `<path d="M-10 0 L10 0 M-6 0 l-8 10 M0 0 l-2 12 M6 0 l6 10 M10 0 l8 -2"/><ellipse cx="-4" cy="-2" rx="10" ry="3" ${B}/><path d="M-2 -4 q-10 -14 -2 -16 q6 6 2 16 M2 -4 q10 -14 14 -8 q-6 8 -14 8" ${B}/>`, s !== 1 ? `scale(${s})` : "");
const microscopio = (x, y) => `<path d="M${x - 18} ${y} h36 v-6 h-36 Z M${x - 4} ${y - 6} v-14 M${x - 10} ${y - 20} h20 v-4 h-20 Z M${x + 4} ${y - 24} L${x + 14} ${y - 60} M${x + 8} ${y - 24} L${x + 18} ${y - 58} M${x + 10} ${y - 62} h12 v-6 h-12 Z" ${B}/><path d="M${x + 10} ${y - 30} q12 -2 12 -12"/>`;
const lupa = (x, y) => `<circle cx="${x}" cy="${y}" r="10" ${B}/><path d="M${x + 7} ${y + 7} l12 12" stroke-width="4"/>`;
const vela = (x, y) => `<path d="M${x - 5} ${y} h10 v-20 h-10 Z" ${B}/><path d="M${x} ${y - 20} q-5 -7 0 -14 q5 7 0 14 Z" ${B}/><path d="M${x - 12} ${y - 30} l-5 -3 M${x + 12} ${y - 30} l5 -3 M${x} ${y - 40} v-5"/>`;
const livroAberto = (x, y, s = 1) => g(x, y, `<path d="M0 0 L-24 -6 L-24 -30 L0 -24 Z M0 0 L24 -6 L24 -30 L0 -24 Z" ${B}/><path d="M-20 -22 l16 4 M-20 -16 l16 4 M4 -18 l16 -4 M4 -12 l16 -4"/>`, s !== 1 ? `scale(${s})` : "");
const mesa = (x1, x2, y) => `<path d="M${x1} ${y} H${x2} V${y + 10} H${x1} Z M${x1 + 10} ${y + 10} V240 M${x2 - 10} ${y + 10} V240" ${B}/>`;

// ---------- Oswaldo Cruz ----------
const OC = pasta("oswaldo-cruz");
const oswaldo = (braco, extra = "") => jaleco({ cabelo: "curto", braco, extra: bigode + extra });
svg(OC + "1.svg", "Oswaldo Cruz, de bigode e jaleco, olhando um mosquito pela lupa", `
${chao(240, 0)}
${mesa(220, 380, 180)}${microscopio(300, 180)}
${g(150, 244, oswaldo("frente"), "scale(1.1)")}
${lupa(196, 128)}
${mosquito(226, 110, 1.4)}
<path d="M210 96 q4 -6 8 0 M240 96 q4 -6 8 0" stroke-dasharray="2 3"/>
`);
const balde = (x, y) => `<path d="M${x - 12} ${y} l-4 -22 h32 l-4 22 Z" ${B}/><path d="M${x - 14} ${y - 22} q14 -14 28 0"/>`;
svg(OC + "2.svg", "As brigadas mata-mosquitos esvaziando vasos e baldes com água parada", `
${sol(360, 36)}
${casinha(80, 236, 0.9)}
${chao(240, 0)}
${g(200, 244, pessoa({ cabelo: "curto", chapeu: "bone", roupa: "calca", braco: "frente" }))}
<path d="M226 150 l20 10 l-6 16 l-20 -10 Z" ${B}/><path d="M240 176 q6 14 4 30 M246 178 q8 12 8 28" stroke-dasharray="3 4"/>
${g(320, 244, pessoa({ cabelo: "curto", chapeu: "bone", roupa: "calca", braco: "frenteEsq" }))}
${balde(270, 240)}${flor(360, 240)}
${mosquito(150, 120)}${mosquito(370, 100, 0.8)}<path d="M140 110 l20 20 M160 110 l-20 20"/>
`);
svg(OC + "capa.svg", "Oswaldo Cruz de jaleco, com o castelo de Manguinhos ao fundo", `
${sol(70, 60)}
<path d="M220 280 V140 H360 V280 Z M240 140 V110 H270 V140 M310 140 V110 H340 V140" ${B}/><path d="M250 110 v-10 M325 110 v-10 M260 180 h20 v20 h-20 Z M300 180 h20 v20 h-20 Z M280 280 v-40 h20 v40"/>
<path d="M245 100 q10 -16 20 0 M310 100 q15 -16 30 0" />
${chao(282, 0)}
${g(130, 286, oswaldo("cintura"), "scale(1.5)")}
`, 300);

// ---------- Carlos Chagas ----------
const CC = pasta("carlos-chagas");
const chagas = (braco) => jaleco({ cabelo: "curto", braco, extra: bigode });
const barbeiro = (x, y, s = 1) => g(x, y, `<ellipse cx="0" cy="0" rx="14" ry="7" ${B}/><path d="M-6 -6 v12 M2 -6 v12"/><path d="M14 0 l8 -2 M22 -2 l6 -8 M22 -2 l6 6"/><path d="M-8 -6 l-6 -8 M0 -6 l0 -10 M8 -6 l6 -8 M-8 6 l-6 8 M0 6 l0 10 M8 6 l6 8"/>`, s !== 1 ? `scale(${s})` : "");
svg(CC + "1.svg", "Carlos Chagas no vagão-laboratório, olhando no microscópio, com um barbeiro num vidrinho", `
<path d="M20 230 V60 Q200 30 380 60 V230 Z" ${B}/>
<circle cx="70" cy="244" r="14" ${B}/><circle cx="330" cy="244" r="14" ${B}/>
<path d="M0 258 H400"/>
<path d="M260 80 h80 v50 h-80 Z M300 80 v50"/>
${mesa(170, 330, 170).replace(/V240/g, "V230")}
${microscopio(230, 170)}
<path d="M290 170 v-26 h18 v26 Z" ${B}/>${barbeiro(299, 156, 0.5)}
${g(120, 230, chagas("frente"))}
`);
const pauapique = `<path d="M60 240 V100 H300 V240 Z" ${B}/><path d="M40 106 L180 40 L320 106" ${B}/><path d="M80 120 l20 20 M140 110 l-10 30 M200 150 l30 10 M100 190 l20 -10 M240 200 l20 20 M160 210 l-20 10 M90 150 h20 M250 130 v20"/><path d="M150 240 V170 H200 V240"/>`;
svg(CC + "2.svg", "Uma casa de pau a pique com frestas na parede, e o barbeiro escondido numa delas", `
${lua(360, 40)}${estrelas([[30, 30], [340, 100]])}
${pauapique}
${barbeiro(222, 150, 1.1)}
${chao(240, 0)}
${g(350, 244, chagas("frenteEsq"), "scale(0.9)")}
`);
svg(CC + "capa.svg", "Carlos Chagas de jaleco, segurando um vidrinho com um barbeiro", `
${chao(282, 0)}
${g(310, 286, g(-200, -240, pauapique), "scale(0.9)")}
${g(140, 286, chagas(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -100 30 -118"/>`), "scale(1.5)")}
<path d="M178 104 v-30 h20 v30 Z" ${B}/>${barbeiro(188, 92, 0.55)}
`, 300);

// ---------- Luiz Gama ----------
const LG = pasta("luiz-gama");
const luiz = (braco, crianca = false) => pessoa({ cabelo: "cacheado", barba: !crianca, crianca, roupa: crianca ? "bermuda" : "calca", braco, extra: crianca ? "" : `<path d="M-6 -96 l6 8 l6 -8 M0 -88 v40"/>` });
svg(LG + "1.svg", "O jovem Luiz Gama aprendendo a ler, à luz de vela, com um livro aberto", `
<path d="M300 40 h60 v60 h-60 Z M330 40 v60 M300 70 h60"/>${lua(345, 56, 8)}
${chao(240, 0)}
${mesa(110, 310, 180)}
${vela(270, 180)}
${livroAberto(200, 178, 1.2)}
${g(170, 236, pessoa({ cabelo: "cacheado", roupa: "calca", braco: "frente" }))}
`);
svg(LG + "2.svg", "Luiz Gama falando no tribunal, de pé, com firmeza, e uma família livre ao lado", `
<path d="M20 240 V40 M380 240 V40 M10 40 H390"/>
${g(320, 236, pessoa({ cabelo: "careca", barba: true, roupa: "manto", braco: "baixo", sorriso: false }), "scale(0.9)")}
<path d="M260 170 H380 V240 H260 Z" ${B}/><path d="M255 160 H385 V170 H255 Z" ${B}/>
${chao(240, 0)}
${g(170, 244, luiz("acenando"))}
${g(60, 244, pessoa({ cabelo: "coque", roupa: "vestido", braco: "frente" }), "scale(0.9)")}${g(100, 244, pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco: "frenteEsq" }), "scale(0.9)")}
`);
svg(LG + "capa.svg", "Luiz Gama de barba, segurando um livro de leis", `
${chao(282, 0)}
<path d="M40 280 V60 M360 280 V60 M30 60 H370"/>
${g(200, 286, luiz("frente"), "scale(1.6)")}
<path d="M240 140 h30 v40 h-30 Z M244 150 h22 M244 158 h22" ${B}/>
`, 300);

// ---------- Pelé ----------
const PE = pasta("pele-e-a-promessa");
const bola = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" ${B}/><path d="M${x - r * 0.6} ${y - r * 0.3} q${r * 0.6} ${r * 0.6} ${r * 1.2} 0 M${x} ${y - r} v${r * 0.7}"/>`;
const crianca = (o) => pessoa({ crianca: true, roupa: "bermuda", ...o });
svg(PE + "1.svg", "O menino Pelé jogando bola de meia na rua de terra com os amigos", `
${sol(360, 36)}
${casinha(60, 210, 0.7)}${casinha(330, 214, 0.6)}
${chao(240, 6)}
<path d="M300 240 v-30 h30 v30 M300 210 h30" />
${g(170, 244, crianca({ cabelo: "curto", braco: "abertos" }))}
<path d="M164 216 l14 10"/>
${bola(210, 228, 9)}<path d="M206 220 l-4 -6" />
${g(110, 244, crianca({ cabelo: "espetado", braco: "cima" }), "scale(0.9)")}${g(260, 244, crianca({ cabelo: "cacheado", braco: "frenteEsq" }), "scale(0.9)")}
`);
const camisa = (n) => `<path d="M-4 -80 h8 M-6 -70 h12"/><text></text>`;
svg(PE + "2.svg", "Pelé jovem, com a camisa da seleção, comemorando com os braços para cima", `
<path d="M0 120 Q200 60 400 120"/>
${[30, 60, 90, 120, 280, 310, 340, 370].map((x, i) => `<circle cx="${x}" cy="${100 - Math.abs(200 - x) / 10}" r="7" ${B}/>`).join("")}
<path d="M40 200 V140 H120 V200 M50 140 V200 M60 140 V200 M70 140 V200 M80 140 V200 M90 140 V200 M100 140 V200 M110 140 V200 M40 150 H120 M40 165 H120 M40 180 H120"/>
${chao(240, 0)}
${g(220, 244, pessoa({ cabelo: "curto", roupa: "bermuda", braco: "cima", extra: `<path d="M-10 -80 h20 M-14 -70 h28" /><circle cx="0" cy="-62" r="4"/>` }), "scale(1.1)")}
${bola(300, 232, 9)}
`);
svg(PE + "capa.svg", "O menino Pelé chutando uma bola feita de meia", `
${sol(320, 60)}
${chao(282, 6)}
${g(170, 286, crianca({ cabelo: "curto", braco: "abertos" }), "scale(1.8)")}
${bola(270, 250, 16)}<path d="M262 236 q-4 -10 2 -16 M276 236 q6 -10 0 -16"/>
<path d="M290 240 h20 M292 254 h22 M290 268 h16"/>
`, 300);

// ---------- Chiquinha Gonzaga ----------
const CG = pasta("chiquinha-gonzaga");
const chiquinha = (braco) => pessoa({ cabelo: "coque", roupa: "vestido", braco });
const notas = (x, y) => `<path d="M${x} ${y} v-14 l10 -3 v14"/><circle cx="${x - 3}" cy="${y}" r="3" ${C}/><circle cx="${x + 7}" cy="${y - 3}" r="3" ${C}/>`;
const piano = (x, y) => `<path d="M${x} ${y} V${y - 70} H${x + 140} V${y} Z" ${B}/><path d="M${x} ${y - 40} H${x + 140} M${x + 10} ${y} V${y + 30} M${x + 130} ${y} V${y + 30}"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => `<path d="M${x + 6 + i * 10} ${y - 40} v14"/>`).join("")}`;
svg(CG + "1.svg", "Chiquinha Gonzaga tocando piano, com as notas musicais saindo pelo ar", `
${chao(240, 0)}
${piano(180, 210)}
${g(140, 240, chiquinha("frente"))}
${notas(220, 90)}${notas(260, 70)}${notas(300, 100)}${notas(340, 80)}
`);
svg(CG + "2.svg", "O grupo de carnaval desfilando na rua, com bandeira, cantando a marchinha", `
<path d="M0 30 Q100 50 200 30 Q300 50 400 30"/>${[40, 100, 160, 240, 300, 360].map((x) => `<path d="M${x - 8} ${38} l8 14 l8 -14" ${B}/>`).join("")}
${chao(240, 0)}
${g(80, 244, pessoa({ cabelo: "curto", roupa: "calca", braco: "cima", extra: `<path d="M24 -134 V-180 M24 -180 h40 v26 h-40" fill="#FFFFFF"/>` }))}
${g(160, 244, chiquinha("acenando"))}${g(230, 244, pessoa({ cabelo: "comprido", roupa: "vestido", braco: "cima" }))}${g(300, 244, pessoa({ cabelo: "cacheado", roupa: "calca", braco: "abertos" }))}${g(360, 244, pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco: "cima" }))}
${notas(130, 80)}${notas(280, 70)}
`);
svg(CG + "capa.svg", "Chiquinha Gonzaga regendo com a batuta, cercada de notas musicais", `
${chao(282, 0)}
${g(200, 286, chiquinha(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -100 34 -120"/><path d="M34 -120 L60 -150"/>`), "scale(1.6)")}
${notas(60, 90)}${notas(110, 60)}${notas(310, 70)}${notas(350, 120)}${notas(80, 160)}
`, 300);

// ---------- Cora Coralina ----------
const CO = pasta("cora-coralina");
const cora = (braco) => pessoa({ cabelo: "coque", roupa: "vestido", oculos: true, braco });
const fogao = (x, y) => `<path d="M${x} ${y} V${y - 50} H${x + 120} V${y} Z" ${B}/><path d="M${x + 20} ${y} v-24 h30 v24" /><path d="M${x + 28} ${y - 6} q4 -12 8 -4 q4 -10 8 4"/><path d="M${x + 90} ${y - 50} v-60 h16 v60"/>`;
const tacho = (x, y) => `<path d="M${x - 30} ${y} Q${x} ${y + 24} ${x + 30} ${y} Z" ${B}/><path d="M${x - 34} ${y} h68"/><path d="M${x - 10} ${y - 4} q4 -12 0 -20 M${x + 6} ${y - 4} q4 -12 0 -20"/>`;
svg(CO + "1.svg", "Cora Coralina mexendo o tacho de doce no fogão a lenha", `
${chao(240, 0)}
${fogao(170, 240)}${tacho(220, 190)}
<path d="M226 160 L196 120"/>
${g(150, 244, cora(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -100 46 -120"/>`))}
<path d="M40 100 h50 v40 h-50 Z M50 140 v-14 h30 v14" />
`);
svg(CO + "2.svg", "Cora Coralina, velhinha de óculos, escrevendo no caderno na janela da casa da ponte", `
<path d="M0 220 Q100 180 200 220 Q300 180 400 220"/>
<path d="M0 240 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0"/>
<path d="M140 180 V60 H380 V180" ${B}/><path d="M130 64 L260 20 L390 64"/>
<path d="M180 90 h100 v90 h-100 Z" ${B}/>
${g(230, 194, cora("frente"), "scale(0.8)")}
<path d="M248 120 h22 l-2 10 h-22 Z" ${B}/><path d="M262 116 l8 -12"/>
<path d="M310 100 h40 v40 h-40 Z M330 100 v40 M310 120 h40"/>
`);
svg(CO + "capa.svg", "Cora Coralina de óculos e cabelos brancos, com um caderno de poemas", `
${chao(282, 0)}
${g(200, 286, cora(`<path d="M-14 -90 Q-20 -70 0 -66 M14 -90 Q20 -70 0 -66"/>`), "scale(1.6)")}
${livroAberto(200, 186, 1.3)}
${tacho(330, 280)}${flor(60, 282, 1.2)}
`, 300);

// ---------- Irmã Dulce ----------
const ID = pasta("irma-dulce");
const dulce = (braco) => pessoa({ cabelo: "veu", roupa: "manto", braco, extra: `<path d="M-6 -98 h12"/>` });
const galinheiro = (x, y, s = 1) => g(x, y, `<path d="M-80 0 V-60 H80 V0" ${B}/><path d="M-90 -56 L0 -90 L90 -56"/>${[-70, -50, -30, -10, 10, 30, 50, 70].map((dx) => `<path d="M${dx} 0 V-60"/>`).join("")}<path d="M-80 -30 H80"/>`, s !== 1 ? `scale(${s})` : "");
svg(ID + "1.svg", "Irmã Dulce, pequenina, de hábito, olhando para o galinheiro do convento", `
${sol(360, 36)}
<path d="M20 240 V80 H120 V240 M10 84 L70 40 L130 84 M70 40 V20 M64 28 h12" ${B}/>
${galinheiro(270, 240)}
${g(250, 238, galinha, "scale(0.7)")}${g(310, 240, galinha, "scale(0.6)")}
${chao(240, 0)}
${g(160, 244, dulce("frente"), "scale(0.8)")}
`);
svg(ID + "2.svg", "O hospital grande, com muitas janelas, e Irmã Dulce na porta acolhendo um senhor", `
${sol(60, 36)}
<path d="M120 240 V60 H380 V240" ${B}/>
${[140, 190, 240, 290, 340].map((x) => [80, 120, 160].map((y) => `<path d="M${x} ${y} h24 v24 h-24 Z"/>`).join("")).join("")}
<path d="M230 240 V200 H270 V240"/><path d="M244 50 h12 M250 44 v12"/>
${chao(240, 0)}
${g(200, 244, dulce("frente"), "scale(0.8)")}
${g(130, 244, pessoa({ cabelo: "careca", barba: true, roupa: "calca", braco: "frente", extra: `<path d="M30 -60 V0" />` }), "scale(0.9)")}
`);
svg(ID + "capa.svg", "Irmã Dulce sorrindo, de hábito, com o galinheiro ao lado", `
${sol(330, 50)}
${galinheiro(300, 282, 0.9)}
${chao(282, 0)}
${g(160, 286, dulce("abertos"), "scale(1.6)")}
${g(330, 280, galinha, "scale(0.8)")}
`, 300);

// ---------- Mestre Vitalino ----------
const MV = pasta("mestre-vitalino");
const vitalino = (braco, crianca = false) => pessoa({ crianca, cabelo: "curto", chapeu: crianca ? "" : "aba", roupa: crianca ? "bermuda" : "calca", braco });
const panela = (x, y, s = 1) => g(x, y, `<path d="M-20 0 Q-26 -24 -14 -30 H14 Q26 -24 20 0 Z" ${B}/><path d="M-14 -30 q14 -6 28 0 M-24 -18 h-6 M24 -18 h6"/>`, s !== 1 ? `scale(${s})` : "");
const bonequinho = (x, y, s = 0.35) => g(x, y, pessoa({ cabelo: "curto", chapeu: "aba", roupa: "calca", braco: "baixo" }), `scale(${s})`);
svg(MV + "1.svg", "O menino Vitalino modelando um boizinho de barro, ao lado da mãe com as panelas", `
${sol(360, 36)}
${chao(240, 0)}
${panela(60, 240)}${panela(100, 240, 0.8)}${panela(80, 212, 0.7)}
${g(170, 244, pessoa({ cabelo: "coque", roupa: "vestido", braco: "frente" }))}
${g(270, 244, vitalino("frente", true))}
${g(314, 182, boi, "scale(0.4)")}
`);
svg(MV + "2.svg", "Mestre Vitalino na feira, com os bonecos de barro arrumados na esteira, e as pessoas olhando", `
<path d="M20 120 L80 80 L140 120 M260 120 L320 80 L380 120 M30 120 V240 M130 120 V240 M270 120 V240 M370 120 V240"/>
${chao(240, 0)}
<path d="M120 240 L140 220 H300 L320 240 Z" ${B}/>
${bonequinho(160, 232)}${bonequinho(190, 232)}${g(230, 232, boi, "scale(0.3)")}${bonequinho(270, 232)}${g(296, 232, galinha, "scale(0.4)")}
${g(80, 244, vitalino("frente"))}
${g(330, 244, pessoa({ cabelo: "comprido", roupa: "vestido", braco: "frenteEsq" }), "scale(0.9)")}
`);
svg(MV + "capa.svg", "Mestre Vitalino de chapéu, segurando um bonequinho de vaqueiro feito de barro", `
${sol(70, 60)}
${chao(282, 0)}
${g(180, 286, vitalino(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -96 40 -100"/>`), "scale(1.6)")}
${bonequinho(250, 160, 0.5)}
${panela(330, 282, 1.2)}${g(320, 230, boi, "scale(0.4)")}
`, 300);

// ---------- Galileu ----------
const GA = pasta("galileu-e-as-luas-de-jupiter");
const galileu = (braco) => pessoa({ cabelo: "careca", barba: true, roupa: "manto", braco });
svg(GA + "1.svg", "Galileu numa sacada, à noite, olhando a Lua pela luneta", `
<circle cx="320" cy="60" r="30" ${B}/><circle cx="310" cy="50" r="6"/><circle cx="330" cy="70" r="4"/><circle cx="322" cy="44" r="3"/>${estrelas([[40, 40], [100, 70], [180, 30], [240, 90], [380, 130]])}
<path d="M40 240 V170 H300 V240 M40 180 H300 M60 180 V240 M90 180 V240 M120 180 V240 M150 180 V240 M180 180 V240 M210 180 V240 M240 180 V240 M270 180 V240"/>
${g(160, 172, galileu(`<path d="M-14 -90 Q0 -96 12 -104 M14 -90 L26 -100"/>`))}
<path d="M168 70 L250 40 L254 50 L172 80 Z" ${B}/>
`);
svg(GA + "2.svg", "O desenho de Galileu: Júpiter com quatro luazinhas em volta, mudando de posição a cada noite", `
<path d="M30 20 H370 V240 H30 Z" ${B}/>
${[50, 100, 150, 200].map((y, i) => `<circle cx="200" cy="${y}" r="9" ${B}/>${[[-60, -30, 40, 80], [-90, 30, 60, 100], [-40, -20, 70, 120], [-110, -50, 20, 90]][i].map((dx) => `<circle cx="${200 + dx}" cy="${y}" r="2.5" ${C}/>`).join("")}`).join("")}
<path d="M50 50 h20 M50 100 h20 M50 150 h20 M50 200 h20"/>
`);
svg(GA + "capa.svg", "Galileu segurando a luneta, com a Lua e Júpiter no céu", `
<circle cx="80" cy="70" r="30" ${B}/><circle cx="70" cy="60" r="6"/><circle cx="92" cy="80" r="4"/>
<circle cx="320" cy="60" r="12" ${B}/><circle cx="292" cy="60" r="2.5" ${C}/><circle cx="346" cy="60" r="2.5" ${C}/><circle cx="358" cy="60" r="2.5" ${C}/><circle cx="302" cy="60" r="2.5" ${C}/>
${estrelas([[160, 30], [220, 90], [380, 130], [40, 150]])}
${chao(282, 0)}
${g(200, 286, galileu(`<path d="M-14 -90 Q-26 -70 -24 -56 M14 -90 Q30 -100 40 -110"/>`), "scale(1.5)")}
<path d="M250 132 L300 100 L306 108 L256 140 Z" ${B}/>
`, 300);

// ---------- Helen Keller ----------
const HK = pasta("helen-keller");
const helen = (braco) => pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido", braco, sorriso: true });
const anne = (braco) => pessoa({ cabelo: "coque", roupa: "vestido", braco, oculos: true });
const boneca = (x, y) => `<circle cx="${x}" cy="${y - 18}" r="5" ${B}/><path d="M${x - 5} ${y - 13} L${x - 8} ${y} H${x + 8} L${x + 5} ${y - 13} Z" ${B}/>`;
svg(HK + "1.svg", "A professora Anne soletrando com os dedos na mão de Helen, que segura uma boneca", `
<path d="M300 40 h60 v60 h-60 Z M330 40 v60 M300 70 h60"/>
${chao(240, 0)}
${g(150, 244, helen("frente"), "scale(1.1)")}
${boneca(186, 190)}
${g(240, 244, anne("frenteEsq"))}
<path d="M196 160 l4 -6 M202 162 l6 -4 M200 168 l8 0"/>
`);
const bomba = (x, y) => `<path d="M${x} ${y} V${y - 80} M${x - 8} ${y - 80} h16 v-10 h-16 Z M${x} ${y - 70} H${x + 30} v10 M${x - 6} ${y - 86} L${x - 40} ${y - 110}" ${B}/><path d="M${x + 30} ${y - 56} v6 M${x + 28} ${y - 46} v8 M${x + 32} ${y - 40} v8" stroke-dasharray="2 3"/>`;
svg(HK + "2.svg", "Helen com a mão debaixo da água da bomba, e Anne soletrando na outra mão", `
${sol(360, 36)}
${arvore(60, 240, 1.2)}
${chao(240, 0)}
${bomba(190, 240)}
<path d="M180 240 h40 v-12 h-40 Z" ${B}/>
${g(250, 244, helen(`<path d="M-10 -60 Q-24 -60 -30 -56 M10 -60 Q20 -50 24 -40"/>`), "scale(1.1)")}
${g(320, 244, anne("frenteEsq"))}
`);
svg(HK + "capa.svg", "Helen Keller menina, sorrindo, com a mão na água que cai da bomba", `
${sol(330, 60)}
${chao(282, 0)}
${bomba(130, 282)}
${g(210, 286, helen(`<path d="M-10 -60 Q-30 -66 -40 -60 M10 -60 Q20 -50 24 -40"/>`), "scale(1.8)")}
<path d="M162 208 l-4 8 M170 214 l-2 8" stroke-dasharray="2 3"/>
`, 300);

// ---------- Louis Braille ----------
const LB = pasta("louis-braille");
const louis = (braco) => pessoa({ crianca: true, cabelo: "curto", roupa: "calca", braco });
const cela = (x, y, pontos, r = 6, d = 18) => [0, 1, 2, 3, 4, 5].map((i) => { const cx = x + (i < 3 ? 0 : d); const cy = y + (i % 3) * d; return pontos.includes(i + 1) ? `<circle cx="${cx}" cy="${cy}" r="${r}" ${C}/>` : `<circle cx="${cx}" cy="${cy}" r="${r * 0.45}"/>`; }).join("");
svg(LB + "1.svg", "O menino Louis tentando ler um livro enorme de letras em relevo, com os dedos", `
${chao(240, 0)}
${mesa(90, 330, 180)}
<path d="M120 180 L210 160 L300 180 L300 120 L210 100 L120 120 Z" ${B}/><path d="M210 100 V160"/>
<path d="M140 130 l10 -12 l10 12 M146 126 h8 M230 120 v-12 q10 0 10 6 q0 6 -10 6 q12 0 12 7 q0 6 -12 6 M260 124 q-10 -10 -14 4 q4 14 14 4"/>
${g(200, 236, louis("frente"))}
`);
svg(LB + "2.svg", "Os seis pontinhos do braile, em duas colunas de três, e um dedo lendo uma linha", `
<path d="M40 40 H360 V160 H40 Z" ${B}/>
${cela(70, 70, [1])}${cela(120, 70, [1, 2])}${cela(170, 70, [1, 4])}${cela(220, 70, [1, 4, 5])}${cela(270, 70, [1, 5])}${cela(320, 70, [1, 2, 4])}
<path d="M120 210 Q110 180 140 170 L200 164 Q216 164 216 176 Q216 186 200 186 L160 190 Q150 200 156 230" ${B}/>
<path d="M196 170 q6 4 0 10"/>
`);
svg(LB + "capa.svg", "Louis Braille menino, com os seis pontinhos do braile ao lado", `
${chao(282, 0)}
${g(140, 286, louis("frente"), "scale(1.8)")}
<path d="M220 110 H360 V250 H220 Z" ${B}/>
${cela(250, 140, [1, 2, 3, 4, 5, 6], 12, 40)}
`, 300);

// ---------- Chegada à Lua ----------
const LU = pasta("a-chegada-a-lua");
const foguete = (x, y, s = 1) => g(x, y, `<path d="M-14 0 V-140 Q0 -180 14 -140 V0 Z" ${B}/><path d="M-14 -40 L-30 0 H-14 M14 -40 L30 0 H14" ${B}/><path d="M-14 -90 h28 M-14 -60 h28"/><circle cx="0" cy="-118" r="5"/>`, s !== 1 ? `scale(${s})` : "");
const astronauta = `<path d="M-16 -30 v30 h12 v-30 M4 -30 v30 h12 v-30" ${B}/><path d="M-22 -80 h44 v52 h-44 Z" ${B}/><path d="M-22 -72 l-12 30 M22 -72 l12 30"/><path d="M-26 -78 h-10 v34 h10" ${B}/><circle cx="0" cy="-98" r="20" ${B}/><path d="M-12 -104 h24 v14 h-24 Z" ${B}/><path d="M-10 -60 h20 v10 h-20 Z"/>`;
const modulo = `<path d="M-40 0 L-30 -30 M40 0 L30 -30 M-20 0 L-16 -30 M20 0 L16 -30"/><path d="M-32 -30 h64 v-30 h-64 Z" ${B}/><path d="M-24 -60 L-16 -90 H16 L24 -60 Z" ${B}/><path d="M-6 -80 h12 v10 h-12 Z M-46 2 h12 M34 2 h12"/>`;
svg(LU + "1.svg", "O foguete subindo, com fogo e fumaça, e as pessoas olhando de longe", `
${sol(60, 40, 14)}
${foguete(220, 170, 0.9)}
<path d="M206 172 q-6 20 6 30 q4 -14 8 -6 q4 -12 8 6 q10 -10 6 -30" ${B}/>
<path d="M170 230 q-20 -20 0 -34 q20 -16 40 0 q20 -16 40 0 q20 14 0 34" ${B} stroke-dasharray="4 4"/>
${chao(240, 0)}
${g(60, 244, pessoa({ cabelo: "curto", roupa: "calca", braco: "acenando" }), "scale(0.7)")}${g(100, 244, pessoa({ cabelo: "comprido", roupa: "vestido", braco: "cima" }), "scale(0.7)")}${g(340, 244, pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco: "cima" }), "scale(0.8)")}
`);
svg(LU + "2.svg", "O astronauta descendo a escadinha do módulo lunar, com a Terra no céu escuro", `
<path d="M0 0 H400 V200 H0 Z" ${B} stroke="none"/>
<circle cx="320" cy="60" r="24" ${B}/><path d="M304 52 q10 -6 14 4 q10 6 20 -4 M302 70 q14 4 26 -2"/>
${estrelas([[40, 30], [100, 70], [180, 30], [250, 100], [380, 140], [60, 130]])}
<path d="M0 200 Q100 190 200 200 T400 196"/>
<path d="M40 230 a10 4 0 1 0 20 0 a10 4 0 1 0 -20 0 M300 236 a14 5 0 1 0 28 0 a14 5 0 1 0 -28 0"/>
${g(150, 210, modulo, "scale(1.5)")}
<path d="M196 210 L210 150 M206 210 L220 150 M200 196 h10 M203 182 h10 M206 168 h10"/>
${g(250, 216, astronauta, "scale(0.8)")}
<path d="M276 220 l6 -2 M290 222 l6 -2"/>
`);
svg(LU + "capa.svg", "Um astronauta na Lua, ao lado da bandeira, com a Terra brilhando no céu", `
<circle cx="300" cy="70" r="34" ${B}/><path d="M276 60 q14 -8 20 6 q14 8 28 -6 M274 84 q20 6 36 -2"/>
${estrelas([[40, 40], [110, 80], [180, 30], [380, 150], [60, 150]])}
<path d="M0 240 Q100 230 200 240 T400 236"/>
<path d="M60 270 a14 5 0 1 0 28 0 a14 5 0 1 0 -28 0 M300 280 a18 6 0 1 0 36 0 a18 6 0 1 0 -36 0"/>
${g(170, 290, astronauta, "scale(1.4)")}
<path d="M250 290 V150 M250 150 h60 v36 h-60" ${B}/><path d="M256 160 h20 M256 170 h40 M256 178 h40"/>
`, 300);
