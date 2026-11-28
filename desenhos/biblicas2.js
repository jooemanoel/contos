// Gerador dos SVGs das histórias bíblicas do segundo lote. Uso: node desenhos/biblicas2.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, pessoa, bracos, chao, estrelas, lua, agua, aguaCheia, palmeira, montanhas, leao, burro, ovelha, peixe } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";

// ---------- Jonas ----------
const J = pasta("jonas-e-o-grande-peixe");
const navio = `<path d="M-90 -30 L90 -30 L70 0 L-70 0 Z" ${B}/><path d="M-80 -18 h160"/><path d="M0 -30 V-130"/><path d="M4 -126 Q50 -100 4 -46 Z" ${B}/><path d="M-4 -120 Q-44 -96 -4 -50 Z" ${B}/><path d="M0 -130 l14 4 l-14 4"/>`;
const peixao = `<path d="M-120 0 Q-110 -70 0 -74 Q100 -76 130 -10 Q100 50 0 50 Q-100 50 -120 0 Z" ${B}/><path d="M-120 0 L-170 -40 L-160 0 L-170 40 Z" ${B}/><circle cx="80" cy="-30" r="8" ${B}/><circle cx="82" cy="-31" r="3" ${C}/><path d="M130 -10 Q110 4 128 16"/><path d="M-20 -40 q10 10 0 20 M0 -44 q10 10 0 20 M20 -44 q10 10 0 20 M-40 -10 q30 20 80 6"/><path d="M-10 50 q10 20 30 10" ${B}/>`;
const jonas = (braco = "baixo") => pessoa({ cabelo: "cacheado", barba: true, roupa: "tunica", braco });

svg(J + "1.svg", "O navio balançando na tempestade, com ondas altas e raios", `
${nuvem(60, 40, 1.4)}${nuvem(300, 30, 1.6)}
<path d="M120 50 l-14 30 h12 l-12 30 M260 46 l-10 26 h10 l-10 26"/>
${[20, 60, 90, 330, 360, 380].map((x, i) => `<path d="M${x} ${90 + (i % 3) * 20} l-6 14"/>`).join("")}
${g(200, 200, navio, "rotate(-12)")}
<path d="M0 210 Q30 170 60 200 Q90 160 130 205 Q170 170 210 210 Q260 160 300 200 Q340 165 400 205 V260 H0 Z" ${B} stroke="none"/>
<path d="M0 210 Q30 170 60 200 Q90 160 130 205 Q170 170 210 210 Q260 160 300 200 Q340 165 400 205"/>
${agua(236, 8)}
`);

svg(J + "2.svg", "O grande peixe cuspindo Jonas na praia", `
${sol(350, 44)}
${palmeira(360, 220, 0.8)}
<path d="M200 220 Q300 214 400 222"/>
<path d="M0 200 Q100 194 200 220" />
${g(80, 170, peixao, "scale(0.55)")}
<path d="M150 160 q20 -10 30 4 M154 176 q20 0 30 10"/>
${g(250, 222, jonas("abertos"))}
${aguaCheia(236, 5)}
`);

svg(J + "capa.svg", "Jonas dentro da barriga do grande peixe, debaixo do mar", `
${aguaCheia(30, 6).replace("V300 H0 Z", "V0 H0 Z")}
${g(210, 170, peixao, "scale(1.25)")}
<circle cx="200" cy="170" r="52" ${B}/>
${g(200, 214, jonas("cima"), "scale(0.65)")}
${g(60, 260, peixe)}${g(340, 270, peixe, "scale(0.8)")}
<path d="M30 300 q10 -30 0 -50 q14 20 6 50 M380 300 q-10 -30 0 -50 q-14 20 -6 50"/>
<circle cx="120" cy="60" r="4"/><circle cx="130" cy="44" r="3"/><circle cx="300" cy="70" r="4"/>
`, 300);

// ---------- José ----------
const JO = pasta("jose-e-a-tunica-colorida");
const jose = (braco = "baixo") =>
  pessoa({ cabelo: "curto", roupa: "manto", braco, extra: `<path d="M-18 -80 h36 M-21 -64 h42 M-23 -48 h46 M-26 -32 h52 M-28 -16 h56"/>` });
const irmao = (cabelo, braco = "cintura") => pessoa({ cabelo, barba: true, roupa: "tunica", braco, sorriso: false });

svg(JO + "1.svg", "José com a túnica de listras, e os irmãos olhando de cara feia", `
${sol(360, 40)}
${montanhas(160)}
${chao(232)}
${g(200, 236, jose("acenando"), "scale(1.1)")}
${g(60, 234, irmao("curto"))}${g(110, 238, irmao("cacheado", "baixo"))}${g(300, 238, irmao("careca"))}${g(350, 234, irmao("curto", "baixo"))}
${g(260, 240, ovelha, "scale(0.6)")}
`);

svg(JO + "2.svg", "José abraçando os irmãos no Egito", `
<path d="M20 200 L80 120 L140 200 Z M110 200 L160 140 L210 200 Z" ${B}/>
<path d="M260 200 V90 M300 200 V90 M340 200 V90 M250 90 H350 V80 H250 Z" ${B}/>
${chao(226, 4)}
${g(170, 232, pessoa({ cabelo: "curto", chapeu: "coroa", roupa: "manto", braco: "abertos" }), "scale(1.1)")}
${g(120, 234, irmao("cacheado", "frente"))}${g(225, 234, irmao("careca", "frenteEsq"))}
${g(70, 236, irmao("curto", "baixo"))}${g(280, 236, irmao("curto", "baixo"))}
<path d="M168 70 q-4 -8 2 -10 q4 -2 4 4 q0 -6 4 -4 q6 2 2 10 l-6 6 Z" ${B}/>
`);

svg(JO + "capa.svg", "José vestindo a túnica de listras coloridas", `
${sol(70, 60)}${nuvem(320, 50)}
${montanhas(200)}
${chao(280)}
${g(200, 284, jose("abertos"), "scale(1.6)")}
${g(80, 284, ovelha, "scale(0.8)")}${g(320, 286, ovelha, "scale(-0.8 0.8)")}
`, 300);

// ---------- Moisés ----------
const MO = pasta("moises-no-cesto");
const cesto = `<path d="M-30 -4 Q-32 -24 0 -24 Q32 -24 30 -4 Q0 6 -30 -4 Z" ${B}/><path d="M-26 -12 q26 8 52 0 M-20 -20 q20 6 40 0"/><circle cx="-4" cy="-28" r="7" ${B}/><path d="M-12 -24 q12 -6 24 0" ${B}/><circle cx="-6" cy="-29" r="1" ${C}/><circle cx="-1" cy="-29" r="1" ${C}/>`;
const juncos = (x, y, s = 1) => g(x, y, `<path d="M0 0 Q-4 -40 -10 -70 M6 0 Q8 -46 4 -80 M12 0 Q18 -36 26 -60"/><path d="M-10 -70 q-4 -10 0 -18 q4 8 0 18 Z M4 -80 q-4 -10 0 -18 q4 8 0 18 Z" ${B}/>`, s !== 1 ? `scale(${s})` : "");
const miria = (braco) => pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco });
const princesa = (braco) => pessoa({ cabelo: "comprido", chapeu: "coroa", roupa: "vestido", braco });

svg(MO + "1.svg", "O cesto com o bebê boiando entre os juncos, e Miriã espiando atrás das plantas", `
${sol(60, 40)}
${palmeira(340, 150, 0.9)}
<path d="M0 150 H400"/>
${g(300, 158, miria("baixo"), "scale(0.9)")}
<path d="M260 160 q-10 -40 20 -50 q30 -10 40 20 q30 0 30 30 Z" ${B}/><path d="M270 150 q10 -10 20 0 M300 140 q10 -10 20 0"/>
${aguaCheia(170, 5)}
${juncos(60, 230)}${juncos(100, 236, 0.8)}${juncos(250, 236, 0.9)}${juncos(380, 240)}
${g(170, 222, cesto, "scale(1.4)")}
${agua(212, 4)}
`);

svg(MO + "2.svg", "A princesa segurando o bebê no colo, com Miriã ao lado", `
${palmeira(50, 180)}${palmeira(370, 180, 0.8)}
${chao(226, 4)}
${g(180, 232, princesa(`<path d="M-14 -90 Q-30 -70 -6 -66 M14 -90 Q30 -70 6 -66"/>`), "scale(1.2)")}
<ellipse cx="180" cy="152" rx="20" ry="10" ${B}/><circle cx="168" cy="146" r="7" ${B}/><circle cx="166" cy="145" r="1" ${C}/><circle cx="170" cy="145" r="1" ${C}/>
${g(260, 234, miria("frenteEsq"))}
${g(110, 234, pessoa({ cabelo: "veu", roupa: "vestido", braco: "baixo" }))}
${agua(246, 4)}
`);

svg(MO + "capa.svg", "O bebê Moisés dormindo no cestinho entre os juncos do rio", `
${sol(320, 60, 20)}${passaro(100, 50)}${passaro(130, 70, 0.8)}
<path d="M0 170 H400"/>
${aguaCheia(190, 6)}
${juncos(40, 270, 1.3)}${juncos(330, 280, 1.4)}${juncos(370, 270)}
${g(200, 250, cesto, "scale(2.6)")}
<path d="M210 160 h6 l-6 6 h6 M224 146 h8 l-8 8 h8"/>
${agua(236, 4)}
`, 300);

// ---------- Daniel ----------
const DA = pasta("daniel-na-cova-dos-leoes");
const daniel = (braco = "baixo") => pessoa({ cabelo: "curto", barba: true, roupa: "manto", braco });

svg(DA + "1.svg", "Daniel ajoelhado na janela, orando, enquanto os invejosos espiam lá fora", `
<path d="M150 20 H390 V240 H150 Z" ${B}/>
<path d="M190 60 h80 v80 h-80 Z M230 60 v80 M190 100 h80"/>
${g(240, 240, `<path d="M-20 0 h40 M-14 0 v-24 h28 v24"/><path d="M-16 -24 L-20 -70 L20 -70 L16 -24 Z" ${B}/><path d="M-14 -66 Q-4 -84 -2 -92 M14 -66 Q4 -84 2 -92"/><circle cx="0" cy="-86" r="13" ${B}/><path d="M-12 -84 Q-12 -70 0 -70 Q12 -70 12 -84 Q6 -78 0 -79 Q-6 -78 -12 -84 Z" ${B}/><path d="M-12 -90 q2 -10 12 -10 q10 0 12 10"/><path d="M-4 -90 v-1 M4 -90 v-1"/>`, "scale(1.1)")}
${chao(240, 0)}
${g(60, 244, pessoa({ cabelo: "turbante", roupa: "tunica", braco: "frente", sorriso: false }))}
${g(110, 246, pessoa({ cabelo: "careca", barba: true, roupa: "tunica", braco: "frente", sorriso: false }), "scale(0.9)")}
`);

svg(DA + "2.svg", "Daniel sentado tranquilo na cova, com os leões deitados e uma luz em volta", `
<path d="M0 0 H400 V260 H0 Z" ${B} stroke="none"/>
<path d="M20 250 Q10 40 200 30 Q390 40 380 250"/>
<path d="M0 250 H400"/>
<path d="M200 70 v-20 M160 80 l-10 -14 M240 80 l10 -14 M130 104 l-16 -6 M270 104 l16 -6"/>
${g(200, 246, `<path d="M-30 0 h60 M-20 -8 h40"/><path d="M-16 -10 L-22 -60 L22 -60 L16 -10 Z" ${B}/><path d="M-16 -54 Q-10 -36 -2 -30 M16 -54 Q10 -36 2 -30"/><circle cx="0" cy="-74" r="13" ${B}/><path d="M-12 -72 Q-12 -58 0 -58 Q12 -58 12 -72 Q6 -66 0 -67 Q-6 -66 -12 -72 Z" ${B}/><path d="M-12 -78 q2 -10 12 -10 q10 0 12 10"/><circle cx="-5" cy="-76" r="1.4" ${C}/><circle cx="5" cy="-76" r="1.4" ${C}/>`)}
${g(80, 248, leao.replace(/<circle cx="33" cy="-49" r="1.5" fill="currentColor"\/><circle cx="41" cy="-49" r="1.5" fill="currentColor"\/>/, `<path d="M30 -49 q3 2 6 0 M38 -49 q3 2 6 0"/>`), "scale(0.9)")}
${g(320, 248, leao.replace(/<circle cx="33" cy="-49" r="1.5" fill="currentColor"\/><circle cx="41" cy="-49" r="1.5" fill="currentColor"\/>/, `<path d="M30 -49 q3 2 6 0 M38 -49 q3 2 6 0"/>`), "scale(-0.9 0.9)")}
<path d="M120 150 h8 l-8 8 h8 M134 132 h10 l-10 10 h10"/>
`);

svg(DA + "capa.svg", "Daniel em pé entre dois leões tranquilos", `
<path d="M0 0 H400 V300 H0 Z" ${B} stroke="none"/>
<path d="M10 290 Q0 30 200 20 Q400 30 390 290"/>
<path d="M0 290 H400"/>
<path d="M200 50 v-16 M150 62 l-10 -14 M250 62 l10 -14 M110 90 l-16 -6 M290 90 l16 -6"/>
${g(200, 290, daniel("abertos"), "scale(1.4)")}
${g(70, 292, leao, "scale(1.1)")}
${g(330, 292, leao, "scale(-1.1 1.1)")}
`, 300);

// ---------- Bom samaritano ----------
const BS = pasta("o-bom-samaritano");
const caido = `<path d="M-40 -4 h70" /><path d="M-30 -14 h50 v10 h-50 Z" ${B}/><circle cx="-40" cy="-12" r="11" ${B}/><path d="M-46 -14 l4 2 M-38 -14 l4 2"/><path d="M20 -10 l20 -4 M20 -6 l22 4"/>`;
const samaritano = (braco) => pessoa({ cabelo: "turbante", barba: true, roupa: "tunica", braco });

svg(BS + "1.svg", "O homem machucado na beira da estrada, e outro viajante passando longe, do outro lado", `
${sol(360, 40)}
${montanhas(130)}
<path d="M0 200 Q200 150 400 170 M0 250 Q200 196 400 214"/>
${g(110, 240, caido, "scale(1.3)")}
${g(320, 186, pessoa({ cabelo: "careca", barba: true, roupa: "manto", braco: "baixo", sorriso: false }), "scale(0.7)")}
<path d="M280 160 h-14 M282 150 h-10"/>
${grama([[30, 256], [200, 252]])}
`);

svg(BS + "2.svg", "O samaritano levando o homem enfaixado em cima do burrinho", `
${sol(60, 44)}
${montanhas(130)}
${chao(236, 6)}
${g(200, 238, burro, "scale(1.6)")}
${g(186, 182, `<path d="M-24 0 h40 v-10 h-40 Z" ${B}/><circle cx="-30" cy="-8" r="10" ${B}/><path d="M-38 -12 h16 M-26 -4 h-8"/><path d="M14 -4 l14 14 M10 -4 l6 16"/>`)}
${g(320, 240, samaritano(`<path d="M-14 -90 Q-30 -76 -36 -70 M14 -90 Q24 -70 22 -56"/><circle cx="-38" cy="-70" r="3.5" ${B}/>`))}
`);

svg(BS + "capa.svg", "O samaritano ajudando o homem caído na estrada, com o burrinho ao lado", `
${sol(340, 50)}
${montanhas(170)}
${chao(280, 6)}
${g(100, 282, burro, "scale(1.3)")}
${g(260, 280, caido, "scale(1.6)")}
${g(260, 282, `<path d="M-8 -40 L-14 0 M8 -40 L18 -4"/><path d="M-16 -86 L-22 -40 L22 -40 L16 -86 Z" ${B}/><path d="M-16 -80 Q-30 -60 -26 -48 M16 -80 Q10 -60 4 -50"/><circle cx="0" cy="-100" r="14" ${B}/><path d="M-16 -102 Q-14 -124 0 -122 Q14 -124 16 -102 Z" ${B}/><circle cx="-5" cy="-100" r="1.5" ${C}/><circle cx="5" cy="-100" r="1.5" ${C}/><path d="M-13 -96 Q-12 -80 0 -80 Q12 -80 13 -96 Q6 -90 0 -91 Q-6 -90 -13 -96 Z" ${B}/>`, "translate(30 0)")}
`, 300);

// ---------- Ovelha perdida ----------
const OP = pasta("a-ovelha-perdida");
const pastor = (braco) => pessoa({ cabelo: "curto", chapeu: "capuz", barba: true, roupa: "manto", braco });
const cajado = (x, y) => `<path d="M${x} ${y} V${y - 130} q0 -16 -14 -14"/>`;
const espinhos = (x, y) => g(x, y, `<path d="M-30 0 Q-34 -30 -10 -36 Q10 -50 30 -30 Q44 -10 30 0 Z" ${B}/><path d="M-20 -20 l-6 -4 M-4 -30 l-2 -7 M14 -30 l4 -6 M24 -14 l7 -2 M-10 -10 l-6 2"/>`);

svg(OP + "1.svg", "O pastor procurando a ovelhinha no escuro, com a lamparina, entre as pedras", `
${lua(330, 50)}${estrelas([[40, 30], [100, 60], [160, 26], [230, 50], [280, 90], [370, 110]])}
${montanhas(170)}
${chao(236, 6)}
<path d="M30 236 Q40 210 70 214 Q90 220 92 236 Z M300 236 Q306 216 330 216 Q354 218 356 236 Z" ${B}/>
${cajado(220, 236)}
${g(190, 238, pastor(`<path d="M-14 -90 Q-30 -70 -38 -62 M14 -90 Q28 -76 30 -66"/><circle cx="30" cy="-64" r="3.5" ${B}/>`))}
${g(146, 172, `<path d="M0 -10 V0"/><path d="M-8 0 h16 l-2 16 h-12 Z" ${B}/><path d="M-12 8 l-10 0 M12 8 l10 0 M-8 -6 l-6 -8 M8 -6 l6 -8"/>`)}
`);

svg(OP + "2.svg", "O pastor voltando para casa com a ovelhinha nos ombros, debaixo das estrelas", `
${lua(70, 50)}${estrelas([[150, 30], [210, 60], [280, 26], [340, 60], [380, 30], [120, 90]])}
${chao(236, 6)}
${p.casinha(330, 236, 0.8)}
${cajado(184, 238)}
${g(160, 240, pastor(`<path d="M-14 -90 Q-28 -110 -20 -124 M14 -90 Q28 -110 20 -124"/>`))}
${g(160, 100, ovelha.replace(/<path d="M8 22 v14 M30 22 v14"\/>/, ""), "translate(-20 -8) scale(0.8)")}
${grama([[40, 250], [250, 252]])}
`);

svg(OP + "capa.svg", "O pastor com a ovelhinha Fofinha no colo", `
${sol(330, 60)}${nuvem(80, 50)}
${montanhas(220)}
${chao(280, 6)}
${cajado(250, 282)}
${g(200, 284, pastor(`<path d="M-14 -90 Q-20 -70 0 -66 M14 -90 Q20 -70 0 -66"/>`), "scale(1.5)")}
${g(180, 192, ovelha.replace(/<path d="M8 22 v14 M30 22 v14"\/>/, ""), "scale(1.1)")}
${g(70, 280, ovelha, "scale(0.7)")}${g(340, 282, ovelha, "scale(-0.7 0.7)")}
${espinhos(60, 230)}
`, 300);
