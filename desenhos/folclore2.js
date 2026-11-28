// Gerador dos SVGs dos contos de folclore do segundo lote. Uso: node desenhos/folclore2.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, pessoa, chao, estrelas, lua, mata, palmeira, agua, aguaCheia, boi, passaroPousado } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const indigena = (braco, crianca = false, cabelo = "comprido") => pessoa({ crianca, cabelo, roupa: crianca ? "vestido" : "tunica", braco, extra: crianca ? "" : `<path d="M-14 -88 L14 -60"/>` });
const folhagem = (x, y) => g(x, y, `<path d="M0 0 q-10 -20 -24 -22 q10 8 12 22 M0 0 q2 -24 14 -30 q-4 12 -6 30 M0 0 q14 -14 28 -12 q-12 4 -20 12" ${B}/>`);

// ---------- Curupira ----------
const CU = pasta("o-curupira");
// Pés virados para trás: os pés apontam para o lado oposto do corpo.
const curupira = (braco = `<path d="M-10 -56 Q-22 -46 -24 -34 M10 -56 Q22 -46 24 -34"/>`) =>
  `<path d="M-6 -28 L-7 0 M6 -28 L7 0 M-7 1 h-10 M7 1 h-10"/>${braco}<path d="M-11 -60 L-12 -28 L12 -28 L11 -60 Z" ${B}/><path d="M-12 -40 h24"/><circle cx="0" cy="-72" r="12" ${B}/><path d="M-12 -76 l-4 -14 l8 6 l2 -14 l6 10 l4 -14 l4 14 l6 -10 l0 14 l8 -6 l-4 14"/><circle cx="-4" cy="-72" r="1.5" ${C}/><circle cx="4" cy="-72" r="1.5" ${C}/><path d="M-4 -65 q4 3 8 0"/>`;
const pegadas = (x, y) => [0, 1, 2, 3].map((i) => `<path d="M${x + i * 24} ${y + (i % 2) * 8} h-10 q-4 0 -4 -3 q0 -3 4 -3 h10 Z" ${B}/>`).join("");
const cacador = (braco, chapeu = "aba") => pessoa({ cabelo: "curto", chapeu, barba: true, roupa: "calca", braco, sorriso: false });

svg(CU + "1.svg", "Os dois caçadores entrando na floresta com machados e sacos, e a menina Cauã avisando", `
${mata(250, 220, 1)}${mata(320, 226, 1.2)}${mata(390, 220, 1)}
${chao(232)}
${g(150, 236, cacador("frente"))}<path d="M178 140 L190 100 M184 100 l12 -2 l-4 14 Z" ${B}/>
${g(200, 238, cacador("frenteEsq", "bone"))}<path d="M160 154 q-12 10 -6 30 q12 8 22 0 q4 -20 -10 -30 Z" ${B}/>
${g(60, 238, indigena("acenando", true))}
${folhagem(260, 250)}${folhagem(380, 252)}
`);

svg(CU + "2.svg", "O Curupira, com os pés virados para trás, assobiando escondido atrás de uma árvore", `
${mata(60, 226, 1.2)}${mata(330, 226, 1.3)}
${chao(232)}
${g(200, 236, curupira(), "scale(1.4)")}
<path d="M226 120 q8 -4 10 -12 M232 128 q10 -2 16 -10"/>
${pegadas(80, 250)}
<path d="M44 252 l-8 -4 l8 -4"/>
${folhagem(150, 252)}${folhagem(280, 252)}
`);

svg(CU + "capa.svg", "O Curupira de cabelo de fogo no meio da mata", `
${mata(60, 270, 1.4)}${mata(340, 270, 1.5)}${mata(200, 200, 0.9)}
${chao(282)}
${g(200, 284, curupira(`<path d="M-10 -56 Q-24 -64 -28 -78 M10 -56 Q22 -46 24 -34"/>`), "scale(2)")}
${pegadas(240, 294)}
${folhagem(120, 294)}${folhagem(310, 296)}
`, 300);

// ---------- Boitatá ----------
const BT = pasta("o-boitata");
const boitata = (pontos, cabeca) => {
  const d = pontos.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const [hx, hy] = cabeca;
  return `<path d="${d}" stroke-width="20"/><path d="${d}" stroke="#FFFFFF" stroke-width="15"/><path d="${d}" stroke-dasharray="4 10"/>${pontos.filter((_, i) => i % 2).map(([x, y]) => `<path d="M${x} ${y - 16} l-4 -8 M${x + 6} ${y - 14} l4 -9"/>`).join("")}<ellipse cx="${hx}" cy="${hy}" rx="22" ry="14" ${B}/><circle cx="${hx + 4}" cy="${hy - 4}" r="6" ${B}/><circle cx="${hx + 4}" cy="${hy - 4}" r="2.5" ${C}/><path d="M${hx + 4} ${hy - 14} v-6 M${hx + 14} ${hy - 10} l6 -4 M${hx - 6} ${hy - 12} l-4 -6 M${hx + 22} ${hy} l8 -2 M${hx + 22} ${hy + 2} l8 4"/>`;
};

svg(BT + "1.svg", "O Boitatá, cobra enorme e brilhante, rastejando pelo campo à noite", `
${lua(350, 40)}${estrelas([[40, 30], [100, 60], [170, 30], [240, 50], [300, 90]])}
<path d="M0 150 Q200 130 400 150"/>
${boitata([[20, 220], [80, 196], [140, 222], [200, 194], [260, 214], [300, 190]], [322, 182])}
${grama([[30, 250], [120, 246], [250, 248], [370, 246]])}
`);

svg(BT + "2.svg", "O vizinho fugindo assustado enquanto o Boitatá apaga o fogo no capim", `
${lua(60, 40)}${estrelas([[130, 30], [200, 60], [270, 26]])}
<path d="M0 160 Q200 140 400 160"/>
${boitata([[120, 230], [170, 208], [210, 226], [250, 200]], [272, 192])}
<path d="M60 236 Q62 214 70 222 Q76 206 84 224 Q92 214 92 236" ${B}/><path d="M56 240 h40"/>
${g(350, 240, pessoa({ cabelo: "curto", chapeu: "aba", roupa: "calca", braco: "cima", sorriso: false }), "scale(0.9)")}
<path d="M320 220 h-14 M322 210 h-10"/>
${p.casinha(180, 150, 0.35)}
`);

svg(BT + "capa.svg", "O Boitatá, cobra de fogo de olhos brilhantes, debaixo das estrelas", `
${lua(330, 50)}${estrelas([[50, 40], [120, 70], [200, 30], [260, 70], [380, 120]])}
<path d="M0 190 Q200 170 400 190"/>
${boitata([[30, 270], [90, 236], [150, 272], [210, 232], [260, 258], [290, 214]], [306, 196])}
${grama([[30, 296], [180, 294], [370, 292]])}
`, 300);

// ---------- Vitória-régia ----------
const VR = pasta("a-vitoria-regia");
const naia = (braco) => indigena(braco, false, "comprido").replace(`<path d="M-14 -88 L14 -60"/>`, "");
const vitoria = (x, y, s = 1) => g(x, y, `<ellipse cx="0" cy="0" rx="70" ry="16" ${B}/><path d="M-70 0 Q-72 -8 -66 -10 M70 0 Q72 -8 66 -10 M-30 4 L-10 -2 L20 4"/><path d="M-20 -4 Q-24 -30 -8 -36 Q0 -50 8 -36 Q24 -30 20 -4 Z" ${B}/><path d="M-10 -6 Q-12 -24 0 -30 Q12 -24 10 -6 M0 -30 V-6 M-20 -4 Q-34 -14 -30 -24 Q-18 -22 -14 -10 M20 -4 Q34 -14 30 -24 Q18 -22 14 -10"/>`, s !== 1 ? `scale(${s})` : "");

svg(VR + "1.svg", "Naiá no alto do morro, esticando os braços para a Lua cheia", `
<circle cx="300" cy="60" r="34" ${B}/>${estrelas([[60, 40], [130, 70], [200, 30], [380, 120], [40, 120]])}
<path d="M0 260 L120 150 Q160 130 200 150 L320 260 Z" ${B}/>
${g(160, 142, naia("cima"))}
${palmeira(360, 260, 0.8)}
`);

svg(VR + "2.svg", "A vitória-régia aberta no lago, com a folha redonda enorme e a Lua refletida na água", `
<circle cx="200" cy="50" r="26" ${B}/>${estrelas([[60, 40], [120, 70], [300, 40], [360, 80]])}
${palmeira(40, 140, 0.7)}${palmeira(370, 140, 0.6)}
<path d="M0 140 H400"/>
${aguaCheia(150, 3)}
<ellipse cx="80" cy="190" rx="20" ry="5"/><path d="M60 196 h40" />
${vitoria(220, 210, 1.3)}
${vitoria(70, 236, 0.6)}${vitoria(350, 180, 0.5)}
${agua(250, 3)}
`);

svg(VR + "capa.svg", "Uma vitória-régia aberta no lago, sob a Lua cheia", `
<circle cx="200" cy="70" r="34" ${B}/>${estrelas([[50, 40], [120, 80], [300, 40], [360, 100], [80, 150]])}
<path d="M0 170 H400"/>
${aguaCheia(180, 3)}
${vitoria(200, 250, 2.2)}
${vitoria(60, 210, 0.6)}${vitoria(350, 214, 0.7)}
`, 300);

// ---------- Uirapuru ----------
const UI = pasta("o-uirapuru");
const notas = (x, y) => `<path d="M${x} ${y} v-14 l10 -3 v14"/><circle cx="${x - 3}" cy="${y}" r="3" ${C}/><circle cx="${x + 7}" cy="${y - 3}" r="3" ${C}/>`;
const macaco = `<path d="M-10 -4 q-14 4 -12 -14 q2 -8 -6 -12"/><ellipse cx="0" cy="-12" rx="12" ry="14" ${B}/><circle cx="0" cy="-34" r="10" ${B}/><circle cx="-11" cy="-34" r="4" ${B}/><circle cx="11" cy="-34" r="4" ${B}/><ellipse cx="0" cy="-31" rx="6" ry="5" ${B}/><circle cx="-3" cy="-36" r="1.2" ${C}/><circle cx="3" cy="-36" r="1.2" ${C}/>`;
const tucano = `<path d="M-4 0 v-6 M4 0 v-6"/><path d="M-10 -10 l-6 10 l8 -2 Z" ${B}/><ellipse cx="0" cy="-16" rx="10" ry="14" ${B}/><circle cx="4" cy="-30" r="7" ${B}/><path d="M10 -32 Q34 -32 36 -24 Q24 -22 10 -26 Z" ${B}/><circle cx="4" cy="-31" r="1.4" ${C}/>`;

svg(UI + "1.svg", "O avô e os dois netos andando na floresta de manhãzinha, entre as árvores altas", `
${mata(40, 230, 1.3)}${mata(200, 214, 1.1)}${mata(360, 230, 1.4)}
${chao(236)}
${g(130, 240, pessoa({ cabelo: "careca", roupa: "tunica", braco: "frente", oculos: false, extra: "" }))}
${g(200, 240, indigena("frenteEsq", true, "espetado").replace('roupa', 'roupa'))}
${g(250, 240, indigena("baixo", true, "trancas"))}
${folhagem(300, 254)}${folhagem(80, 254)}
`);

svg(UI + "2.svg", "O pequeno uirapuru cantando no galho, e os outros bichos quietos, escutando", `
<path d="M40 260 V40 M60 260 V40 M50 120 L200 100 M50 80 L-20 60"/>
<path d="M-10 40 Q20 0 80 10 Q140 0 150 40 Q100 52 40 46 Q0 52 -10 40 Z" ${B}/>
${g(180, 100, passaroPousado, "scale(1.4)")}
${notas(220, 70)}${notas(250, 90)}${notas(240, 50)}
<path d="M330 260 V60 M350 260 V60 M340 150 L260 140"/>
${g(290, 140, macaco, "scale(1.1)")}
${g(360, 220, tucano, "scale(1.1)")}
${chao(252, 0)}
${g(120, 252, p.rato, "scale(1)")}
`);

svg(UI + "capa.svg", "O uirapuru cantando num galho da floresta amazônica", `
${mata(60, 300, 1.6)}${mata(350, 300, 1.7)}
<path d="M80 180 Q200 160 320 176" stroke-width="6"/><path d="M80 180 Q200 160 320 176" stroke="#FFFFFF" stroke-width="2"/>
<path d="M240 170 q10 -20 30 -18 M150 172 q-6 -16 -24 -18"/>
${g(200, 168, passaroPousado, "scale(2.6)")}
${notas(260, 90)}${notas(290, 120)}${notas(130, 100)}
`, 300);

// ---------- Bumba meu boi ----------
const BB = pasta("bumba-meu-boi");
// Boi enfeitado: chifres, estrela na testa, saia bordada (como na fantasia da festa).
const boiEnfeitado = `<path d="M-50 -20 Q-56 0 -44 6 L44 6 Q56 0 50 -20 Z" ${B}/><path d="M-44 6 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 10 l6 -10"/><path d="M-50 -20 Q-50 -50 0 -50 Q50 -50 50 -20 Z" ${B}/><circle cx="-24" cy="-30" r="4"/><circle cx="0" cy="-36" r="4"/><circle cx="24" cy="-30" r="4"/><path d="M40 -46 L56 -70 H84 L92 -46 Q76 -34 54 -38 Z" ${B}/><path d="M56 -70 q-10 -14 -22 -14 M84 -70 q10 -14 22 -14"/>${p.estrela(70, -58, 5)}<circle cx="62" cy="-52" r="1.5" ${C}/><circle cx="80" cy="-52" r="1.5" ${C}/><path d="M-50 -30 q-16 6 -14 20"/>`;
const bandeirinhas = (y) => `<path d="M0 ${y} Q100 ${y + 20} 200 ${y} Q300 ${y + 20} 400 ${y}"/>${[30, 70, 110, 150, 230, 270, 310, 350].map((x) => `<path d="M${x - 8} ${y + 8 - Math.abs(200 - x) / 40} l8 14 l8 -14" ${B}/>`).join("")}`;
const fogueira = (x, y) => `<path d="M${x - 24} ${y} l48 -12 M${x - 24} ${y - 12} l48 12"/><path d="M${x - 14} ${y - 8} Q${x - 16} ${y - 30} ${x} ${y - 44} Q${x + 4} ${y - 28} ${x + 10} ${y - 34} Q${x + 18} ${y - 18} ${x + 12} ${y - 8} Z" ${B}/>`;
const tambor = (x, y) => `<ellipse cx="${x}" cy="${y - 24}" rx="14" ry="5" ${B}/><path d="M${x - 14} ${y - 24} V${y} H${x + 14} V${y - 24}" ${B}/><path d="M${x - 14} ${y - 18} l28 12 M${x + 14} ${y - 18} l-28 12"/>`;

svg(BB + "1.svg", "O boi Estrela, enfeitado, deitado no chão no meio da festa, e Pai Francisco desesperado", `
${lua(360, 30, 12)}
${bandeirinhas(30)}
${fogueira(60, 236)}
${chao(236, 0)}
${g(200, 226, boiEnfeitado.replace('<circle cx="62" cy="-52" r="1.5" fill="currentColor"/><circle cx="80" cy="-52" r="1.5" fill="currentColor"/>', '<path d="M58 -52 h6 M76 -52 h6"/>'), "scale(1.2)")}
${g(330, 240, pessoa({ cabelo: "curto", chapeu: "aba", roupa: "calca", braco: "cima", sorriso: false }))}
${g(90, 240, pessoa({ cabelo: "coque", roupa: "vestido", braco: "cintura", sorriso: false }), "scale(0.9)")}
`);

svg(BB + "2.svg", "Todos dançando em roda, com tambores e chocalhos, em volta do boi que acordou", `
${lua(60, 30, 12)}
${bandeirinhas(30)}
${chao(240, 0)}
${g(200, 206, boiEnfeitado, "scale(1.1)")}
${g(60, 244, pessoa({ cabelo: "curto", chapeu: "aba", roupa: "calca", braco: "cima" }))}
${g(340, 244, pessoa({ cabelo: "coque", roupa: "vestido", braco: "cima" }))}
${tambor(110, 244)}${tambor(290, 244)}
${g(380, 244, pessoa({ cabelo: "careca", barba: true, roupa: "tunica", braco: "acenando" }), "scale(0.85)")}
<path d="M110 170 l-6 -6 M114 160 v-8 M290 170 l6 -6"/>
`);

svg(BB + "capa.svg", "O boi Estrela enfeitado, com chifres, saia bordada e uma estrela na testa", `
${bandeirinhas(30)}
${lua(340, 80, 14)}
${chao(282, 0)}
${g(150, 252, boiEnfeitado, "scale(1.85)")}
${fogueira(350, 282)}
`, 300);

// ---------- Mandioca ----------
const MD = pasta("a-lenda-da-mandioca");
const oca = (x, y, s = 1) => g(x, y, `<path d="M-70 0 Q-70 -90 0 -96 Q70 -90 70 0 Z" ${B}/><path d="M-60 -30 Q0 -40 60 -30 M-50 -60 Q0 -70 50 -60 M-16 0 V-30 Q0 -40 16 -30 V0"/>`, s !== 1 ? `scale(${s})` : "");
const mandioca = (x, y, s = 1) =>
  g(x, y, `<path d="M0 0 V-80 M0 -30 l-14 -20 M0 -50 l14 -18"/>${[[-14, -50], [14, -68], [0, -80]].map(([fx, fy]) => `<g transform="translate(${fx} ${fy})"><path d="M0 0 l-14 -18 M0 0 l-4 -22 M0 0 l6 -22 M0 0 l16 -14" /><path d="M0 0 Q-20 -14 -14 -18 Q-6 -10 0 0 Q-8 -20 -4 -22 Q2 -12 0 0 Q4 -20 6 -22 Q8 -10 0 0 Q14 -14 16 -14 Q8 -4 0 0 Z" ${B}/></g>`).join("")}`, s !== 1 ? `scale(${s})` : "");
const raiz = (x, y, a = 0) => g(x, y, `<path d="M0 0 Q14 6 40 4 Q50 2 40 -4 Q16 -8 0 0 Z" ${B}/><path d="M10 -2 l4 3 M24 0 l4 2"/>`, `rotate(${a})`);
const mani = (braco) => pessoa({ crianca: true, cabelo: "comprido", roupa: "vestido", braco });

svg(MD + "1.svg", "A pequena Mani brincando na aldeia, cercada de crianças e de passarinhos", `
${sol(360, 40)}
${oca(320, 220, 0.9)}
${mata(40, 224, 0.9)}
${chao(226, 4)}
${g(180, 232, mani("cima"))}
${g(120, 234, pessoa({ crianca: true, cabelo: "espetado", roupa: "bermuda", braco: "acenando" }), "scale(0.9)")}
${g(240, 234, pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco: "abertos" }), "scale(0.9)")}
${passaro(160, 90)}${passaro(200, 70, 0.8)}${g(90, 236, passaroPousado)}
`);

svg(MD + "2.svg", "A planta de mandioca crescendo na oca, e a família descobrindo as raízes brancas", `
<path d="M10 230 Q10 30 200 22 Q390 30 390 230"/>
${chao(230, 0)}
${mandioca(200, 210, 1.1)}
<path d="M140 230 Q200 214 260 230" />
${raiz(150, 240, 10)}${raiz(212, 246, -6)}${raiz(250, 236, 20)}
${g(90, 234, pessoa({ cabelo: "comprido", roupa: "tunica", braco: "frente" }))}
${g(320, 234, pessoa({ cabelo: "careca", roupa: "tunica", braco: "frenteEsq", extra: `<path d="M-14 -126 l4 -10 l4 8 l4 -10 l4 10 l4 -8 l4 10"/>` }))}
`);

svg(MD + "capa.svg", "A planta de mandioca, com folhas em forma de mão e raízes brancas na terra", `
${sol(70, 60)}
${oca(320, 210, 0.9)}
<path d="M0 210 H400"/>
${mandioca(190, 210, 1.8)}
<path d="M0 210 H400 V300 H0 Z" ${B} stroke="none"/><path d="M0 210 H400"/>
<path d="M40 240 l6 2 M300 260 l6 -2 M120 280 l4 4"/>
${raiz(190, 222, 30)}${raiz(190, 222, 80)}${raiz(190, 222, 130)}${raiz(184, 224, 160)}
`, 300);
