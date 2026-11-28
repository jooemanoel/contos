// Gerador dos SVGs deste(s) conto(s). Uso: node desenhos/<arquivo>.js  (sobrescreve os SVGs; depois rode npm run folhas)
const { B, C, svg, g, sol, passaro, grama, nuvem, girafa, elefante, coelho, tartaruga, pomba } = require("./comum");
const D = require("node:path").join(__dirname, "../contos/noe-e-a-arca") + "/";

// Noé: careca no alto, cabelo dos lados, barba comprida, túnica longa com cinto. Pés em (0,0).
const noeCorpo = `<path d="M-20 2 h12 M8 2 h12"/><path d="M-18 -88 Q-26 -40 -26 0 L26 0 Q26 -40 18 -88 Z" ${B}/><path d="M-23 -50 h46"/>`;
const noeCabeca = `<circle cx="0" cy="-104" r="16" ${B}/><path d="M-15 -112 q-6 4 -3 12 M15 -112 q6 4 3 12"/><circle cx="-6" cy="-108" r="1.6" ${C}/><circle cx="6" cy="-108" r="1.6" ${C}/><path d="M-14 -100 Q-15 -72 0 -64 Q15 -72 14 -100 Q8 -95 0 -97 Q-8 -95 -14 -100 Z" ${B}/><path d="M-6 -88 v12 M0 -86 v14 M6 -88 v12"/>`;

// Arca pronta: casco, casa com janela e telhado. Fundo do casco em (0,0).
const arca = `<path d="M-130 -40 L130 -40 L106 0 L-106 0 Z" ${B}/><path d="M-122 -27 h244 M-114 -14 h228"/><path d="M-70 -40 V-86 H70 V-40 Z" ${B}/><path d="M-84 -86 L0 -116 L84 -86 Z" ${B}/><path d="M-20 -70 h40 v-10 h-40 Z M16 -40 v-32 h24 v32"/>`;

svg(D + "1.svg", "Noé martelando as tábuas da arca", `
${sol(350, 40)}
${passaro(250, 50)}${passaro(280, 70, 0.8)}
<path d="M0 235 Q200 226 400 235"/>
${grama([[20, 250], [150, 252], [380, 250]])}
<path d="M70 205 L58 236 M220 205 L232 236 M145 205 v31"/>
<path d="M70 150 v-42 M110 150 v-52 M150 150 v-52 M190 150 v-52 M230 150 v-42 M70 108 L110 98 H190 L230 108"/>
<path d="M30 150 L260 150 L240 205 L50 205 Z" ${B}/>
<path d="M38 168 h214 M44 186 h202 M100 150 v55 M170 150 v55"/>
<path d="M262 232 h46 v-6 h-46 Z M264 226 h42 v-6 h-42 Z" ${B}/>
${g(330, 234, `${noeCorpo}
  <path d="M-16 -80 Q-34 -66 -40 -54"/><circle cx="-40" cy="-52" r="4" ${B}/>
  <path d="M-44 -48 L-40 -60 L-22 -12 L-26 -10 Z" ${B}/>
  <path d="M16 -80 Q36 -96 32 -116"/>
  <path d="M32 -116 L20 -140"/><path d="M10 -146 L28 -136 L24 -130 L6 -140 Z" ${B}/>
  <circle cx="32" cy="-117" r="4" ${B}/>
  ${noeCabeca}
  <path d="M-48 -136 l-8 -6 M-44 -146 l-4 -10 M-56 -124 h-10"/>`)}
`);

svg(D + "2.svg", "Os animais entrando na arca, de dois em dois", `
${nuvem(60, 40)}${nuvem(320, 30, 0.8)}
<path d="M0 230 Q200 222 400 230"/>
${g(298, 228, `${arca}<path d="M-60 -40 L-36 -40 L-96 0 L-120 0 Z" ${B}/><path d="M-62 -30 l16 0 M-76 -18 l16 0"/>`, "scale(0.75)")}
${g(40, 232, elefante, "scale(0.75)")}
${g(74, 236, elefante, "scale(0.9)")}
${g(142, 230, girafa, "scale(0.85)")}
${g(170, 235, girafa)}
${g(214, 230, coelho)}${g(198, 235, coelho, "scale(0.9)")}
${passaro(200, 80)}${passaro(226, 66, 0.8)}
`);

svg(D + "3.svg", "O arco-íris sobre a arca, com Noé e os animais olhando", `
<path d="M40 190 A160 150 0 0 1 360 190 M54 190 A146 136 0 0 1 346 190 M68 190 A132 122 0 0 1 332 190 M82 190 A118 108 0 0 1 318 190 M96 190 A104 94 0 0 1 304 190"/>
<path d="M0 200 L90 120 L150 165 L200 140 L260 175 L400 200 V260 H0 Z" ${B} stroke="none"/><path d="M0 200 L90 120 L150 165 L200 140 L260 175 L400 200"/>
${g(200, 142, arca, "scale(0.4)")}
<path d="M0 240 Q200 228 400 240" />
<path d="M0 240 Q200 228 400 240 V260 H0 Z" ${B} stroke="none"/>
${pomba(300, 60)}
${g(70, 248, `${noeCorpo}<path d="M-16 -80 Q-30 -60 -26 -46 M16 -80 Q30 -96 26 -116"/><circle cx="26" cy="-118" r="4" ${B}/>${noeCabeca}`)}
${g(130, 252, coelho)}
${g(300, 252, girafa, "scale(0.9)")}
${g(230, 252, tartaruga)}
`);

svg(D + "capa.svg", "A arca de Noé boiando, com a girafa e o elefante na janela", `
<path d="M30 200 A170 160 0 0 1 370 200 M45 200 A155 145 0 0 1 355 200 M60 200 A140 130 0 0 1 340 200 M75 200 A125 115 0 0 1 325 200"/>
${pomba(330, 60)}
${g(200, 250, `${arca}`, "scale(1.15)")}
${g(150, 184, `<path d="M12 -20 L22 -60 L32 -58 L24 -16 Z" ${B}/><path d="M26 -67 l-2 -8 M32 -68 v-8"/><ellipse cx="34" cy="-62" rx="12" ry="7" ${B}/><circle cx="36" cy="-65" r="1.5" ${C}/><circle cx="24" cy="-36" r="2.5"/>`)}
<path d="M0 250 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0 V300 H0 Z" ${B} stroke="none"/>
<path d="M0 250 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0 q20 -12 40 0 q20 12 40 0"/>
<path d="M20 275 q20 -10 40 0 q20 10 40 0 M180 282 q20 -10 40 0 q20 10 40 0 M300 272 q20 -10 40 0"/>
`, 300);
