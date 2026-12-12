// Gerador dos SVGs: 2 fábulas, 2 de ficção, 2 de fadas e 2 de folclore (dezembro de 2026).
// Uso: node desenhos/classicos3.js
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, pessoa, chao, estrelas, estrela, lua, flor, pinheiro, castelo, montanhas, agua } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const piso = (y = 240) => `<path d="M0 ${y} H400"/>`;

// ---------- O rato da cidade e o rato do campo ----------
// Rato em pé, de frente. Pés em (0,0), altura ~70.
const ratinho = ({ extra = "", bracos = "M-12 -28 Q-22 -22 -20 -12 M12 -28 Q22 -22 20 -12", assustado = false } = {}) => `
<path d="M14 -8 Q36 -4 34 -22 Q32 -32 40 -34"/><path d="M-6 -4 V0 M6 -4 V0 M-12 1 h8 M4 1 h8"/>
<path d="M-9 -36 Q-18 -18 -14 -4 H14 Q18 -18 9 -36 Z" ${B}/><path d="${bracos}"/>
<circle cx="-14" cy="-60" r="9" ${B}/><circle cx="14" cy="-60" r="9" ${B}/><circle cx="-14" cy="-60" r="4.5"/><circle cx="14" cy="-60" r="4.5"/>
<path d="M-15 -50 Q-14 -64 0 -64 Q14 -64 15 -50 Q12 -36 0 -33 Q-12 -36 -15 -50 Z" ${B}/>
<circle cx="-5.5" cy="-51" r="${assustado ? 3 : 1.7}" ${assustado ? "" : C}/><circle cx="5.5" cy="-51" r="${assustado ? 3 : 1.7}" ${assustado ? "" : C}/>${assustado ? `<circle cx="-5.5" cy="-51" r="1" ${C}/><circle cx="5.5" cy="-51" r="1" ${C}/>` : ""}
<circle cx="0" cy="-43" r="2.2" ${C}/><path d="M-4 -42 l-13 -3 M-4 -40 l-13 2 M4 -42 l13 -3 M4 -40 l13 2 ${assustado ? "M-2 -37 q2 -3 4 0" : "M-4 -39 q4 4 8 0"}" stroke-width="1.6"/>${extra}`;
const gravata = `<path d="M-3 -33 h6 l-2 5 l4 11 l-5 5 l-5 -5 l4 -11 Z" ${C}/>`;
const palhaChapeu = `<path d="M-12 -62 Q0 -84 12 -62 Z M-20 -62 H20" ${B}/><path d="M-9 -67 h18"/>`;
const milho = (x, y, s = 1, giro = 0) => g(x, y, `<path d="M0 0 Q-12 -14 -8 -34 Q0 -50 8 -34 Q12 -14 0 0 Z" ${B}/><path d="M-8 -30 H8 M-9 -22 H9 M-8 -14 H8 M-4 -40 V-8 M4 -40 V-8 M0 -44 V-6" stroke-width="1.5"/><path d="M0 2 Q-18 -6 -14 -24 Q-4 -14 0 2 Q18 -6 14 -24 Q4 -14 0 2 Z" ${B}/>`, `rotate(${giro}) scale(${s})`);
const queijo = (x, y, s = 1) => g(x, y, `<path d="M-30 0 V-18 L26 -34 L30 -18 V0 Z M-30 -18 H30" ${B}/><circle cx="-14" cy="-8" r="4"/><circle cx="8" cy="-10" r="3"/><circle cx="20" cy="-6" r="2.5"/><circle cx="14" cy="-24" r="2.5"/>`, `scale(${s})`);
const bolo = (x, y, s = 1) => g(x, y, `<path d="M-26 0 V-18 H26 V0 Z M-18 -18 V-34 H18 V-18 Z" ${B}/><path d="M-26 -14 q4 6 9 0 t9 0 t9 0 t9 0 t8 0 t8 0 M-18 -30 q4 6 9 0 t9 0 t9 0 t9 0"/><circle cx="0" cy="-38" r="4" ${B}/><path d="M-36 0 H36"/>`, `scale(${s})`);
const pudim = (x, y, s = 1) => g(x, y, `<path d="M-20 0 L-13 -24 Q0 -30 13 -24 L20 0 Z" ${B}/><path d="M-13 -24 Q-10 -14 -5 -18 Q0 -10 5 -18 Q10 -14 13 -24 M-28 0 H28 M-26 -14 q-4 -3 0 -7 M26 -14 q4 -3 0 -7"/>`, `scale(${s})`);
const RA = pasta("o-rato-da-cidade-e-o-rato-do-campo");
svg(RA + "capa.svg", "Tico, com chapéu de palha, perto do milharal, e Fidélis, de gravata, perto dos prédios", `
${sol(50, 50, 18)}
<path d="M236 284 V120 H280 V284 M280 284 V70 H330 V284 M330 284 V140 H386 V284" ${B}/><path d="${[[246, 134], [262, 134], [246, 158], [262, 158], [246, 182], [262, 182], [290, 84], [310, 84], [290, 108], [310, 108], [290, 132], [310, 132], [290, 156], [310, 156], [342, 154], [364, 154], [342, 178], [364, 178]].map(([x, y]) => `M${x} ${y} h9 v12 h-9 Z`).join(" ")}"/>
${[24, 62, 168].map((x, i) => `<path d="M${x} 284 V${150 + i * 8} M${x} 240 Q${x - 22} 220 ${x - 26} 234 M${x} 220 Q${x + 22} 200 ${x + 26} 214 M${x} 190 Q${x - 18} 172 ${x - 22} 184"/>${milho(x + 7, 206 + i * 6, 0.75, 18)}`).join("")}
${chao(284, 0)}
${g(118, 286, ratinho({ extra: palhaChapeu, bracos: "M-12 -28 Q-22 -22 -20 -12 M12 -28 Q26 -34 28 -46" }), "scale(1.9)")}
${g(292, 286, ratinho({ extra: gravata, bracos: "M-12 -28 Q-26 -34 -28 -46 M12 -28 Q22 -22 20 -12" }), "scale(1.9)")}
`, 300);
svg(RA + "1.svg", "Tico e Fidélis em cima da mesa do banquete, com queijos, bolo e pudim", `
<path d="M200 0 V20 M150 34 Q200 60 250 34 M200 20 V48 M150 34 v-12 M250 34 v-12 M175 43 v-12 M225 43 v-12"/><path d="M146 22 h8 M246 22 h8 M171 31 h8 M221 31 h8"/>
<path d="M8 196 H392 V208 H8 Z" ${B}/><path d="M8 208 q16 22 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 M40 222 V260 M360 222 V260"/>
${queijo(52, 196, 1.15)}${bolo(334, 196, 1.5)}${pudim(200, 196, 1.15)}
${g(126, 196, ratinho({ extra: palhaChapeu, bracos: "M-12 -28 L-26 -40 M12 -28 L26 -40" }), "scale(1.3)")}
${g(262, 196, ratinho({ extra: gravata, bracos: "M-12 -28 L-28 -34 M12 -28 Q22 -22 20 -12" }), "scale(1.3)")}
`);
svg(RA + "2.svg", "O gato com a pata no buraco da parede, e os dois ratos encolhidos do lado de dentro", `
<path d="M214 0 V150 Q214 150 214 158 M214 240 V232 M228 0 V150 M228 240 V232"/><path d="M214 158 Q196 160 196 196 Q196 232 214 232 M228 158 V158 M214 150 H228 M214 232 H228"/>
${piso()}
<path d="M0 214 H196 M236 60 h60 v22 h-60 M296 82 h60 v22 h-60 M236 126 h44 v22 h-44 M330 30 h70 v22 h-70 Z"/>
<path d="M20 240 Q-6 180 40 160 Q60 130 96 140 Q140 160 130 240 Z" ${B}/><path d="M24 236 Q-18 230 2 190 Q14 168 4 150"/>
<path d="M124 186 Q170 180 214 198 Q240 194 244 206 Q244 218 214 216 Q160 216 120 220" ${B}/><path d="M236 200 l12 -4 M238 206 h13 M236 212 l12 4"/>
<path d="M64 104 L58 66 L86 84 Q100 80 114 84 L142 66 L138 104 Q146 140 102 146 Q58 142 64 104 Z" ${B}/><circle cx="86" cy="108" r="6"/><circle cx="118" cy="108" r="6"/><path d="M86 103 v10 M118 103 v10 M97 122 h10 l-5 5 Z M102 127 v4 q-8 8 -14 1 M102 131 q8 8 14 1 M78 120 l-26 -4 M78 126 l-26 4 M126 120 l26 -4 M126 126 l26 4 M78 94 l12 5 M126 94 l-12 5"/>
${g(300, 240, ratinho({ extra: palhaChapeu, assustado: true, bracos: "M-12 -28 Q-18 -30 -8 -34 M12 -28 Q18 -30 8 -34" }), "scale(1.25)")}
${g(358, 240, ratinho({ extra: gravata, assustado: true }), "scale(1.25)")}
`);

// ---------- O vento e o sol ----------
const solRosto = (x, y, r = 36) => `<path d="${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `M${(x + (r + 8) * Math.cos(a)).toFixed(1)} ${(y + (r + 8) * Math.sin(a)).toFixed(1)} L${(x + (r + (i % 2 ? 16 : 24)) * Math.cos(a)).toFixed(1)} ${(y + (r + (i % 2 ? 16 : 24)) * Math.sin(a)).toFixed(1)}`; }).join(" ")}"/><circle cx="${x}" cy="${y}" r="${r}" ${B}/><circle cx="${x - r * 0.35}" cy="${y - r * 0.1}" r="2.6" ${C}/><circle cx="${x + r * 0.35}" cy="${y - r * 0.1}" r="2.6" ${C}/><path d="M${x - r * 0.4} ${y + r * 0.25} q${r * 0.4} ${r * 0.4} ${r * 0.8} 0"/><circle cx="${x - r * 0.62}" cy="${y + r * 0.2}" r="${r * 0.12}"/><circle cx="${x + r * 0.62}" cy="${y + r * 0.2}" r="${r * 0.12}"/>`;
// Vento: nuvem com rosto, bochechas cheias, soprando para a direita.
const vento = (x, y, s = 1, sopra = true) => g(x, y, `<path d="M-50 24 Q-78 20 -70 -4 Q-74 -30 -46 -30 Q-32 -56 -4 -44 Q22 -54 34 -30 Q52 -24 46 -4 Q60 10 40 22 Q20 34 -6 28 Q-30 38 -50 24 Z" ${B}/><circle cx="-8" cy="-14" r="2.8" ${C}/><circle cx="22" cy="-14" r="2.8" ${C}/><path d="M-18 -26 l14 5 M30 -26 l-12 5"/>${sopra ? `<circle cx="-14" cy="4" r="9"/><ellipse cx="32" cy="6" rx="5" ry="6" ${B}/><path d="M56 -6 q30 -10 56 0 t56 0 M60 8 q34 -8 70 2 t60 2 M54 20 q30 0 54 12 t50 6"/>` : `<path d="M2 8 q8 8 16 0"/>`}`, `scale(${s})`);
const casaco = `<path d="M-16 -96 L-24 -34 H24 L16 -96 Q0 -88 -16 -96 Z" ${B}/><path d="M0 -92 V-34"/><circle cx="5" cy="-80" r="2" ${C}/><circle cx="5" cy="-67" r="2" ${C}/><circle cx="5" cy="-54" r="2" ${C}/><circle cx="5" cy="-42" r="2" ${C}/>`;
const viajante = (bracos, { chapeu = "", extra = "", casacoOn = true, sorriso = true } = {}) => pessoa({ cabelo: "curto", chapeu, sorriso, braco: "<path/>", extra: (casacoOn ? casaco : "") + bracos + extra });
const abraco = `<path d="M-14 -88 Q-34 -66 8 -62 M14 -88 Q34 -70 -8 -56" /><path d="M-15 -97 L-19 -108 L-8 -98 M15 -97 L19 -108 L8 -98" ${B}/>`;
const VS = pasta("o-vento-e-o-sol");
svg(VS + "capa.svg", "O vento, de bochechas cheias, e o sol, sorrindo, acima do viajante de casaco na estrada", `
${vento(86, 78, 0.95, false)}${solRosto(316, 76, 38)}
${montanhas(206)}
${chao(212, 8)}<path d="M150 300 Q190 250 214 209 M290 300 Q250 250 236 208"/>
${g(206, 288, viajante(`<path d="M-14 -88 Q-30 -70 -24 -52 M14 -88 Q34 -84 26 -102"/><path d="M26 -100 L46 -126"/><path d="M34 -140 Q58 -148 62 -126 Q56 -108 40 -118 Q30 -130 34 -140 Z" ${B}/>`, { chapeu: "aba" }), "scale(1.15)")}
${grama([[60, 250], [100, 280], [330, 254], [364, 284]])}
`, 300);
svg(VS + "1.svg", "O vento soprando com as bochechas cheias, e o viajante agarrado ao casaco", `
${vento(86, 82, 1.05)}
${chao(236, 4)}
<path d="M356 236 Q350 190 376 150"/><path d="M372 160 Q350 130 372 108 Q398 92 410 120 V170 Q390 174 372 160 Z" ${B}/>
${pinheiro(330, 236, 0.9)}<path d="M316 150 q14 -20 28 0 Z M306 150 h48" ${B}/>
${g(232, 242, viajante(abraco, { sorriso: false, extra: `<path d="M-10 -120 l7 3 M10 -120 l-7 3"/>` }), "rotate(-6) scale(1.2)")}
<path d="M150 176 q8 -8 16 0 q-8 8 -16 0 M290 110 q8 -8 16 0 q-8 8 -16 0 M274 210 q8 -8 16 0 q-8 8 -16 0 M120 208 q8 -8 16 0 q-8 8 -16 0"/>
`);
svg(VS + "2.svg", "O viajante deitado na sombra da árvore, com o casaco dobrado debaixo da cabeça e o sol sorrindo", `
${solRosto(80, 72, 36)}${passaro(170, 60)}${passaro(200, 80)}
${chao(224, 6)}
${g(318, 226, `<path d="M-12 0 Q-6 -40 -10 -80 H12 Q8 -40 16 0 Z" ${B}/><path d="M0 -74 C-76 -70 -84 -150 -34 -156 C-28 -206 50 -206 54 -160 C100 -156 92 -70 0 -74 Z" ${B}/><path d="M-40 -120 q8 -7 16 0 M10 -150 q8 -7 16 0 M30 -106 q8 -7 16 0"/>`)}
<path d="M242 244 V222 Q262 214 286 222 V244 Z" ${B}/><path d="M242 234 h44"/><circle cx="252" cy="228" r="2" ${C}/><circle cx="264" cy="226" r="2" ${C}/>
<path d="M136 226 L214 222 L214 246 L136 246 Z" ${B}/><path d="M136 226 H72 M136 236 H74 M136 246 H72 M72 226 q-8 -10 -4 -14 M72 246 q-8 -10 -4 -14"/><path d="M200 222 Q176 206 164 222"/>
<circle cx="232" cy="222" r="17" ${B}/><path d="M236 205 Q252 208 249 224 Q244 238 236 239"/><path d="M221 220 q4 4 8 0 M222 230 q4 3 7 0"/>
<path d="M196 190 h8 l-8 10 h8 M208 166 h10 l-10 13 h10"/>
<path d="M300 246 q14 -20 28 0 Z M290 246 h48" ${B}/>
`);

// ---------- A meia que saiu para passear ----------
const meia = (x, y, s = 1, giro = 0, boca = "M-6 -44 q6 6 12 0") => g(x, y, `<path d="M-16 -80 H16 V-30 Q16 -24 28 -22 Q46 -18 44 -6 Q42 4 26 4 H0 Q-18 2 -16 -18 Z" ${B}/><path d="M-16 -70 H16 M-16 -36 H16 M-16 -28 H17 M-12 -10 L14 -24 M-4 1 L22 -22"/><circle cx="-6" cy="-56" r="2" ${C}/><circle cx="6" cy="-56" r="2" ${C}/><path d="${boca}"/><circle cx="36" cy="-8" r="3"/>`, `rotate(${giro}) scale(${s})`);
const pregador = (x, y) => `<path d="M${x - 3} ${y - 8} h6 v20 h-6 Z" ${B}/>`;
const ME = pasta("a-meia-que-saiu-para-passear");
const sofia = (braco = "baixo") => pessoa({ crianca: true, cabelo: "rabo", roupa: "vestido", braco });
svg(ME + "capa.svg", "As meias Listrada e Listradinho lado a lado no varal, debaixo da primeira estrela", `
${estrela(318, 56, 16)}<path d="M318 30 v-8 M318 82 v8 M292 56 h-8 M344 56 h8"/>${nuvem(40, 70, 1.2)}
<path d="M30 284 V86 M12 92 H48 M370 284 V86 M352 92 H388"/><path d="M30 92 Q200 124 370 92"/>
${meia(146, 224, 1.35)}${meia(238, 224, 1.35)}${pregador(136, 110)}${pregador(158, 112)}${pregador(228, 112)}${pregador(250, 110)}
${chao(284, 6)}${flor(80, 290)}${flor(320, 290)}${grama([[120, 290], [190, 290], [280, 290]])}
`, 300);
svg(ME + "1.svg", "Listrada voando por cima do muro, e Listradinho preso no varal", `
${nuvem(316, 60, 1.1)}${passaro(170, 40)}
<path d="M18 240 V50 M4 56 H34"/><path d="M18 56 Q90 78 214 62 M214 240 V56"/>
${meia(76, 158, 1, 0, "M-5 -42 q5 -6 10 0")}${pregador(66, 70)}${pregador(86, 71)}${pregador(150, 70)}
<path d="M232 240 V150 H400 M232 172 H400 M232 194 H400 M232 216 H400 M270 150 v22 M320 150 v22 M370 150 v22 M250 172 v22 M296 172 v22 M346 172 v22 M270 194 v22 M320 194 v22 M370 194 v22 M250 216 v24 M296 216 v24 M346 216 v24"/>
${meia(286, 128, 0.95, 38)}
<path d="M160 92 q30 -12 60 4 M170 108 q30 -10 56 4 M180 126 q26 -8 48 2"/>
${chao(240, 0)}
`);
const pata = (x, y, s = 1) => g(x, y, `<path d="M-10 0 v-12 M8 0 v-12 M-18 1 h10 M0 1 h10"/><path d="M-46 -40 Q-54 -54 -40 -50 Q-10 -56 14 -44 Q36 -30 20 -16 Q-4 -6 -28 -14 Q-44 -22 -46 -40 Z" ${B}/><path d="M6 -36 V-76 H26 V-34 Z" ${B} stroke="none"/><path d="M6 -42 V-72 M26 -34 V-72"/><circle cx="18" cy="-82" r="15" ${B}/><path d="M31 -86 q18 2 18 6 q-8 4 -18 2 Z" ${B}/><circle cx="21" cy="-86" r="2.2" ${C}/><path d="M-28 -34 q18 -8 34 2 q-12 12 -34 -2"/>`, `scale(${s})`);
svg(ME + "2.svg", "A pata na beira do lago, com a meia Listrada no pescoço, e Sofia chegando", `
${sol(50, 44, 15)}${arvore(350, 190, 1.4)}
${chao(192, 4)}
<path d="M0 214 Q90 196 180 212 Q230 230 170 254 H0 Z" ${B}/><path d="M20 232 q12 -5 24 0 t24 0 M90 244 q12 -5 24 0 t24 0"/>
${pata(180, 232, 1.35)}
<path d="M184 158 Q204 170 218 158 V176 Q204 186 184 174 Z" ${B}/><path d="M190 160 v16 M198 163 v17 M206 163 v18"/>
<path d="M188 172 L180 212 Q176 224 192 224 Q206 222 202 210 L204 180 Z" ${B}/><path d="M186 182 l18 4 M184 192 l19 4"/><circle cx="190" cy="206" r="1.8" ${C}/><circle cx="198" cy="206" r="1.8" ${C}/><path d="M189 213 q4 4 8 0"/>
${g(300, 246, sofia("frenteEsq"), "scale(1.35)")}
`);

// ---------- O farol que queria dormir ----------
const farol = (x, y, s, { olhos = "abertos", luz = true, boca = "M-9 -92 q9 8 18 0" } = {}) => g(x, y, `${luz ? `<path d="M-22 -184 L-96 -206 M-22 -172 L-96 -158 M22 -184 L96 -206 M22 -172 L96 -158"/>` : ""}
<path d="M-34 0 L-22 -156 H22 L34 0 Z" ${B}/><path d="M-32 -24 H32 M-30 -48 H30 M-24 -128 H24 M-23 -142 H23"/><path d="M-30 -156 H30 V-164 H-30 Z M-20 -164 V-194 H20 V-164 Z M-26 -194 L0 -216 L26 -194 Z" ${B}/><path d="M-7 -164 V-194 M7 -164 V-194 M0 -216 v-9"/>
${olhos === "abertos" ? `<path d="M-16 -118 h12 v14 h-12 Z M4 -118 h12 v14 h-12 Z" ${B}/><circle cx="-10" cy="-110" r="2.6" ${C}/><circle cx="10" cy="-110" r="2.6" ${C}/>` : `<path d="M-17 -110 q6 6 12 0 M5 -110 q6 6 12 0"/>`}<path d="${boca}"/><path d="M-9 0 V-16 Q0 -26 9 -16 V0"/>`, `scale(${s})`);
const vagalume = (x, y, s = 1) => g(x, y, `<path d="M-2 -5 Q-12 -18 -15 -6 Q-12 0 -2 -1 M2 -5 Q12 -18 15 -6 Q12 0 2 -1" ${B}/><ellipse cx="0" cy="2" rx="5" ry="8" ${B}/><circle cx="0" cy="-9" r="5" ${B}/><circle cx="-1.8" cy="-9" r="0.9" ${C}/><circle cx="1.8" cy="-9" r="0.9" ${C}/><path d="M-2 -14 l-3 -5 M2 -14 l3 -5 M-9 11 l-4 3 M0 14 v5 M9 11 l4 3" stroke-width="1.6"/>`, `scale(${s})`);
const ponto = ([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" ${C}/><path d="M${x - 7} ${y} h-2 M${x + 7} ${y} h2 M${x} ${y - 7} v-2 M${x} ${y + 7} v2" stroke-width="1.4"/>`;
const ilha = (y) => `<path d="M60 ${y + 30} Q90 ${y - 10} 200 ${y - 8} Q310 ${y - 10} 340 ${y + 30} Z" ${B}/>`;
const FA = pasta("o-farol-que-queria-dormir");
svg(FA + "capa.svg", "O farol Anselmo aceso à noite na ilha, com vaga-lumes em volta", `
${estrelas([[40, 40], [90, 90], [350, 50], [310, 110], [60, 160], [370, 170]])}
${ilha(264)}${farol(200, 266, 1.08)}
${vagalume(120, 200, 1.4)}${vagalume(286, 190, 1.4)}${vagalume(96, 130, 1.1)}${vagalume(314, 244, 1.1)}
<path d="M0 278 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0"/>
`, 300);
svg(FA + "1.svg", "O farol Anselmo bocejando, e a vaga-lume Clarinha voando perto da sua janela", `
${estrelas([[30, 40], [90, 24], [340, 36], [374, 100]])}
${chao(246, 8)}
${farol(150, 250, 1.05, { boca: "M-9 -84 a9 11 0 1 1 18 0 a9 11 0 1 1 -18 0 Z" })}
${vagalume(244, 138, 2.2)}<path d="M284 170 q20 18 4 34 q-16 12 -30 2" stroke-dasharray="4 7"/>
${flor(310, 248, 1.2)}${flor(346, 250)}${grama([[60, 250], [230, 250], [280, 248]])}
`);
svg(FA + "2.svg", "Os mil vaga-lumes brilhando no alto do farol adormecido, e um barquinho passando ao longe", `
${lua(44, 44, 18)}
${ilha(232)}${farol(200, 238, 0.82, { olhos: "fechados", luz: false, boca: "M-6 -90 q6 5 12 0" })}
${[[140, 40], [160, 70], [120, 76], [100, 44], [146, 100], [168, 24], [232, 28], [254, 54], [236, 82], [278, 40], [284, 78], [258, 104], [112, 106], [308, 60], [80, 80], [300, 104], [200, 20], [176, 112], [226, 110], [132, 128], [276, 126]].map(ponto).join("")}
<path d="M0 222 q20 -6 40 0 q20 6 40 0 M320 222 q20 -6 40 0 q20 6 40 0 M0 250 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0"/>
${g(346, 212, `<path d="M-30 -10 H30 L20 8 H-20 Z" ${B}/><path d="M0 -10 V-54"/><path d="M4 -50 L28 -16 H4 Z M-4 -46 L-20 -16 H-4 Z" ${B}/>`)}
<path d="M222 150 h8 l-8 10 h8 M236 126 h10 l-10 13 h10"/>
`);

// ---------- A princesa e a ervilha ----------
const PR = pasta("a-princesa-e-a-ervilha");
const coroinha = (cy = -112, r = 14) => `<path d="M${-r + 3} ${cy - r + 4} L${-r + 1} ${cy - r - 9} L-5 ${cy - r - 2} L0 ${cy - r - 12} L5 ${cy - r - 2} L${r - 1} ${cy - r - 9} L${r - 3} ${cy - r + 4} Z" ${B}/>`;
const princesa = (braco = "baixo", extra = "") => pessoa({ cabelo: "comprido", roupa: "vestido", braco, extra: coroinha() + `<path d="M-22 -18 q5 6 11 0 q5 6 11 0 q5 6 11 0 q5 6 11 0"/>` + extra });
const ervilha = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" ${B}/><path d="M${x - r * 0.4} ${y - r * 0.3} q${r * 0.3} ${-r * 0.4} ${r * 0.7} ${-r * 0.2}"/>`;
const colchoes = (x, w, y, n, h = 12) => Array.from({ length: n }, (_, i) => { const yy = y - h * (i + 1); const d = i % 3 === 1 ? 4 : i % 3 === 2 ? -3 : 0; return `<rect x="${x + d}" y="${yy}" width="${w}" height="${h}" rx="5" ${B}/><path d="${i % 2 ? Array.from({ length: Math.floor(w / 24) }, (_, k) => `M${x + d + 12 + k * 24} ${yy + 2} v${h - 4}`).join(" ") : `M${x + d + 8} ${yy + h / 2} h${w - 16}`}" stroke-width="1.4"/>`; }).join("");
svg(PR + "capa.svg", "A princesa ao lado da ervilha, que está numa almofadinha de veludo", `
<path d="M30 284 V60 Q30 24 66 24 H334 Q370 24 370 60 V284"/>${piso(284)}
<path d="M222 284 V186 H342 V284 Z M212 186 V172 H352 V186 Z" ${B}/>
<path d="M232 170 Q220 156 234 144 Q282 154 330 144 Q344 156 332 170 Q282 162 232 170 Z" ${B}/><path d="M234 144 l-9 -5 M330 144 l9 -5 M232 170 l-9 4 M332 170 l9 4"/>
${ervilha(282, 134, 15)}<path d="M282 108 v-9 M256 118 l-7 -6 M308 118 l7 -6"/>
${g(132, 288, princesa("frente"), "scale(1.75)")}
`, 300);
const rei = (braco) => pessoa({ cabelo: "careca", chapeu: "coroa", barba: true, roupa: "manto", braco, extra: `<path d="M-18 2 q8 -10 14 0 Z M4 2 q8 -10 14 0 Z" ${B}/>` });
const chuva = (pts) => `<path d="${pts.map(([x, y]) => `M${x} ${y} l-6 14`).join(" ")}"/>`;
svg(PR + "1.svg", "A moça encharcada na porta do castelo, e o rei de chinelos segurando uma vela", `
${nuvem(40, 40, 1.4)}${nuvem(120, 34, 1.3)}<path d="M70 52 l-12 28 h12 l-8 26" stroke-width="3"/>
${chuva([[24, 70], [104, 62], [130, 90], [40, 120], [90, 130], [150, 60], [20, 170], [160, 120], [64, 170], [156, 176], [30, 210]])}
<path d="M190 240 V0 M190 30 h26 v24 h-26 M190 78 h18 v24 h-18 M190 126 h26 v24 h-26 M190 174 h18 v24 h-18"/><path d="M230 240 V90 Q286 40 342 90 V240"/>
${piso()}<ellipse cx="112" cy="246" rx="44" ry="7" ${B}/>
${g(112, 246, pessoa({ cabelo: "comprido", roupa: "vestido", braco: "cintura", extra: `<path d="M-16 -86 q-4 6 0 8 q4 -2 0 -8 M16 -84 q-4 6 0 8 q4 -2 0 -8 M-26 -30 q-4 6 0 8 q4 -2 0 -8 M26 -40 q-4 6 0 8 q4 -2 0 -8 M-14 -96 l-2 12 M14 -96 l2 12"/>` }), "scale(1.25)")}
${g(290, 246, rei("frenteEsq"), "scale(1.2)")}<path d="M232 148 v-20 h9 v20 Z" ${B}/><path d="M236 126 q-6 -8 0 -15 q6 7 0 15 Z" ${B}/>
`);
svg(PR + "2.svg", "A princesa no alto da pilha de colchões, com uma escada encostada e a ervilha lá embaixo", `
<path d="M40 30 h60 v70 h-60 Z M70 30 v70 M40 65 h60"/>${lua(84, 52, 9)}
${piso(248)}
<path d="M132 248 V214 H352 V248 M124 250 V204 M360 250 V204"/>${ervilha(242, 210, 5)}
${colchoes(134, 216, 205, 13, 10.5)}
<path d="M206 70 Q210 44 240 44 H318 Q346 46 346 70 Z" ${B}/><path d="M214 60 q16 8 32 0 t32 0 t32 0 t30 0"/>
<path d="M140 69 Q134 46 162 46 H190 Q210 48 206 69 Z" ${B}/>
<circle cx="184" cy="40" r="17" ${B}/><path d="M167 40 Q166 22 184 22 Q202 22 201 40 M167 40 q-4 10 -8 18 M201 40 q4 8 8 12"/><circle cx="178" cy="39" r="4"/><circle cx="190" cy="39" r="4"/><circle cx="178" cy="40" r="1.2" ${C}/><circle cx="190" cy="40" r="1.2" ${C}/><path d="M180 50 h8"/>${g(184, 138, coroinha(-100, 15))}
<path d="M92 248 L128 52 M112 248 L146 60 M96 226 l20 2 M101 200 l19 2 M106 174 l18 2 M110 148 l18 2 M115 122 l18 2 M120 96 l17 2 M124 72 l17 2"/>
`);

// ---------- Rapunzel ----------
const RP = pasta("rapunzel");
const tranca = (x, y0, y1, w = 7) => { let d = ""; for (let y = y0; y < y1; y += 12) d += `M${x} ${y} q${-w} 6 0 12 q${w} -6 0 -12 Z `; return `<path d="${d}" ${B}/>`; };
const torre = (x, y, s, janela = "") => g(x, y, `<path d="M-40 0 L-34 -150 H34 L40 0 Z" ${B}/><path d="M-46 -150 H46 V-164 H-46 Z" ${B}/><path d="M-50 -164 L0 -216 L50 -164 Z" ${B}/><path d="M0 -216 v-14 l14 5 l-14 5 M-30 -30 h14 M10 -20 h16 M-20 -56 h16 M14 -64 h14 M-30 -86 h12 M10 -12 h10 M-34 -8 h12"/><path d="M-16 -96 V-126 Q0 -144 16 -126 V-96 Z" ${B}/>${janela}`, `scale(${s})`);
const rapCabeca = `<circle cx="0" cy="-112" r="11" ${B}/><path d="M-11 -112 Q-11 -125 0 -125 Q11 -125 11 -112 Q4 -122 -11 -112"/><circle cx="-4" cy="-111" r="1.5" ${C}/><circle cx="4" cy="-111" r="1.5" ${C}/><path d="M-3 -106 q3 3 6 0"/><path d="M-21 -96 H21 V-90 H-21 Z" ${B}/>`;
svg(RP + "capa.svg", "Rapunzel na janela da torre, penteando a trança muito comprida", `
<path d="M70 300 V40 H330 V300" ${B}/><path d="M70 70 h30 M70 110 h22 M300 64 h30 M308 120 h22 M70 170 h26 M304 186 h26 M70 236 h30 M300 250 h30 M100 40 v30 M300 40 v24"/>
<path d="M118 232 V122 Q200 10 282 122 V232 Z" ${B}/>
${g(196, 332, pessoa({ cabelo: "comprido", roupa: "vestido", braco: "<path/>" }), "scale(1.75)")}
<path d="M96 300 V232 H304 V300 Z" ${B} stroke="none"/><path d="M104 232 H296 V248 H104 Z" ${B}/>
<path d="M216 120 Q238 150 232 188"/>${tranca(232, 180, 296, 12)}
<path d="M180 190 Q196 214 222 206 M214 178 Q238 190 240 204"/><circle cx="224" cy="205" r="5" ${B}/><circle cx="240" cy="207" r="5" ${B}/>
${g(128, 224, p.passaroPousado, "scale(1.2)")}${flor(270, 234, 0.9)}
`, 300);
svg(RP + "1.svg", "A torre no meio da floresta, com Rapunzel na janela e a trança caindo até o chão", `
${sol(50, 42, 15)}${passaro(300, 50)}${passaro(330, 70)}
${chao(230, 8)}
${pinheiro(40, 232, 1.2)}${pinheiro(96, 228, 0.95)}${pinheiro(306, 228, 1)}${pinheiro(364, 234, 1.3)}
${torre(200, 236, 1, rapCabeca)}${tranca(212, 142, 236, 6)}
${flor(140, 244)}${flor(268, 246)}${grama([[110, 246], [250, 248], [330, 250]])}
`);
svg(RP + "2.svg", "Rapunzel de cabelo curto, descendo pela trança amarrada na janela", `
${chao(240, 6)}${pinheiro(44, 240, 1.2)}${pinheiro(110, 240, 0.9)}
<path d="M236 240 V0 M400 240 H236" /><path d="M236 34 h30 v22 h-30 M236 96 h24 v22 h-24 M236 160 h30 v22 h-30 M330 130 h40 v22 h-40 Z M300 190 h40 v22 h-40 Z"/>
<path d="M276 96 V34 Q312 -6 348 34 V96 Z" ${B}/><path d="M266 96 H358 V108 H266 Z" ${B}/>
<path d="M300 100 Q250 70 206 96"/>${tranca(204, 92, 236, 7)}
${g(176, 214, pessoa({ cabelo: "cacheado", roupa: "vestido", braco: `<path d="M-14 -90 Q2 -104 22 -84 M14 -90 Q26 -108 24 -116"/><circle cx="23" cy="-83" r="3.5" ${B}/><circle cx="24" cy="-118" r="3.5" ${B}/>` }), "scale(1.15)")}
${passaro(60, 60)}${flor(290, 246)}${flor(350, 248)}
`);

// ---------- A gralha-azul ----------
const araucaria = (x, y, s = 1) => g(x, y, `<path d="M-5 0 L-3 -120 H3 L5 0 Z" ${B}/><path d="M0 -96 Q-30 -92 -44 -112 M0 -96 Q30 -92 44 -112 M0 -110 Q-32 -108 -50 -132 M0 -110 Q32 -108 50 -132 M0 -120 Q-22 -122 -34 -146 M0 -120 Q22 -122 34 -146 M0 -120 V-148"/>${[[-46, -116], [46, -116], [-52, -136], [52, -136], [-35, -150], [35, -150], [0, -154], [-18, -142], [18, -142]].map(([a, b]) => `<path d="M${a - 11} ${b + 4} Q${a - 12} ${b - 8} ${a} ${b - 9} Q${a + 12} ${b - 8} ${a + 11} ${b + 4} Q${a} ${b + 9} ${a - 11} ${b + 4} Z" ${B}/>`).join("")}`, `scale(${s})`);
// Gralha pousada, virada para a direita, pés em (0,0).
const gralha = (x, y, s = 1, extra = "") => g(x, y, `<path d="M-2 0 V-10 M8 0 V-10 M-6 1 h9 M4 1 h9"/><path d="M-22 -18 L-58 -2 L-52 6 L-16 -8 Z" ${B}/><path d="M-26 -20 Q-20 -42 6 -44 Q30 -42 24 -22 Q12 -6 -8 -8 Q-24 -10 -26 -20 Z" ${B}/><path d="M-22 -20 Q-4 -36 12 -22 Q-2 -8 -22 -20 Z"/><path d="M8 -40 Q4 -66 24 -68 Q42 -66 40 -50 Q36 -32 24 -26 Q14 -30 8 -40 Z" fill="currentColor"/><path d="M14 -64 Q16 -80 28 -78 Q24 -74 28 -67 Z" fill="currentColor"/><path d="M39 -56 L56 -50 L39 -46 Z" ${B}/><circle cx="31" cy="-55" r="3" fill="#FFFFFF" stroke="none"/><circle cx="31.5" cy="-55" r="1.3" ${C} stroke="none"/>${extra}`, `scale(${s})`);
const gralhaVoando = (x, y, s = 1, giro = 0) => g(x, y, `<path d="M-30 2 L-64 14 L-62 4 L-32 -8 Z" ${B}/><path d="M-34 -2 Q-10 -16 22 -10 Q30 2 10 8 Q-14 14 -34 -2 Z" ${B}/><path d="M16 -12 Q26 -26 40 -18 Q48 -10 40 0 Q28 8 16 2 Z" fill="currentColor"/><path d="M44 -14 L60 -10 L44 -5 Z" ${B}/><circle cx="36" cy="-11" r="2.4" fill="#FFFFFF" stroke="none"/><path d="M-12 -8 Q-40 -40 -30 -66 Q0 -50 10 -8 Z" ${B}/><path d="M-22 -50 Q-8 -30 -4 -10 M-12 -52 Q0 -30 3 -10"/><path d="M0 4 Q-14 30 -2 48 Q16 30 14 4 Z" ${B}/>`, `rotate(${giro}) scale(${s})`);
const pinhao = (x, y, s = 1, giro = 0) => g(x, y, `<path d="M0 0 Q-8 -8 -5 -18 Q0 -24 5 -18 Q8 -8 0 0 Z" ${B}/><path d="M-5 -16 q5 3 10 0"/>`, `rotate(${giro}) scale(${s})`);
const GR = pasta("a-gralha-azul");
svg(GR + "capa.svg", "A gralha-azul pousada, com um pinhão no bico, e as araucárias ao fundo", `
${sol(52, 52, 18)}${nuvem(250, 50, 1.1)}
<path d="M0 236 Q110 206 210 232 Q310 210 400 230"/>
${araucaria(70, 250, 0.95)}${araucaria(338, 246, 1.15)}
${chao(282, 6)}
${gralha(190, 280, 2, pinhao(62, -40, 0.75, 70))}
${pinhao(270, 286, 1, 40)}${pinhao(296, 288, 1, -50)}${grama([[110, 286], [330, 290], [30, 288]])}
`, 300);
svg(GR + "1.svg", "A gralha voando para o alto, acima dos pinheiros e das nuvens", `
<path d="M200 0 L176 34 M240 0 L250 30 M150 0 L120 30 M290 0 L316 28"/>
${gralhaVoando(206, 92, 1.35, -32)}
${nuvem(20, 150, 1.5)}${nuvem(110, 168, 1.2)}${nuvem(250, 172, 1.4)}${nuvem(340, 146, 1.3)}
${araucaria(60, 262, 0.5)}${araucaria(130, 264, 0.42)}${araucaria(204, 262, 0.5)}${araucaria(280, 264, 0.42)}${araucaria(346, 262, 0.5)}
`);
svg(GR + "2.svg", "A gralha-azul enterrando um pinhão, com um pinheirinho brotando ao lado", `
${araucaria(46, 206, 1)}${araucaria(360, 204, 1.1)}${nuvem(170, 50, 1.1)}
<path d="M0 206 H400"/>
<path d="M150 206 Q168 238 186 206" ${B}/>${pinhao(168, 228, 1, 10)}
<path d="M146 206 q-12 -10 -22 0 M190 206 q10 -8 20 0"/>
${g(206, 206, gralha(0, 0, 1.45), "scale(-1 1) rotate(14)")}
<path d="M290 206 V164 M290 196 L276 184 M290 196 L304 184 M290 182 L278 170 M290 182 L302 170 M290 164 l-6 -8 M290 164 l6 -8"/><path d="M290 206 V238 M290 216 l-10 10 M290 222 l10 10"/>${pinhao(290, 222, 0.7)}
${pinhao(60, 236, 0.9, 30)}${pinhao(112, 244, 0.9, -40)}${pinhao(350, 240, 0.9, 60)}
`);

// ---------- Como a noite apareceu ----------
const NO = pasta("como-a-noite-apareceu");
const coco = (x, y, s = 1, aberto = false) => g(x, y, aberto
  ? `<path d="M-34 -18 Q-34 24 0 26 Q34 24 34 -18 Q0 -6 -34 -18 Z" ${B}/><path d="M-34 -18 Q0 -30 34 -18"/><path d="M-20 4 v8 M0 10 v8 M20 4 v8"/>`
  : `<path d="M-26 0 Q-26 -30 0 -32 Q26 -30 26 0 Q24 26 0 28 Q-24 26 -26 0 Z" ${B}/><path d="M-12 -30 Q0 -22 12 -30 L8 -38 H-8 Z" ${B}/><path d="M-14 2 v8 M0 8 v8 M14 2 v8 M-8 -10 v8 M8 -10 v8"/>`, `scale(${s})`);
const indio = (braco, extra = "") => pessoa({ cabelo: "curto", roupa: "bermuda", braco, extra: `<path d="M-13 -120 q13 -6 26 0"/><path d="M0 -124 q-5 -12 0 -20 q5 8 0 20 Z" ${B}/><path d="M-9 -92 q9 8 18 0"/>` + extra });
const grilo = (x, y, s = 1) => g(x, y, `<path d="M-16 0 L-8 -14 L-2 0 M2 0 l4 -6 M10 0 l2 -6"/><ellipse cx="0" cy="-8" rx="13" ry="5" ${B}/><circle cx="14" cy="-11" r="5" ${B}/><circle cx="15" cy="-12" r="1.2" ${C}/><path d="M17 -16 q8 -8 14 -4 M15 -16 q4 -10 12 -10"/>`, `scale(${s})`);
const sapo = (x, y, s = 1) => g(x, y, `<path d="M-22 0 Q-30 -16 -14 -20 M22 0 Q30 -16 14 -20" ${B}/><path d="M-18 0 Q-24 -28 0 -28 Q24 -28 18 0 Z" ${B}/><circle cx="-9" cy="-29" r="6" ${B}/><circle cx="9" cy="-29" r="6" ${B}/><circle cx="-9" cy="-29" r="2" ${C}/><circle cx="9" cy="-29" r="2" ${C}/><path d="M-11 -17 q11 8 22 0 M-28 1 h12 M16 1 h12"/>`, `scale(${s})`);
const coruja = (x, y, s = 1) => g(x, y, `<path d="M-18 0 Q-24 -40 -16 -52 L-8 -46 H8 L16 -52 Q24 -40 18 0 Q0 8 -18 0 Z" ${B}/><circle cx="-8" cy="-34" r="7" ${B}/><circle cx="8" cy="-34" r="7" ${B}/><circle cx="-8" cy="-34" r="2.4" ${C}/><circle cx="8" cy="-34" r="2.4" ${C}/><path d="M-3 -28 h6 l-3 6 Z" ${B}/><path d="M-8 -14 q4 5 8 0 q4 5 8 0 M-8 -5 q4 5 8 0 q4 5 8 0"/>`, `scale(${s})`);
svg(NO + "capa.svg", "O coquinho de tucumã aberto, de onde saem a Lua, as estrelas e a noite", `
<path d="M168 206 Q60 180 34 100 Q20 40 60 20 M232 206 Q340 180 366 100 Q380 40 340 20"/>
${lua(206, 84, 34)}${estrelas([[110, 60], [84, 110], [140, 120], [270, 50], [304, 106], [262, 130], [160, 40], [330, 60], [124, 160], [286, 160], [200, 150]])}
${coco(200, 238, 1.7, true)}
<path d="M0 284 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0 q20 -6 40 0 q20 6 40 0"/>
`, 300);
svg(NO + "1.svg", "Os três amigos na canoa, com o coquinho, curiosos com o barulho", `
${sol(200, 36, 16)}
${p.mata(34, 168, 0.95)}${p.mata(366, 168, 0.95)}${p.palmeira(94, 166, 0.85)}${p.palmeira(310, 166, 0.85)}
<path d="M0 168 H400"/>
${g(118, 234, indio("frente"), "scale(0.98)")}${g(200, 234, indio(`<path d="M-14 -90 Q-22 -70 -8 -60 M14 -90 Q22 -70 8 -60"/>`), "scale(0.98)")}${g(284, 234, indio("frenteEsq"), "scale(0.98)")}
${coco(200, 166, 0.62)}<path d="M180 148 q-6 -4 -6 -10 M220 148 q6 -4 6 -10 M176 158 h-9 M224 158 h9"/>
<path d="M40 204 Q60 244 110 244 H290 Q340 244 360 204 Q290 216 200 216 Q110 216 40 204 Z" ${B}/><path d="M78 226 H322"/>
<path d="M0 236 q12 -5 24 0 t24 0 M352 236 q12 -5 24 0 t24 0 M10 252 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"/>
`);
svg(NO + "2.svg", "A noite saindo do coquinho aberto, com estrelas, grilos, sapos e uma coruja", `
${lua(338, 48, 22)}${estrelas([[30, 34], [90, 60], [150, 26], [210, 60], [268, 30], [60, 110], [310, 110], [376, 120], [150, 96], [250, 100]])}
<path d="M176 176 Q120 160 110 110 Q104 70 130 70 M224 176 Q280 160 290 110 Q296 74 272 74 M190 170 Q170 130 190 100 M210 170 Q232 134 212 100"/>
${chao(226, 4)}
${coco(200, 200, 1.15, true)}
${sapo(90, 244, 1.2)}${sapo(310, 246, 0.95)}${grilo(150, 250, 1.1)}${g(258, 246, grilo(0, 0, 1.1), "scale(-1 1)")}
<path d="M0 150 H74 M20 150 q-10 -14 4 -20 M40 150 q8 -12 18 -8"/>${coruja(52, 148, 0.95)}
`);
