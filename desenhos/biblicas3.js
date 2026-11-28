// Gerador dos SVGs das histórias bíblicas do terceiro lote. Uso: node desenhos/biblicas3.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, girafa, elefante, coelho, tartaruga, pessoa, bracos, chao, estrela, estrelas, lua, agua, aguaCheia, flor, palmeira, montanhas, leao, peixe, ovelha, corvo, burro, vaca, galinha, casinha, castelo } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const luz = (x, y, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" stroke-dasharray="4 6"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const t = (a * Math.PI) / 180; return `<path d="M${(x + Math.cos(t) * (r + 6)).toFixed(1)} ${(y + Math.sin(t) * (r + 6)).toFixed(1)} L${(x + Math.cos(t) * (r + 18)).toFixed(1)} ${(y + Math.sin(t) * (r + 18)).toFixed(1)}"/>`; }).join("")}`;
const tenda = (x, y, s = 1) => g(x, y, `<path d="M-60 0 L0 -70 L60 0 Z" ${B}/><path d="M0 -70 V-84 M-14 0 L0 -40 L14 0" /><path d="M-60 0 l-14 6 M60 0 l14 6"/>`, s !== 1 ? `scale(${s})` : "");
const homemTunica = (o = {}) => pessoa({ roupa: "tunica", ...o });
const mulherVeu = (o = {}) => pessoa({ cabelo: "veu", roupa: "vestido", ...o });

// ---------- Criação ----------
const CR = pasta("a-criacao-do-mundo");
svg(CR + "1.svg", "As montanhas, o mar e as primeiras plantas e árvores nascendo", `
${luz(70, 60, 22)}
${montanhas(150)}
<path d="M0 190 Q100 180 200 190 T400 186"/>
${aguaCheia(210, 4)}
${arvore(80, 192, 1)}${arvore(150, 188, 0.7)}${palmeira(320, 190, 0.8)}
${flor(220, 190)}${flor(240, 192, 0.8)}${flor(260, 188, 0.9)}
${g(200, 240, peixe)}
`);
svg(CR + "2.svg", "Os bichos da terra, os pássaros no céu e os peixes no mar, todos juntos", `
${sol(360, 40, 14)}${passaro(60, 40)}${passaro(100, 60, 0.8)}${passaro(240, 40)}
${chao(200, 0)}
${g(70, 200, elefante, "scale(0.8)")}${g(160, 200, girafa, "scale(0.8)")}${g(240, 200, leao, "scale(0.7)")}${g(330, 200, coelho)}${g(370, 200, tartaruga, "scale(0.8)")}
${aguaCheia(220, 4)}${g(120, 246, peixe)}${g(280, 250, peixe, "scale(-1 1)")}
`);
svg(CR + "capa.svg", "O sol, a lua, as estrelas e a terra cheia de vida", `
${sol(80, 70, 24)}${lua(320, 60, 22)}${estrelas([[200, 30], [260, 80], [380, 120], [150, 100]])}
${montanhas(200)}
${chao(250, 6)}
${arvore(90, 252, 1.2)}${g(200, 252, girafa, "scale(0.9)")}${g(300, 254, elefante, "scale(0.9)")}
${aguaCheia(266, 4)}
`, 300);

// ---------- Abraão ----------
const AB = pasta("abraao-e-as-estrelas");
const abraao = (braco) => homemTunica({ cabelo: "careca", barba: true, braco });
const sara = (braco, extra = "") => mulherVeu({ braco, extra });
const muitasEstrelas = (n, y0 = 10, y1 = 150) => { let s = ""; for (let i = 0; i < n; i++) { const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1; const r2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1; const x = Math.round(r1 * 388 + 6); const y = Math.round(y0 + r2 * (y1 - y0)); s += i % 3 ? `<circle cx="${x}" cy="${y}" r="1.6" ${C}/>` : estrela(x, y, 4); } return s; };
svg(AB + "1.svg", "Abraão do lado de fora da tenda, olhando o céu cheio de estrelas", `
${muitasEstrelas(70)}
${chao(236, 4)}
${tenda(300, 236, 1.2)}
${g(160, 240, abraao("cima"))}
`);
svg(AB + "2.svg", "Sara rindo com o bebê Isaque no colo, e Abraão ao lado, feliz", `
${sol(360, 40)}
${tenda(330, 236)}
${chao(236, 4)}
${g(170, 240, sara(`<path d="M-14 -90 Q-20 -70 0 -66 M14 -90 Q20 -70 0 -66"/>`), "scale(1.1)")}
<ellipse cx="170" cy="164" rx="18" ry="9" ${B}/><circle cx="158" cy="160" r="6" ${B}/>
${g(240, 240, abraao("abertos"))}
<path d="M150 98 q-4 -6 0 -10 M190 98 q4 -6 0 -10"/>
`);
svg(AB + "capa.svg", "Abraão de braços abertos debaixo de um céu com incontáveis estrelas", `
${muitasEstrelas(90, 10, 180)}
${chao(280, 4)}
${tenda(320, 282, 1.1)}
${g(170, 284, abraao("abertos"), "scale(1.5)")}
`, 300);

// ---------- Mar Vermelho ----------
const MV = pasta("a-travessia-do-mar-vermelho");
const moises = (braco) => homemTunica({ cabelo: "careca", barba: true, braco });
const parede = (x, l) => `<path d="M${x} 250 V60 ${l > 0 ? "" : ""}"/><path d="M${x} 60 q${l / 3} -10 ${l / 2} 0 q${l / 3} 10 ${l / 2} 0" />`;
svg(MV + "1.svg", "O povo hebreu na beira do mar, e a poeira do exército do faraó chegando lá atrás", `
${aguaCheia(110, 6).replace("V300 H0 Z", "V140 H0 Z")}
${agua(130, 6)}
<path d="M0 150 H400"/>
${chao(240, 0)}
${g(80, 244, moises(`<path d="M-14 -90 Q-30 -70 -26 -56 M14 -90 L30 -130"/>`))}<path d="M30 244 V110"/>
${g(150, 244, mulherVeu({ braco: "baixo" }), "scale(0.9)")}${g(200, 244, homemTunica({ cabelo: "curto", barba: true }), "scale(0.9)")}${g(240, 244, pessoa({ crianca: true, cabelo: "espetado", roupa: "tunica" }))}
${g(280, 244, ovelha, "scale(0.6)")}
<path d="M320 230 q10 -30 30 -20 q20 -20 40 0 q14 -4 14 20" ${B}/><path d="M330 214 l6 -6 M360 200 l4 -6"/>
`);
svg(MV + "2.svg", "O povo atravessando pelo caminho seco, entre as duas paredes de água", `
<path d="M0 40 Q40 30 70 40 Q100 30 130 40 V250 H0 Z" ${B}/><path d="M270 40 Q300 30 330 40 Q360 30 400 40 V250 H270 Z" ${B}/>
${[60, 110, 160, 210].map((y) => `<path d="M10 ${y} q20 -6 40 0 q20 6 40 0 q20 -6 40 0 M280 ${y} q20 -6 40 0 q20 6 40 0 q20 -6 40 0"/>`).join("")}
${g(60, 140, peixe)}${g(330, 180, peixe, "scale(-1 1)")}
<path d="M130 250 L270 250"/>
${g(170, 250, homemTunica({ cabelo: "curto", barba: true, braco: "frente" }), "scale(0.8)")}${g(230, 250, mulherVeu({ braco: "frenteEsq" }), "scale(0.8)")}${g(200, 250, pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido" }), "scale(0.8)")}
`);
svg(MV + "capa.svg", "Moisés com o cajado levantado, e o mar aberto ao meio", `
<path d="M0 60 Q40 40 80 60 Q120 40 150 60 V290 H0 Z" ${B}/><path d="M250 60 Q290 40 320 60 Q360 40 400 60 V290 H250 Z" ${B}/>
${[90, 140, 190, 240].map((y) => `<path d="M10 ${y} q20 -6 40 0 q20 6 40 0 q20 -6 40 0 M260 ${y} q20 -6 40 0 q20 6 40 0 q20 -6 40 0"/>`).join("")}
<path d="M150 290 H250"/>
${g(200, 290, moises(`<path d="M-14 -90 Q-30 -70 -26 -56 M14 -90 L28 -130"/>`), "scale(1.5)")}
<path d="M242 290 V70"/>
`, 300);

// ---------- Jericó ----------
const JE = pasta("as-muralhas-de-jerico");
const muralha = (x, y, l = 200, a = 110) => {
  let tij = "";
  for (let yy = y - 18; yy > y - a; yy -= 18) tij += `M${x} ${yy} H${x + l} `;
  return `<path d="M${x} ${y} V${y - a} H${x + l} V${y} Z" ${B}/><path d="${tij}"/><path d="M${x} ${y - a} v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h${l - 196}"/>`;
};
const sacerdote = homemTunica({ cabelo: "turbante", barba: true, braco: "frente", extra: `<path d="M44 -82 q16 -4 24 -18" stroke-width="4"/>` });
svg(JE + "1.svg", "O povo marchando em silêncio em volta das muralhas de Jericó, com os sacerdotes tocando trombetas", `
${sol(360, 36)}
${muralha(80, 170, 240, 120)}
${chao(240, 0)}
${g(70, 244, sacerdote, "scale(0.8)")}${g(130, 244, sacerdote, "scale(0.8)")}
${g(200, 244, homemTunica({ cabelo: "curto", barba: true, braco: "baixo", sorriso: false }), "scale(0.8)")}${g(250, 244, mulherVeu({ sorriso: false }), "scale(0.8)")}${g(300, 244, homemTunica({ cabelo: "careca", barba: true, sorriso: false }), "scale(0.8)")}${g(350, 244, pessoa({ crianca: true, cabelo: "espetado", roupa: "tunica", sorriso: false }), "scale(0.8)")}
<path d="M120 150 l10 -6 M126 160 l12 0"/>
`);
svg(JE + "2.svg", "As muralhas de Jericó desabando, com poeira subindo, e o povo gritando com as trombetas", `
<path d="M80 170 L120 120 L150 140 L190 100 L240 150 L280 110 L320 170 Z" ${B}/>
<path d="M100 170 l14 -18 h20 l-6 18 M160 170 l10 -26 h24 l4 26 M240 170 l6 -20 h22 l8 20"/>
<path d="M90 110 q-20 -20 0 -40 q20 -20 40 0 M200 80 q-10 -30 20 -40 q30 0 30 30 M290 90 q20 -20 40 0" stroke-dasharray="4 6"/>
<path d="M140 90 l-6 -10 M260 70 l6 -10"/>
${chao(240, 0)}
${g(60, 244, sacerdote, "scale(0.8)")}${g(330, 244, homemTunica({ cabelo: "curto", barba: true, braco: "cima" }), "scale(0.8)")}${g(370, 244, mulherVeu({ braco: "cima" }), "scale(0.8)")}
`);
svg(JE + "capa.svg", "Um sacerdote tocando a trombeta diante das muralhas de Jericó", `
${sol(60, 40)}
${muralha(120, 220, 260, 150)}
${chao(282, 0)}
${g(100, 286, sacerdote, "scale(1.5)")}
<path d="M220 100 l12 -8 M226 116 h16 M220 130 l12 8"/>
`, 300);

// ---------- Rute ----------
const RU = pasta("rute-e-noemi");
const rute = (braco) => pessoa({ cabelo: "trancas", roupa: "vestido", braco });
const noemi = (braco) => mulherVeu({ braco, oculos: false });
const espigas = (x, y, s = 1) => g(x, y, `<path d="M0 0 V-50 M-10 0 Q-12 -30 -16 -46 M10 0 Q12 -30 16 -46"/>${[[0, -50], [-16, -46], [16, -46]].map(([a, b]) => `<path d="M${a} ${b} q-5 -8 0 -16 q5 8 0 16 Z" ${B}/>`).join("")}`, s !== 1 ? `scale(${s})` : "");
svg(RU + "1.svg", "Rute abraçando Noemi na estrada, e Orfa voltando para casa lá longe", `
${sol(60, 40)}
${montanhas(160)}
<path d="M120 250 Q200 200 330 170" stroke-dasharray="6 8"/>
${chao(240, 6)}
${g(170, 244, noemi(`<path d="M-14 -90 Q0 -80 12 -78 M14 -90 L24 -84"/>`))}${g(200, 244, rute(`<path d="M-14 -90 L-24 -84 M14 -90 Q0 -80 -12 -78"/>`))}
${g(330, 174, mulherVeu({ braco: "baixo" }), "scale(0.45)")}
`);
svg(RU + "2.svg", "Rute recolhendo espigas no campo, e Boaz conversando com ela", `
${sol(360, 36)}
<path d="M0 180 H400"/>
${[20, 50, 80, 110, 300, 330, 360, 390].map((x) => espigas(x, 190, 0.8)).join("")}
${chao(240, 0)}
${g(150, 244, rute("frente"))}
<path d="M170 162 l20 -4 M176 156 l14 -10"/>
${g(260, 244, homemTunica({ cabelo: "curto", barba: true, braco: "frenteEsq" }))}
${espigas(60, 250)}${espigas(340, 252)}
`);
svg(RU + "capa.svg", "Rute com um feixe de espigas nos braços, no campo de cevada", `
${sol(320, 60)}
<path d="M0 210 H400"/>
${[20, 60, 100, 300, 340, 380].map((x) => espigas(x, 222)).join("")}
${chao(282, 0)}
${g(200, 286, rute(`<path d="M-14 -90 Q-20 -70 0 -66 M14 -90 Q20 -70 0 -66"/>`), "scale(1.5)")}
${espigas(200, 196, 1.1)}
`, 300);

// ---------- Samuel ----------
const SA = pasta("o-menino-samuel");
const lamparina = (x, y) => `<path d="M${x - 14} ${y} q14 10 28 0 l-6 -8 h-16 Z" ${B}/><path d="M${x + 14} ${y - 2} q8 -4 6 -10"/><path d="M${x - 2} ${y - 8} q-4 -8 2 -14 q4 8 -2 14 Z" ${B}/><path d="M${x} ${y - 30} v-6 M${x - 14} ${y - 22} l-6 -4 M${x + 14} ${y - 22} l6 -4"/>`;
svg(SA + "1.svg", "O menino Samuel deitado no templo, ouvindo a voz, com a lâmpada acesa", `
<path d="M40 240 V60 M360 240 V60 M30 60 H370 M40 60 L200 20 L360 60"/>
${chao(240, 0)}
<path d="M80 220 H260 V232 H80 Z M90 232 V240 M250 232 V240" ${B}/>
<path d="M90 220 q-4 -16 14 -16 h20 v16" ${B}/>
<path d="M120 220 Q120 200 160 200 H250 V220 Z" ${B}/>
<circle cx="108" cy="198" r="10" ${B}/><circle cx="105" cy="196" r="1.3" ${C}/><circle cx="111" cy="196" r="1.3" ${C}/><path d="M104 190 q4 -6 10 -2"/>
${lamparina(310, 200)}<path d="M296 200 h28 v40 M310 200 v40"/>
<path d="M140 150 q10 -10 20 0 M150 136 q14 -14 28 0" stroke-dasharray="3 5"/>
`);
svg(SA + "2.svg", "Samuel sentado na cama, respondendo à voz, com uma luz suave no quarto", `
<path d="M40 240 V60 M360 240 V60 M30 60 H370 M40 60 L200 20 L360 60"/>
${luz(280, 120, 24)}
${chao(240, 0)}
<path d="M80 220 H260 V232 H80 Z M90 232 V240 M250 232 V240" ${B}/>
<path d="M150 220 Q150 206 190 206 H250 V220 Z" ${B}/>
${g(130, 222, pessoa({ crianca: true, cabelo: "curto", roupa: "tunica", braco: "abertos" }), "translate(0 0) scale(0.9)")}
${lamparina(330, 210)}
`);
svg(SA + "capa.svg", "O menino Samuel ouvindo, com a lamparina acesa no templo", `
<path d="M30 290 V70 M370 290 V70 M20 70 H380 M30 70 L200 24 L370 70"/>
${luz(300, 130, 26)}
${chao(282, 0)}
${g(170, 286, pessoa({ crianca: true, cabelo: "curto", roupa: "tunica", braco: "cintura" }), "scale(1.7)")}
${lamparina(320, 250)}<path d="M306 250 h28 v32 M320 250 v32"/>
`, 300);

// ---------- Elias ----------
const EL = pasta("elias-e-os-corvos");
const elias = (braco) => homemTunica({ cabelo: "careca", barba: true, braco, chapeu: "capuz" });
const pao = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" ${B}/><path d="M${x - 4} ${y - 2} l2 -2 M${x + 2} ${y - 2} l2 -2"/>`;
svg(EL + "1.svg", "Os corvos chegando com pão e carne no bico, e Elias sentado perto do riacho", `
${sol(360, 36)}
<path d="M0 240 Q60 200 140 210 Q160 160 200 170 Q240 150 260 200 L260 240" ${B}/>
<path d="M260 240 Q330 230 400 240"/><path d="M270 236 q10 -6 20 0 M300 240 q10 -6 20 0 M340 238 q10 -6 20 0"/>
${g(160, 240, elias("frente"), "scale(0.9)")}
${g(260, 80, corvo, "rotate(-10) scale(1.3)")}${pao(296, 70)}
${g(320, 130, corvo, "rotate(-20) scale(1.1)")}${pao(350, 118)}
${g(80, 70, corvo, "scale(-1 1)")}
`);
const pote = (x, y) => `<path d="M${x - 16} ${y} Q${x - 22} ${y - 26} ${x - 10} ${y - 34} H${x + 10} Q${x + 22} ${y - 26} ${x + 16} ${y} Z" ${B}/><path d="M${x - 10} ${y - 34} q10 -10 20 0"/>`;
svg(EL + "2.svg", "A viúva olhando espantada o pote de farinha que não acaba, com o filho e Elias à mesa", `
<path d="M300 40 h60 v60 h-60 Z M330 40 v60 M300 70 h60"/>
${chao(240, 0)}
<path d="M120 180 H300 V190 H120 Z M130 190 V240 M290 190 V240" ${B}/>
${pote(200, 180)}<path d="M196 146 q4 -10 8 0 q-4 -4 -8 0" /><path d="M190 140 l-4 -8 M210 140 l4 -8"/>
${pao(250, 176)}
${g(80, 244, mulherVeu({ braco: "cima" }))}
${g(340, 244, elias("baixo"))}
${g(150, 244, pessoa({ crianca: true, cabelo: "espetado", roupa: "tunica", braco: "baixo" }), "scale(0.9)")}
`);
svg(EL + "capa.svg", "Elias sentado numa pedra, recebendo pão de um corvo", `
${sol(70, 60)}
<path d="M0 290 Q100 240 220 260 L220 290 Z" ${B}/>
<path d="M220 290 Q310 270 400 286"/><path d="M240 284 q10 -6 20 0 M300 282 q10 -6 20 0"/>
${g(150, 290, elias("frente"), "scale(1.4)")}
${g(250, 140, corvo, "rotate(-14) scale(2)")}${pao(306, 120)}
`, 300);

// ---------- Ester ----------
const ES = pasta("a-rainha-ester");
const ester = (braco) => pessoa({ cabelo: "comprido", chapeu: "coroa", roupa: "vestido", braco });
const rei = (braco) => homemTunica({ cabelo: "cacheado", chapeu: "coroa", barba: true, braco, roupa: "manto" });
const trono = (x, y) => `<path d="M${x - 30} ${y} V${y - 120} H${x + 30} V${y} Z" ${B}/><path d="M${x - 30} ${y - 120} q30 -24 60 0 M${x - 40} ${y - 50} h80 v8 h-80 Z" />`;
svg(ES + "1.svg", "Ester no palácio, de coroa, recebendo o recado de Mardoqueu", `
<path d="M40 240 V50 M100 240 V50 M300 240 V50 M360 240 V50 M30 50 H370 M30 40 H370"/>
${chao(240, 0)}
${g(170, 244, ester("frente"))}
<path d="M196 152 h16 v12 h-16 Z M196 152 l8 6 l8 -6" ${B}/>
${g(260, 244, pessoa({ crianca: true, cabelo: "curto", roupa: "tunica", braco: "frenteEsq" }))}
`);
svg(ES + "2.svg", "Ester diante do trono, e o rei estendendo o cetro de ouro para ela", `
<path d="M20 240 V40 M380 240 V40 M10 40 H390"/>
${chao(240, 0)}
${trono(290, 240)}
${g(290, 236, rei(`<path d="M-14 -90 Q-30 -76 -60 -70 M14 -90 Q24 -70 22 -56"/>`))}
<path d="M230 168 L196 160"/><circle cx="192" cy="158" r="6" ${B}/>
${g(130, 244, ester("frente"))}
`);
svg(ES + "capa.svg", "A rainha Ester de coroa no palácio da Pérsia", `
<path d="M30 290 V60 M90 290 V60 M310 290 V60 M370 290 V60 M20 60 H380 M20 48 H380"/>
<path d="M150 60 Q200 10 250 60" />
${chao(282, 0)}
${g(200, 286, ester("cintura"), "scale(1.6)")}
`, 300);

// ---------- Nascimento de Jesus ----------
const NJ = pasta("o-nascimento-de-jesus");
const manjedoura = (x, y) => `<path d="M${x - 30} ${y} L${x - 20} ${y - 24} H${x + 20} L${x + 30} ${y} M${x - 26} ${y - 8} L${x - 34} ${y + 8} M${x + 26} ${y - 8} L${x + 34} ${y + 8}" ${B}/><path d="M${x - 24} ${y - 24} l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6"/><ellipse cx="${x}" cy="${y - 28}" rx="16" ry="7" ${B}/><circle cx="${x - 12}" cy="${y - 30}" r="6" ${B}/>`;
const estrebaria = (x, y) => `<path d="M${x - 130} ${y} V${y - 120} M${x + 130} ${y} V${y - 120} M${x - 150} ${y - 110} L${x} ${y - 170} L${x + 150} ${y - 110}"/><path d="M${x - 130} ${y - 90} H${x + 130}"/>`;
svg(NJ + "1.svg", "A estrebaria com Maria, José, o bebê na manjedoura e os animais em volta, e a estrela no céu", `
${estrela(200, 30, 12)}<path d="M200 46 V70" stroke-dasharray="3 5"/>
${estrebaria(200, 240)}
${chao(240, 0)}
${manjedoura(200, 236)}
${g(140, 244, mulherVeu({ braco: "frente" }))}
${g(260, 244, homemTunica({ cabelo: "curto", barba: true, braco: "baixo" }))}
${g(330, 244, burro, "scale(-0.8 0.8)")}${g(80, 244, vaca, "scale(0.7)")}${g(320, 248, ovelha, "scale(0.5)")}
`);
svg(NJ + "2.svg", "Os pastores no campo, com as ovelhas, olhando a luz forte no céu", `
${luz(200, 60, 26)}${estrelas([[40, 30], [90, 70], [320, 30], [370, 80]])}
${montanhas(200)}
${chao(240, 6)}
${g(120, 244, homemTunica({ cabelo: "careca", barba: true, chapeu: "capuz", braco: "cima" }))}${g(260, 244, homemTunica({ cabelo: "curto", barba: true, braco: "cima" }))}
${g(180, 248, ovelha, "scale(0.6)")}${g(330, 248, ovelha, "scale(0.6)")}${g(50, 250, ovelha, "scale(0.5)")}
`);
svg(NJ + "capa.svg", "O bebê na manjedoura, com a estrela brilhando em cima da estrebaria", `
${estrela(200, 36, 16)}<path d="M200 56 V80 M184 40 l-14 -6 M216 40 l14 -6" stroke-dasharray="3 5"/>
${estrebaria(200, 282)}
${chao(282, 0)}
${g(200, 280, manjedoura(0, 0), "scale(1.6)")}
${g(100, 286, mulherVeu({ braco: "frente" }), "scale(1.1)")}
${g(300, 286, homemTunica({ cabelo: "curto", barba: true, braco: "baixo" }), "scale(1.1)")}
`, 300);

// ---------- Pães e peixes ----------
const PP = pasta("o-menino-dos-paes-e-peixes");
const tiago = (braco) => pessoa({ crianca: true, cabelo: "cacheado", roupa: "tunica", braco, extra: `<path d="M-10 -64 L14 -36"/><path d="M8 -40 h14 v12 h-14 Z" fill="#FFFFFF"/>` });
const cestoCheio = (x, y, s = 1) => g(x, y, `<path d="M-20 0 L-24 -24 H24 L20 0 Z" ${B}/><path d="M-22 -12 H22 M-10 0 V-24 M10 0 V-24"/>${[[-12, -28], [0, -32], [12, -28]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="8" ry="5" ${B}/>`).join("")}`, s !== 1 ? `scale(${s})` : "");
const sentados = (y) => [30, 80, 130, 270, 320, 370].map((x, i) => g(x, y, `<path d="M-12 0 Q-12 -22 0 -22 Q12 -22 12 0" ${B}/><circle cx="0" cy="-30" r="8" ${B}/>${i % 2 ? `<path d="M-8 -34 q8 -8 16 0"/>` : ""}`)).join("");
svg(PP + "1.svg", "A multidão sentada na grama do monte, e o menino Tiago com a sua sacolinha", `
${sol(360, 36, 14)}
<path d="M0 140 Q200 60 400 140"/>
${sentados(170)}${sentados(210)}
${chao(244, 0)}
${g(200, 248, tiago("baixo"), "scale(1.1)")}
`);
svg(PP + "2.svg", "Os doze cestos cheios de pães, e Tiago olhando espantado e feliz", `
${sol(60, 40, 14)}
${chao(240, 0)}
${[0, 1, 2, 3, 4, 5].map((i) => cestoCheio(130 + i * 46, 200, 0.9)).join("")}
${[0, 1, 2, 3, 4, 5].map((i) => cestoCheio(150 + i * 40, 240, 0.9)).join("")}
${g(70, 244, tiago("cima"))}
`);
svg(PP + "capa.svg", "Cinco pães e dois peixinhos numa cesta, com o menino Tiago", `
${sol(330, 60)}
${chao(282, 0)}
${g(120, 286, tiago(`<path d="M-10 -60 Q-6 -46 6 -44 M10 -60 Q24 -50 30 -40"/>`), "scale(1.8)")}
${cestoCheio(260, 270, 2.2)}
${g(260, 186, peixe, "scale(1.3)")}${g(300, 200, peixe, "scale(-1.2 1.2)")}
`, 300);

// ---------- Zaqueu ----------
const ZA = pasta("zaqueu");
const zaqueu = (braco) => pessoa({ cabelo: "careca", barba: true, roupa: "manto", braco });
const sicomoro = (x, y, s = 1) => g(x, y, `<path d="M-10 0 V-80 L-40 -110 M10 0 V-80 L40 -120 M0 -80 V-130"/><path d="M-90 -110 Q-90 -170 -20 -170 Q30 -190 70 -160 Q110 -150 100 -110 Q60 -90 0 -100 Q-50 -90 -90 -110 Z" ${B}/>`, s !== 1 ? `scale(${s})` : "");
svg(ZA + "1.svg", "Zaqueu, baixinho, subindo na árvore, e a multidão na rua", `
${sol(360, 30, 12)}
${sicomoro(110, 240, 1)}
${g(118, 150, zaqueu("cima"), "scale(0.6)")}
${chao(240, 0)}
${[200, 240, 280, 320, 360].map((x, i) => g(x, 244, pessoa({ cabelo: i % 2 ? "veu" : "curto", roupa: i % 2 ? "vestido" : "tunica", barba: !(i % 2) }), "scale(0.8)")).join("")}
`);
const moeda = (x, y) => `<circle cx="${x}" cy="${y}" r="5" ${B}/><circle cx="${x}" cy="${y}" r="2"/>`;
svg(ZA + "2.svg", "Zaqueu devolvendo moedas às pessoas na porta de casa, todo sorridente", `
${casinha(310, 240, 1)}
${chao(240, 0)}
${g(180, 244, zaqueu("frente"), "scale(0.85)")}
${moeda(214, 160)}${moeda(226, 150)}${moeda(220, 140)}
${g(260, 244, mulherVeu({ braco: "frenteEsq" }))}
${g(80, 244, homemTunica({ cabelo: "curto", barba: true, braco: "acenando" }))}
`);
svg(ZA + "capa.svg", "Zaqueu sentado no galho do sicômoro, olhando lá de cima", `
${sol(340, 50)}
${sicomoro(190, 290, 1.5)}
${g(220, 150, zaqueu("acenando"), "scale(0.85)")}
${chao(290, 0)}
`, 300);

// ---------- Filho pródigo ----------
const FP = pasta("o-filho-que-voltou-para-casa");
const porco = `<path d="M-16 -8 v8 M-6 -8 v8 M6 -8 v8 M16 -8 v8"/><path d="M-22 -18 q-8 -4 -6 4"/><ellipse cx="0" cy="-16" rx="22" ry="12" ${B}/><ellipse cx="24" cy="-18" rx="6" ry="7" ${B}/><circle cx="23" cy="-19" r="1" ${C}/><circle cx="26" cy="-17" r="1" ${C}/><path d="M14 -26 l2 -8 l6 6"/><circle cx="16" cy="-20" r="1.3" ${C}/>`;
const filho = (braco, triste = false) => homemTunica({ cabelo: "curto", braco, sorriso: !triste });
const pai = (braco) => homemTunica({ cabelo: "careca", barba: true, braco, roupa: "manto" });
svg(FP + "1.svg", "O filho mais novo, triste e com a roupa rasgada, cuidando dos porcos", `
${nuvem(80, 40)}${nuvem(300, 50, 0.8)}
<path d="M40 240 V180 M120 240 V180 M200 240 V180 M30 196 H210 M30 216 H210"/>
${chao(240, 0)}
${g(90, 240, porco, "scale(1.1)")}${g(160, 242, porco, "scale(-1 1)")}
${g(290, 244, filho("baixo", true).replace('fill="#FFFFFF"/>', 'fill="#FFFFFF"/><path d="M-12 -60 l4 6 l4 -6 M6 -40 l4 6 l4 -6"/>'))}
<path d="M270 120 q4 6 0 10"/>
`);
svg(FP + "2.svg", "O pai correndo pela estrada e abraçando o filho que voltou", `
${sol(340, 40)}
${casinha(340, 200, 0.6)}
<path d="M0 240 Q150 220 310 200" stroke-dasharray="6 8"/>
${chao(240, 6)}
${g(170, 244, pai(`<path d="M-14 -90 L-4 -82 M14 -90 L34 -80"/>`))}${g(210, 244, filho(`<path d="M-14 -90 L-34 -80 M14 -90 L4 -82"/>`))}
<path d="M190 70 q-4 -8 2 -10 q4 -2 4 4 q0 -6 4 -4 q6 2 2 10 l-6 6 Z" ${B}/>
`);
svg(FP + "capa.svg", "O pai abrindo os braços na estrada para receber o filho", `
${sol(70, 60)}
${casinha(330, 240, 0.9)}
<path d="M0 290 Q200 260 300 240" stroke-dasharray="6 8"/>
${chao(282, 6)}
${g(200, 286, pai("abertos"), "scale(1.5)")}
${g(60, 282, filho("baixo"), "scale(0.7)")}
`, 300);
