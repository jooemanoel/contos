// Gerador dos SVGs deste(s) conto(s). Uso: node desenhos/<arquivo>.js  (sobrescreve os SVGs; depois rode npm run folhas)
const { B, C, svg, g, sol, passaro, grama, nuvem, arvore } = require("./comum");
const D = require("node:path").join(__dirname, "../contos/os-tres-porquinhos") + "/";

// Porquinho em pé, de frente: cabeça redonda, focinho, orelhas, corpo de macacão. Pés em (0,0).
// acessorio: chapéu de palha, boné ou lenço, para distinguir os irmãos.
const porquinho = (acessorio = "", bracos = `<path d="M-14 -36 l-8 12 M14 -36 l8 12"/>`) =>
  `<path d="M-7 -12 v12 M7 -12 v12 M-11 1 h7 M4 1 h7"/>${bracos}<ellipse cx="0" cy="-28" rx="16" ry="18" ${B}/><path d="M-16 -32 h32"/><path d="M-12 -62 l-6 -12 l12 4 Z M12 -62 l6 -12 l-12 4 Z" ${B}/><circle cx="0" cy="-56" r="16" ${B}/><ellipse cx="0" cy="-51" rx="7" ry="5" ${B}/><circle cx="-2.5" cy="-51" r="1.2" ${C}/><circle cx="2.5" cy="-51" r="1.2" ${C}/><circle cx="-6" cy="-61" r="1.6" ${C}/><circle cx="6" cy="-61" r="1.6" ${C}/><path d="M16 -24 q8 -2 6 6 q-6 2 -2 6"/>${acessorio}`;
const chapeuPalha = `<path d="M-22 -68 Q0 -74 22 -68 Q0 -63 -22 -68 Z M-10 -69 Q0 -84 10 -69" ${B}/>`;
const bone = `<path d="M-14 -66 Q0 -80 14 -66 Z M10 -67 h14" ${B}/>`;
const capacete = `<path d="M-15 -66 Q0 -84 15 -66 Z" ${B}/><path d="M-17 -66 h34"/>`;

// Lobo de pé, de perfil virado para a esquerda. Pés em (0,0).
const lobo = (soprando = false) =>
  `<path d="M-8 -40 L-12 0 M10 -40 L12 0 M-20 1 h10 M6 1 h10"/><path d="M20 -50 q30 -10 34 -34 q-14 10 -30 18" ${B}/><path d="M-16 -94 L-20 -40 L22 -40 L16 -94 Z" ${B}/><path d="M-16 -86 Q-30 -76 -30 -64"/><path d="M8 -132 l4 -16 l8 14 M-6 -132 l-2 -16 l10 10" ${B}/><path d="M18 -120 Q16 -136 0 -134 Q-14 -132 -20 -122 L-44 -114 Q-48 -104 -40 -102 L-14 -100 Q8 -92 18 -104 Z" ${B}/><circle cx="-8" cy="-120" r="2" ${C}/><circle cx="-46" cy="-110" r="3" ${C}/>${soprando ? `<path d="M-58 -112 h-30 M-58 -102 l-26 8 M-58 -120 l-26 -8 M-96 -108 h-14 M-94 -96 l-12 4"/>` : `<path d="M-40 -104 l4 4 l4 -4"/>`}`;

const casaPalha = `<path d="M-40 0 V-50 H40 V0 Z" ${B}/><path d="M-52 -46 L0 -90 L52 -46 Z" ${B}/><path d="M-30 -56 l-6 8 M-14 -66 l-6 10 M2 -76 l-4 12 M16 -64 l4 10 M30 -56 l6 8 M-30 -40 v30 M-20 -40 v30 M20 -40 v30 M30 -40 v30"/><path d="M-10 0 v-28 h20 v28" ${B}/>`;
const casaGravetos = `<path d="M-40 0 V-50 H40 V0 Z" ${B}/><path d="M-46 -48 L0 -84 L46 -48 Z" ${B}/><path d="M-32 -48 V0 M-22 -48 V0 M22 -48 V0 M32 -48 V0 M-40 -24 H-12 M12 -24 H40 M-30 -60 L30 -60 M-18 -70 L18 -70"/><path d="M-10 0 v-30 h20 v30" ${B}/>`;
const casaTijolos = `<path d="M30 -70 v-26 h14 v30" ${B}/><path d="M-44 0 V-56 H44 V0 Z" ${B}/><path d="M-50 -54 L0 -92 L50 -54 Z" ${B}/><path d="M-44 -42 H44 M-44 -28 H-14 M14 -28 H44 M-44 -14 H-14 M14 -14 H44 M-30 -56 v14 M-10 -56 v14 M10 -56 v14 M30 -56 v14 M-28 -42 v14 M30 -42 v14 M-30 -28 v14 M28 -28 v14"/><path d="M-12 0 v-32 h24 v32" ${B}/><circle cx="7" cy="-15" r="1.5" ${C}/>`;

svg(D + "1.svg", "As três casas: uma de palha, uma de gravetos e uma de tijolos", `
${sol(360, 40)}${nuvem(60, 40)}
<path d="M0 220 Q200 212 400 220"/>
${g(70, 222, casaPalha)}
${g(200, 220, casaGravetos)}
${g(318, 222, casaTijolos)}
${g(112, 236, porquinho(chapeuPalha), "scale(0.8)")}
${g(244, 236, porquinho(bone), "scale(0.8)")}
${g(372, 238, porquinho(capacete, `<path d="M-14 -36 l-8 12 M14 -36 l10 -10"/>`), "scale(0.8)")}
${grama([[20, 250], [160, 252], [290, 250]])}
`);

svg(D + "2.svg", "O lobo soprando a casa de gravetos, que se desmancha, enquanto os porquinhos fogem", `
${nuvem(330, 40)}
<path d="M0 222 Q200 214 400 222"/>
${g(70, 220, `<path d="M-40 0 l6 -40 M-30 0 l14 -44 M30 0 l-8 -42 M38 0 l-2 -40 M-46 -48 L10 -76 M-20 -60 l50 10 M-10 -30 l30 -8"/>`)}
<path d="M100 120 l20 -10 M90 150 l26 -4 M140 80 l14 -16 M30 100 l-10 -16 M60 80 l-6 -16"/>
${g(250, 226, lobo(true))}
<path d="M140 104 h30 M136 116 l30 2"/>
${g(320, 230, porquinho(chapeuPalha, `<path d="M-14 -36 l-12 -10 M14 -36 l12 6"/>`), "scale(0.75)")}
${g(360, 232, porquinho(bone, `<path d="M-14 -36 l-12 -10 M14 -36 l12 6"/>`), "scale(0.75)")}
<path d="M300 210 h-12 M300 200 h-16 M342 212 h-12"/>
${grama([[20, 250], [180, 252], [300, 252]])}
`);

svg(D + "capa.svg", "Os três porquinhos na frente da casa de tijolos", `
${sol(60, 50)}${nuvem(300, 40)}
${g(210, 200, casaTijolos, "scale(1.3)")}
<path d="M0 270 Q200 262 400 270"/>
${g(120, 284, porquinho(chapeuPalha), "scale(1.1)")}
${g(210, 286, porquinho(capacete, `<path d="M-14 -36 l-10 -10 M14 -36 l10 -10"/>`), "scale(1.1)")}
${g(300, 284, porquinho(bone), "scale(1.1)")}
${grama([[30, 290], [370, 292]])}
`, 300);
