// Gerador dos SVGs deste(s) conto(s). Uso: node desenhos/<arquivo>.js  (sobrescreve os SVGs; depois rode npm run folhas)
const { B, C, svg, g, sol, passaro, grama, nuvem, arvore } = require("./comum");
const D = require("node:path").join(__dirname, "../contos/santos-dumont") + "/";

// Alberto adulto: magro, bigode, chapéu de aba virada, paletó de colarinho alto. Pés em (0,0).
const albertoCorpo = `<path d="M-8 -46 L-10 0 M8 -46 L10 0 M-18 1 h9 M9 1 h9"/><path d="M-16 -98 L-20 -44 L20 -44 L16 -98 Z" ${B}/><path d="M0 -92 V-46"/><circle cx="4" cy="-80" r="1.3" ${C}/><circle cx="4" cy="-66" r="1.3" ${C}/>`;
const albertoCabeca = `<path d="M-6 -98 v-6 h12 v6"/><circle cx="0" cy="-114" r="13" ${B}/><circle cx="-5" cy="-115" r="1.5" ${C}/><circle cx="5" cy="-115" r="1.5" ${C}/><path d="M-8 -107 q4 -3 8 0 q4 -3 8 0"/><path d="M-13 -122 L-11 -138 H11 L13 -122 Z" ${B}/><path d="M-24 -121 Q0 -128 24 -121 Q0 -115 -24 -121 Z" ${B}/><path d="M-12 -127 h24"/>`;

// 14-bis de lado, voando da direita para a esquerda (a caixa da frente vai na frente).
const quatorzeBis = `
<path d="M-120 0 H90"/>
<path d="M-140 -14 h44 v28 h-44 Z" ${B}/><path d="M-118 -14 v28"/>
<path d="M-20 -26 h110 v40 h-110 Z" ${B}/><path d="M-20 -6 h110 M8 -26 v40 M35 -26 v40 M62 -26 v40"/>
<path d="M98 -20 q8 20 0 40 q-8 -20 0 -40 Z" ${B}/><path d="M90 0 h8"/>
<path d="M20 14 v14 M40 14 v14"/><circle cx="20" cy="32" r="5" ${B}/><circle cx="40" cy="32" r="5" ${B}/>
<path d="M14 14 v-34" stroke="none"/>`;
const piloto = `<path d="M-8 -6 h16 v12 h-16 Z" ${B}/><path d="M-5 -6 v-14 h10 v14" ${B}/><circle cx="0" cy="-26" r="6" ${B}/><path d="M-9 -30 Q0 -34 9 -30 M-5 -31 v-5 h10 v5" ${B}/>`;

svg(D + "1.svg", "O menino Alberto deitado na grama, olhando os passarinhos e as nuvens", `
${nuvem(80, 60)}${nuvem(250, 40, 1.2)}
${passaro(180, 70)}${passaro(210, 90, 0.8)}${passaro(320, 80)}
<path d="M0 200 Q200 190 400 200"/>
${arvore(350, 205, 1.1)}
${grama([[30, 240], [250, 245], [320, 238]])}
${g(150, 206, `
  <path d="M60 -4 L110 -14 L124 -6 M60 4 L104 -2 L120 2"/>
  <path d="M-4 -12 h68 v20 h-68 Z" ${B}/>
  <path d="M6 -12 Q-20 -30 -26 -10"/>
  <circle cx="-20" cy="-8" r="15" ${B}/>
  <path d="M-34 -14 q2 -10 10 -10"/>
  <circle cx="-24" cy="-13" r="1.5" ${C}/><circle cx="-14" cy="-13" r="1.5" ${C}/>
  <path d="M-23 -4 q4 3 8 0"/>`)}
`);

svg(D + "2.svg", "O 14-bis voando baixo sobre o campo, com as pessoas olhando", `
${nuvem(330, 40)}
${g(210, 110, `${quatorzeBis}${g(32, -26, piloto)}`)}
<path d="M320 100 h14 M318 112 h18 M320 124 h14"/>
<path d="M0 200 Q200 192 400 200"/>
${[30, 60, 90, 120, 260, 290, 320, 350, 380]
  .map((x, i) => {
    const chapeu = i % 2 === 0;
    return g(x, 248, `<path d="M-12 0 Q-12 -30 0 -30 Q12 -30 12 0" ${B}/><circle cx="0" cy="-40" r="10" ${B}/>${chapeu ? `<path d="M-14 -46 h28 M-8 -46 v-10 h16 v10" ${B}/>` : `<path d="M-10 -44 q10 -12 20 0"/>`}${i === 2 || i === 6 ? `<path d="M8 -26 l12 -26"/>` : ""}`);
  })
  .join("")}
`);

svg(D + "3.svg", "Alberto acenando ao lado do pequeno avião Demoiselle", `
${sol(60, 50)}
${passaro(150, 50)}
<path d="M0 220 Q200 212 400 220"/>
${grama([[20, 240], [160, 245], [380, 240]])}
${g(250, 214, `
  <path d="M-80 -20 L40 -36 M-80 -20 L40 -6"/>
  <path d="M-92 -36 h18 v30 h-18 Z M-96 -21 h26" ${B}/>
  <path d="M-30 -72 h110 l-4 10 h-102 Z" ${B}/>
  <path d="M10 -62 L22 -30 M50 -62 L38 -30"/>
  <path d="M40 -36 v30"/>
  <path d="M48 -40 q6 18 0 36 q-6 -18 0 -36 Z" ${B}/>
  <path d="M20 -6 L14 2 M34 -6 L40 2"/>
  <circle cx="14" cy="4" r="6" ${B}/><circle cx="40" cy="4" r="6" ${B}/>`)}
${g(110, 222, `${albertoCorpo}<path d="M-14 -92 Q-24 -70 -20 -54"/><path d="M14 -92 Q28 -110 24 -130"/><circle cx="24" cy="-132" r="4" ${B}/>${albertoCabeca}`)}
`);

svg(D + "capa.svg", "Santos Dumont acenando e o 14-bis voando", `
${nuvem(60, 50)}${nuvem(320, 220, 0.9)}
${g(230, 90, `${quatorzeBis}${g(32, -26, piloto)}`, "scale(0.95)")}
<path d="M0 270 Q200 262 400 270"/>
${grama([[200, 290], [330, 288]])}
${g(90, 272, `${albertoCorpo}<path d="M-14 -92 Q-24 -70 -20 -54"/><path d="M14 -92 Q28 -110 24 -130"/><circle cx="24" cy="-132" r="4" ${B}/>${albertoCabeca}`, "scale(1.2)")}
`, 300);
