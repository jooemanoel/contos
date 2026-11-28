// Gerador dos SVGs deste(s) conto(s). Uso: node desenhos/<arquivo>.js  (sobrescreve os SVGs; depois rode npm run folhas)
const { B, C, svg, g, sol, passaro, grama, nuvem, arvore } = require("./comum");
const S = require("node:path").join(__dirname, "../contos/o-saci") + "/";
const I = require("node:path").join(__dirname, "../contos/a-iara") + "/";

// Saci: uma perna só, bermuda, gorro pontudo caído para o lado, cachimbo. Pé em (0,0).
const saci = (bracos = `<path d="M-10 -56 Q-22 -46 -24 -34 M10 -56 Q22 -46 24 -34"/>`) =>
  `<path d="M0 -28 V0 M-6 1 h12"/><path d="M-12 -34 h24 l2 10 h-28 Z" ${B}/>${bracos}<path d="M-11 -60 L-12 -32 L12 -32 L11 -60 Z" ${B}/><circle cx="0" cy="-72" r="12" ${B}/><path d="M-13 -78 Q-6 -110 22 -104 Q8 -96 13 -78 Z" ${B}/><circle cx="23" cy="-104" r="3" ${B}/><path d="M-14 -78 h28"/><circle cx="-4" cy="-72" r="1.5" ${C}/><circle cx="5" cy="-72" r="1.5" ${C}/><path d="M-4 -66 q4 4 9 0"/><path d="M5 -65 l10 4"/><path d="M14 -64 h6 v6 h-6 Z" ${B}/><path d="M18 -68 q2 -4 0 -8 M22 -70 q3 -5 0 -10"/>`;
const redemoinho = (x, y, s = 1) => g(x, y, `<path d="M-30 0 Q0 8 30 0 M-24 -14 Q0 -6 24 -14 M-30 -28 Q0 -20 26 -30 M-20 -44 Q2 -36 22 -46"/><path d="M-36 -20 l-6 -4 M36 -36 l6 -2 M-30 -48 l-4 -6"/>`, s !== 1 ? `scale(${s})` : "");
// Tonico: boné com aba, camiseta e bermuda. Vó Dita: coque, óculos, avental, saia comprida.
const tonico = (bracos = `<path d="M-12 -62 Q-20 -48 -18 -36 M12 -62 Q20 -48 18 -36"/>`, bone = true) =>
  `<path d="M-6 -30 L-7 0 M6 -30 L7 0 M-13 1 h7 M6 1 h7"/><path d="M-12 -36 h24 v8 h-24 Z" ${B}/>${bracos}<path d="M-12 -66 L-12 -34 L12 -34 L12 -66 Z" ${B}/><circle cx="0" cy="-78" r="12" ${B}/>${bone ? `<path d="M-12 -82 Q0 -96 12 -82 Z M10 -82 h12" ${B}/>` : `<path d="M-12 -80 q4 -10 12 -10 q10 0 12 10"/>`}<circle cx="-4" cy="-77" r="1.4" ${C}/><circle cx="4" cy="-77" r="1.4" ${C}/><path d="M-4 -71 q4 3 8 0"/>`;
const vo = (bracos) =>
  `<path d="M-16 1 h10 M6 1 h10"/>${bracos}<path d="M-12 -82 L-24 0 L24 0 L12 -82 Z" ${B}/><path d="M-10 -66 L-14 -24 L14 -24 L10 -66 Z" ${B}/><circle cx="0" cy="-96" r="14" ${B}/><circle cx="0" cy="-114" r="7" ${B}/><path d="M-14 -100 Q0 -112 14 -100"/><circle cx="-5" cy="-95" r="4"/><circle cx="5" cy="-95" r="4"/><path d="M-1 -95 h2"/><path d="M-5 -86 q5 3 10 0"/>`;
const bambu = (x, y, h = 160) => `<path d="M${x - 5} ${y} V${y - h} M${x + 5} ${y} V${y - h} M${x - 5} ${y - h * 0.3} h10 M${x - 5} ${y - h * 0.6} h10 M${x - 5} ${y - h * 0.85} h10 M${x + 5} ${y - h * 0.62} q14 -6 22 -20 q-14 2 -22 12"/>`;

svg(S + "1.svg", "A vó Dita contando a história do Saci para Tonico, perto do fogão a lenha", `
<path d="M0 236 H400"/>
<path d="M240 236 V150 H380 V236" ${B}/><path d="M240 170 H380 M262 236 v-40 h40 v40 M320 150 V90 h24 V150"/><path d="M270 196 q6 -16 12 -6 q4 -14 10 2"/>
<path d="M300 150 q-8 -6 0 -14 h-12 v14 Z" ${B}/><path d="M290 132 q2 -6 0 -10 M296 130 q2 -6 0 -10"/>
<path d="M150 192 h50 v-6 h-50 Z M154 192 v44 M196 192 v44 M196 186 v-50" ${B}/>
${g(175, 238, vo(`<path d="M-11 -76 Q-30 -60 -34 -46 M11 -76 Q26 -60 22 -44"/>`))}
${g(90, 238, tonico(`<path d="M-12 -62 Q-20 -48 -18 -36 M12 -62 Q24 -58 30 -50"/>`))}
<path d="M0 40 h120 V110 H0" /><path d="M60 40 V110"/>
`);

svg(S + "2.svg", "O Saci equilibrado numa perna só, na beira do riacho, conversando com Tonico", `
${bambu(40, 200, 170)}${bambu(62, 200, 150)}${bambu(84, 200, 180)}
<path d="M0 200 H150 Q190 210 170 260 M400 200 H250 Q210 210 230 260"/>
<path d="M180 220 q10 -6 20 0 M196 236 q10 -6 20 0 M184 250 q10 -6 20 0"/>
${redemoinho(120, 200, 0.9)}
${g(120, 202, saci(`<path d="M-10 -56 L6 -50 M10 -56 L-4 -48"/>`), "scale(1.25)")}
${g(320, 206, tonico(`<path d="M-12 -62 Q-26 -70 -30 -82 M12 -62 Q20 -48 18 -36"/>`, false), "scale(1.25)")}
${passaro(280, 50)}${sol(360, 40, 14)}
`);

svg(S + "capa.svg", "O Saci pulando numa perna só no meio de um redemoinho", `
${bambu(40, 260, 220)}${bambu(70, 260, 200)}${bambu(350, 260, 230)}${bambu(378, 260, 190)}
<path d="M0 260 Q200 252 400 260"/>
${redemoinho(200, 262, 1.8)}
${g(200, 246, saci(`<path d="M-10 -56 Q-26 -64 -30 -78 M10 -56 Q26 -50 30 -40"/>`), "scale(2)")}
<path d="M240 260 l6 -6 M160 258 l-6 -6"/>
`, 300);

// ---------- Iara ----------
// Iara: cabelo muito comprido, cauda de peixe com escamas. Sentada; base da pedra em (0,0).
const iara = `
<path d="M-40 0 Q-40 -30 0 -32 Q40 -30 44 0 Z" ${B}/>
<path d="M-4 -50 Q-30 -40 -36 -20 Q-44 -6 -56 -14 Q-50 -2 -62 6 Q-46 8 -34 -6 Q-12 -26 10 -34 Z" ${B}/>
<path d="M-24 -34 q4 4 8 0 M-36 -22 q4 4 8 0 M-14 -40 q4 4 8 0"/>
<path d="M-10 -86 L-6 -48 L12 -46 L10 -86 Z" ${B}/>
<path d="M-8 -78 Q-20 -64 -16 -52 M10 -78 Q22 -68 26 -58"/>
<path d="M-12 -108 Q-26 -80 -22 -40 Q-16 -60 -12 -80 M12 -108 Q28 -76 24 -36 Q18 -60 12 -80" ${B}/>
<circle cx="0" cy="-98" r="12" ${B}/>
<path d="M-12 -100 Q0 -116 12 -100"/>
<circle cx="-4" cy="-98" r="1.4" ${C}/><circle cx="4" cy="-98" r="1.4" ${C}/><path d="M-4 -92 q4 3 8 0"/>`;
// Jaci na canoa: cabelo liso na altura do ombro, remo.
const jaci = (bracos) =>
  `${bracos}<path d="M-10 -50 L-12 -14 L12 -14 L10 -50 Z" ${B}/><circle cx="0" cy="-62" r="11" ${B}/><path d="M-11 -62 Q-12 -76 0 -75 Q12 -76 11 -62 L12 -50 M-11 -62 L-12 -50 M-8 -66 h16"/><circle cx="-4" cy="-61" r="1.3" ${C}/><circle cx="4" cy="-61" r="1.3" ${C}/><path d="M-3 -56 q3 2 6 0"/>`;
const canoa = `<path d="M-60 -14 Q0 -10 60 -14 Q54 4 0 6 Q-54 4 -60 -14 Z" ${B}/>`;
const agua = (y) => `<path d="M0 ${y} q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0"/>`;
const palmeira = (x, y, s = 1) => g(x, y, `<path d="M0 0 Q6 -60 0 -110"/><path d="M0 -110 Q-30 -124 -50 -100 Q-26 -108 0 -110 Q-14 -140 -40 -146 Q-12 -130 0 -110 Q14 -140 40 -144 Q14 -128 0 -110 Q30 -126 52 -102 Q26 -108 0 -110" ${B}/>`, s !== 1 ? `scale(${s})` : "");

svg(I + "1.svg", "A casinha de palafitas na beira do rio, com a canoa amarrada", `
${sol(340, 60, 18)}
${palmeira(40, 190, 1)}${palmeira(380, 186, 0.8)}
<path d="M0 190 Q60 180 120 190"/>
<path d="M140 120 V210 M180 120 V210 M240 120 V210 M280 120 V210"/>
<path d="M130 120 H290 V70 H130 Z" ${B}/><path d="M120 72 L210 30 L300 72 Z" ${B}/>
<path d="M150 120 v-34 h24 v34 M220 84 h30 v20 h-30 Z M235 84 v20"/>
<path d="M120 120 L100 190 M110 154 h16 M104 172 h16"/>
${agua(200)}${agua(225)}
${g(330, 222, canoa, "scale(0.8)")}<path d="M290 210 L280 140"/>
<path d="M60 240 q10 -6 20 0 M200 248 q10 -6 20 0"/>
`);

svg(I + "2.svg", "A Iara sentada numa pedra no meio do rio, conversando com Jaci na canoa", `
<path d="M150 120 A50 50 0 0 1 250 120"/><path d="M150 120 H250"/><path d="M200 60 v-12 M160 80 l-8 -8 M240 80 l8 -8"/>
<path d="M0 120 H140 M260 120 H400"/>
${palmeira(40, 120, 0.7)}${palmeira(360, 120, 0.6)}
${g(110, 214, iara)}
${agua(214)}${agua(240)}
${g(290, 216, `${jaci(`<path d="M-10 -44 L-20 -28 M10 -44 L24 -24"/><path d="M30 -50 L10 10" /><path d="M10 10 l-6 14 l12 -4 Z" ${B}/>`)}${canoa}`)}
`);

svg(I + "capa.svg", "A Iara sentada numa pedra no rio, com os cabelos compridos", `
<circle cx="320" cy="70" r="22"/><path d="M290 96 h60 M300 104 h40"/>
<path d="M0 150 Q60 140 120 150 M280 150 Q340 140 400 150"/>
${palmeira(40, 150, 0.8)}${palmeira(370, 150, 0.7)}
${g(200, 250, iara, "scale(1.6)")}
<path d="M0 250 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 V300 H0 Z" ${B} stroke="none"/>
${agua(250)}${agua(276)}
${passaro(110, 70)}${passaro(140, 56, 0.8)}
`, 300);
