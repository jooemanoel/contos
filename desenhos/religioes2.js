// Gerador dos SVGs do segundo lote de religiões. Uso: node desenhos/religioes2.js
// Maomé, Abu Bakr e Guru Nanak não são desenhados (ver PADRAO.md, "Mitologia e religiões").
const p = require("./pecas");
const { B, C, svg, g, sol, nuvem, grama, passaro, arvore, pessoa, chao, estrelas, estrela, lua, flor, montanhas, vaca, pomba } = p;
const pasta = (id) => require("node:path").join(__dirname, "../contos", id) + "/";
const piso = (y = 240) => `<path d="M0 ${y} H400"/>`;
const maoEm = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" ${B}/>`;
const coluna = (x, y, alt) => `<path d="M${x - 11} ${y} V${y - alt} H${x + 11} V${y} Z M${x - 16} ${y - alt} h32 v-8 h-32 Z M${x - 16} ${y} h32 v-7 h-32 Z" ${B}/><path d="M${x - 4} ${y - 12} V${y - alt + 5} M${x + 4} ${y - 12} V${y - alt + 5}"/>`;
const raios = (x, y, r1, r2, n = 8, de = 0, ate = 360) => `<path d="${Array.from({ length: n }, (_, i) => { const a = ((de + ((ate - de) * i) / (ate - de === 360 ? n : n - 1)) * Math.PI) / 180; return `M${(x + r1 * Math.cos(a)).toFixed(1)} ${(y - r1 * Math.sin(a)).toFixed(1)} L${(x + r2 * Math.cos(a)).toFixed(1)} ${(y - r2 * Math.sin(a)).toFixed(1)}`; }).join(" ")}"/>`;
const chama = (x, y, s = 1) => g(x, y, `<path d="M0 0 Q-8 -8 0 -22 Q8 -8 0 0 Z" ${B}/><path d="M0 -3 v-6"/>`, `scale(${s})`);
// Pessoa sentada no chão, de pernas cruzadas. Base em (0,0).
const sentado = ({ cabelo = "curto", extra = "", bracos = `<path d="M-13 -70 Q-34 -44 -26 -22 M13 -70 Q34 -44 26 -22"/>`, barba = false } = {}) => {
  const atras = cabelo === "veu" ? p.cabeloDe("veu", 14, -92) : "";
  return `<path d="M-44 0 Q-66 -14 -34 -22 H34 Q66 -14 44 0 Z" ${B}/><path d="M-20 -10 q20 -11 40 0"/><path d="M-13 -77 L-24 -20 Q0 -12 24 -20 L13 -77 Z" ${B}/>${bracos}${atras}<circle cx="0" cy="-92" r="14" ${B}/>${cabelo === "veu" ? "" : p.cabeloDe(cabelo, 14, -92)}<circle cx="-5.4" cy="-92" r="1.6" ${C}/><circle cx="5.4" cy="-92" r="1.6" ${C}/>${barba ? `<path d="M-13 -90 Q-13 -72 0 -66 Q13 -72 13 -90 Q6 -84 0 -85 Q-6 -84 -13 -90 Z" ${B}/>` : `<path d="M-4 -86 q4 4 8 0"/>`}${extra}`;
};

// ---------- O azeite que durou oito dias ----------
const AZ = pasta("o-azeite-que-durou-oito-dias");
const hanuquia = (x, y, s = 1, acesas = 8) => {
  const xs = [-72, -54, -36, -18, 18, 36, 54, 72];
  const bracos = [18, 36, 54, 72].map((r) => `M${-r} -60 Q${-r} ${-60 + r * 0.72} 0 ${-60 + r * 0.72} Q${r} ${-60 + r * 0.72} ${r} -60`).join(" ");
  const vela = (a, topo, acesa) => `<path d="M${a - 6} ${topo} h12 v5 h-12 Z" ${B}/><path d="M${a - 3} ${topo} v-22 h6 v22 Z" ${B}/>${acesa ? chama(a, topo - 23, 0.75) : ""}`;
  return g(x, y, `<path d="${bracos}" stroke-width="4"/><path d="M0 -72 V-8" stroke-width="4"/><path d="M-26 0 Q-22 -10 0 -12 Q22 -10 26 0 Z" ${B}/>${xs.map((a, i) => vela(a, -62, 7 - i < acesas)).join("")}${vela(0, -76, true)}`, `scale(${s})`);
};
svg(AZ + "capa.svg", "A hanuquiá na janela, com as nove velas acesas", `
<path d="M50 20 H350 V250 H50 Z" ${B}/><path d="M62 32 H338 V250 M62 32 V250"/>${lua(98, 70, 15)}${estrelas([[140, 56], [306, 62], [270, 46], [86, 120], [318, 112]])}
<path d="M62 32 Q100 60 80 110 M338 32 Q300 60 320 110"/>
<path d="M30 250 H370 V266 H30 Z" ${B}/>
${hanuquia(200, 250, 1.6)}
${g(64, 290, `<path d="M-10 -16 H10 V-2 L0 8 L-10 -2 Z M-2 -16 v-8 h4 v8" ${B}/>`)}${g(332, 290, `<ellipse cx="0" cy="-2" rx="20" ry="8" ${B}/><ellipse cx="-4" cy="-8" rx="12" ry="5" ${B}/>`)}<path d="M0 298 H400"/>
`, 300);
const macabeu = (o = {}) => pessoa({ cabelo: "cacheado", barba: true, roupa: "tunica", ...o });
const menora = (x, y, s = 1) => g(x, y, `<path d="M0 -70 V0 M-12 -70 Q-12 -56 0 -56 Q12 -56 12 -70 M-26 -70 Q-26 -42 0 -42 Q26 -42 26 -70 M-40 -70 Q-40 -28 0 -28 Q40 -28 40 -70" stroke-width="4"/><path d="M-20 0 L0 -12 L20 0 Z" ${B}/>${[-40, -26, -12, 0, 12, 26, 40].map((a) => `<path d="M${a - 5} -76 h10 l-2 7 h-6 Z" ${B}/>`).join("")}`, `scale(${s})`);
svg(AZ + "1.svg", "Os macabeus no Templo, em volta de um menino que mostra o potinho de azeite", `
${coluna(24, 238, 190)}${coluna(376, 238, 190)}<path d="M0 40 H400 M60 240 l10 -20 l16 8 l-4 12 M330 240 l6 -14 l16 4 l2 10"/>${piso()}
${menora(200, 112, 0.95)}<path d="M150 112 H250 V124 H150 Z M160 124 V150 M240 124 V150" ${B}/>
${g(92, 244, macabeu({ braco: "frente" }), "scale(1.2)")}${g(308, 244, macabeu({ braco: "frenteEsq", cabelo: "turbante" }), "scale(1.2)")}
${g(200, 246, pessoa({ crianca: true, cabelo: "cacheado", roupa: "tunica", braco: `<path d="M-10 -60 Q-26 -54 -10 -46 M10 -60 Q26 -54 10 -46"/>` }), "scale(1.2)")}
${g(200, 194, `<path d="M-9 0 Q-14 -10 -5 -16 V-22 H5 V-16 Q14 -10 9 0 Z M-7 -22 h14 v-4 h-14 Z" ${B}/>`)}${raios(200, 180, 22, 29, 7, 200, 340)}${raios(200, 182, 20, 27, 2, 0, 180)}
`);
svg(AZ + "2.svg", "Davi, a mãe e a avó Ester na janela, com as velas acesas", `
<path d="M110 14 H300 V150 H110 Z" ${B}/><path d="M120 24 H290 V150 M120 24 V150"/>${estrelas([[140, 44], [270, 40], [180, 34], [230, 48]])}
<path d="M92 150 H318 V162 H92 Z" ${B}/>${hanuquia(205, 150, 1.02, 3)}${piso(246)}
${g(62, 250, pessoa({ cabelo: "coque", oculos: true, roupa: "vestido", braco: "baixo" }), "scale(1.2)")}
${g(346, 250, pessoa({ cabelo: "comprido", roupa: "vestido", braco: "frenteEsq" }), "scale(1.25)")}
${g(262, 250, pessoa({ crianca: true, cabelo: "cacheado", roupa: "calca", braco: "frenteEsq", extra: `<path d="M-10 -88 Q0 -96 10 -88 Z" ${B}/>` }), "scale(1.12)")}
`);

// ---------- A teia na porta da caverna ----------
const TE = pasta("a-teia-na-porta-da-caverna");
const teia = (x, y, rx, ry, n = 12, voltas = 5) => {
  const pt = (a, k) => [x + rx * k * Math.cos(a), y + ry * k * Math.sin(a)];
  const angs = Array.from({ length: n }, (_, i) => (i * 2 * Math.PI) / n);
  const f = (v) => v.map((z) => z.toFixed(1)).join(" ");
  const aneis = Array.from({ length: voltas }, (_, v) => {
    const k = (v + 1) / (voltas + 0.4);
    return `M${f(pt(0, k))}` + angs.map((a, i) => ` Q${f(pt(a + Math.PI / n, k * 0.86))} ${f(pt(angs[(i + 1) % n], k))}`).join("");
  }).join(" ");
  return `<path d="${angs.map((a) => `M${x} ${y} L${f(pt(a, 1))}`).join(" ")} ${aneis}" stroke-width="1.5"/>`;
};
const aranha = (x, y, s = 1) => g(x, y, `<path d="M-6 -4 Q-20 -18 -24 -4 M-7 0 Q-22 -6 -26 8 M-7 4 Q-20 6 -22 18 M-5 8 Q-14 14 -12 24 M6 -4 Q20 -18 24 -4 M7 0 Q22 -6 26 8 M7 4 Q20 6 22 18 M5 8 Q14 14 12 24"/><circle cx="0" cy="6" r="11" ${B}/><circle cx="0" cy="-8" r="7.5" ${B}/><circle cx="-2.8" cy="-9" r="1.4" ${C}/><circle cx="2.8" cy="-9" r="1.4" ${C}/><path d="M-2.5 -5 q2.5 2 5 0"/>`, `scale(${s})`);
const pombaNinho = (x, y, s = 1) => g(x, y, `<path d="M-20 -10 L-42 -14 L-38 -4 L-18 -2 Z" ${B}/><path d="M-24 -8 Q-16 -26 4 -24 Q8 -42 20 -42 Q32 -40 30 -28 Q28 -8 10 2 Q-14 8 -24 -8 Z" ${B}/><path d="M29 -34 l9 3 l-9 4 Z" ${B}/><circle cx="23" cy="-34" r="1.7" ${C}/><path d="M-18 -8 Q-2 -22 12 -10 Q-2 2 -18 -8 Z"/>`, `scale(${s})`);
const ninho = (x, y, s = 1) => g(x, y, `<path d="M-40 -8 Q-34 14 0 14 Q34 14 40 -8 Q0 4 -40 -8 Z" ${B}/><path d="M-36 -2 l16 8 M-26 -6 l20 12 M-8 -3 l18 12 M10 -4 l14 10 M36 -2 l-18 10 M24 -6 l-18 14 M6 -3 l-20 12 M-44 -12 l10 6 M44 -12 l-10 6"/>`, `scale(${s})`);
const rochas = `<path d="M0 260 V120 Q20 60 80 50 Q120 10 200 14 Q290 6 330 52 Q384 66 400 124 V260"/><path d="M30 130 l18 -14 l14 10 M340 100 l16 12 l14 -6 M60 80 l20 -4 M300 44 l16 10 M24 190 l20 -6 M360 180 l20 8"/>`;
svg(TE + "capa.svg", "A montanha ao amanhecer, com a caverna fechada pela teia e as duas pombas", `
${sol(58, 58, 17)}${estrelas([[340, 30], [372, 70], [300, 50]])}
<path d="M0 282 L70 180 L120 214 L206 60 L300 190 L340 160 L400 250"/><path d="M184 98 l14 10 l10 -10 l18 14 M60 194 l10 6 M318 178 l14 4"/>
<path d="M134 282 V222 Q140 136 206 132 Q272 136 278 222 V282 Z" ${B}/>${teia(206, 210, 68, 74, 12, 5)}<path d="M134 282 V222 Q140 136 206 132 Q272 136 278 222 V282"/>${aranha(206, 206, 0.9)}
<path d="M0 282 Q200 274 400 282"/>${ninho(330, 276, 0.9)}${pombaNinho(318, 264, 0.85)}${g(346, 264, pombaNinho(0, 0, 0.85), "scale(-1 1)")}${ninho(332, 276, 0.9)}
${g(64, 290, `<path d="M-8 0 V-44 Q-8 -52 0 -52 Q8 -52 8 -44 V0 M-8 -18 H-20 V-34 M8 -24 H20 V-38" />`)}
`, 300);
svg(TE + "1.svg", "A entrada da caverna coberta pela teia da aranha, com as duas pombas no ninho", `
${rochas}
<path d="M86 260 V150 Q94 46 200 42 Q306 46 314 150 V260 Z" ${B}/>${teia(200, 136, 112, 92, 14, 6)}
<path d="M86 260 V150 Q94 46 200 42 Q306 46 314 150 V260"/>${aranha(200, 130, 1.35)}
<path d="M0 246 Q200 236 400 246 V260 H0 Z" ${B} stroke="none"/><path d="M0 246 Q200 236 400 246"/>
${pombaNinho(150, 226, 1.05)}${g(206, 226, pombaNinho(0, 0, 1.05), "scale(-1 1)")}${ninho(178, 236, 1.5)}
`);
const camelo = (x, y, s = 1) => g(x, y, `<path d="M-26 -34 V0 M-16 -32 V0 M14 -32 V0 M24 -34 V0 M-31 1 h9 M-21 1 h9 M9 1 h9 M19 1 h9"/><path d="M-36 -46 q-8 8 -4 20"/><path d="M-36 -40 Q-36 -56 -22 -56 Q-14 -82 2 -78 Q14 -76 18 -56 Q34 -54 34 -40 Q24 -28 0 -30 Q-26 -28 -36 -40 Z" ${B}/><path d="M22 -38 Q46 -40 44 -80 L56 -78 Q60 -32 28 -30 Z" ${B}/><path d="M42 -82 Q44 -96 58 -92 L74 -84 Q74 -74 60 -74 Q44 -74 42 -82 Z" ${B}/><circle cx="56" cy="-86" r="1.7" ${C}/><path d="M46 -92 l-3 -7 l7 4 M66 -79 h7"/>`, `scale(${s})`);
const buscador = (o = {}) => pessoa({ cabelo: "turbante", barba: true, roupa: "manto", ...o });
svg(TE + "2.svg", "Os homens de turbante parados diante da teia, coçando a cabeça, com os camelos esperando", `
<path d="M206 240 V96 Q226 30 300 26 Q370 24 400 60 V240" ${B}/><path d="M222 110 l12 -10 M380 80 l12 8 M230 70 l12 -4"/>
<path d="M248 240 V158 Q252 84 316 80 Q380 84 384 158 V240 Z" ${B}/>${teia(316, 148, 67, 66, 12, 5)}<path d="M248 240 V158 Q252 84 316 80 Q380 84 384 158 V240"/>${aranha(316, 144, 0.85)}
${piso()}${sol(40, 36, 13)}
${camelo(52, 238, 0.95)}
${pombaNinho(304, 226, 0.75)}${g(340, 226, pombaNinho(0, 0, 0.75), "scale(-1 1)")}${ninho(322, 232, 0.95)}
${g(142, 246, buscador({ braco: `<path d="M-14 -90 Q-24 -70 -20 -52 M14 -90 Q36 -96 18 -118"/>${maoEm(17, -119)}` }), "scale(1.15)")}
${g(206, 246, buscador({ braco: "frente" }), "scale(1.05)")}
`);

// ---------- O dia em que o Sol se escondeu ----------
const SO = pasta("o-dia-em-que-o-sol-se-escondeu");
const quimono = `<path d="M-12 -96 L2 -70 L-2 -46 M12 -96 L-2 -70"/><path d="M-21 -62 H21 L23 -46 H-23 Z" ${B}/>`;
const mangas = `<path d="M-13 -92 L-44 -74 L-38 -46 L-16 -62 Z M13 -92 L44 -74 L38 -46 L16 -62 Z" ${B}/>${maoEm(-44, -62)}${maoEm(44, -62)}`;
const amaterasu = (braco = mangas) => pessoa({ cabelo: "comprido", roupa: "manto", braco, extra: quimono + `<path d="M-12 -122 L-12 -132 L-6 -127 L0 -138 L6 -127 L12 -132 L12 -122 Z" ${B}/><circle cx="0" cy="-129" r="2"/>` });
svg(SO + "capa.svg", "Amaterasu, a deusa do Sol, brilhando acima das montanhas e dos campos de arroz", `
${raios(200, 130, 100, 124, 24)}<circle cx="200" cy="130" r="92"/>
<path d="M0 250 L90 160 L126 196 M274 196 L316 158 L400 244"/><path d="M74 176 l8 8 l8 -8 l10 10 M302 172 l8 8 l8 -8 l10 8"/>
${g(200, 272, amaterasu(), "scale(1.55)")}
<path d="M0 262 Q200 236 400 262 V300 H0 Z" ${B}/><path d="M0 280 Q200 258 400 280 M60 258 L40 300 M130 250 L120 300 M200 248 V300 M270 250 L280 300 M340 258 L360 300"/>${grama([[80, 276], [160, 270], [234, 270], [310, 278], [20, 290], [374, 292], [150, 294], [242, 294]])}
`, 300);
const uzume = pessoa({ cabelo: "coque", roupa: "manto", braco: `<path d="M-13 -92 Q-30 -104 -44 -126 L-26 -128 L-10 -96 M13 -92 Q34 -90 48 -66 L34 -56 L14 -82" ${B}/>${maoEm(-36, -130)}${maoEm(43, -58)}`, extra: quimono + [[-16, -122, -50], [-8, -128, -20], [0, -130, 0], [8, -128, 20], [16, -122, 50]].map(([x, y, r]) => g(x, y, `<path d="M0 2 Q-6 -6 0 -16 Q6 -6 0 2 Z M0 2 v-12" ${B}/>`, `rotate(${r})`)).join("") });
const kami = (x, y, s, cabelo, extra = {}) => g(x, y, pessoa({ cabelo, roupa: "manto", braco: "cintura", ...extra, extra: `<path d="M-12 -96 L2 -74 M12 -96 L-2 -74"/><path d="M-6 -107 q6 9 12 0 Z" ${B}/>` }), `scale(${s})`);
svg(SO + "1.svg", "Uzume dançando em cima da tina, com folhas na cabeça, e os kamis rindo em volta", `
${estrelas([[30, 30], [110, 50], [290, 34], [370, 56]])}${piso()}
${kami(40, 244, 1, "turbante", { barba: false })}${kami(96, 248, 1.1, "coque")}${kami(306, 248, 1.1, "comprido")}${kami(362, 244, 1, "careca")}
<path d="M156 240 L148 192 H252 L244 240 Z" ${B}/><path d="M150 204 H250 M154 228 H246 M172 192 L176 240 M200 192 V240 M228 192 L224 240"/><ellipse cx="200" cy="192" rx="52" ry="8" ${B}/>
${g(200, 192, uzume, "rotate(-5) scale(1.1)")}
<path d="M136 186 l-10 -6 M134 200 h-11 M264 186 l10 -6 M266 200 h11 M136 110 q-8 -12 2 -22 M266 100 q8 -12 -2 -22"/>
`);
svg(SO + "2.svg", "Amaterasu saindo da caverna, vendo o próprio rosto brilhante no espelho", `
<path d="M0 240 V60 Q40 14 110 24 Q176 30 188 90 V240" ${B}/><path d="M18 90 l16 -10 M30 150 l14 4 M16 200 l18 -4 M60 44 l18 -4"/>
<path d="M60 240 V130 Q70 76 116 76 Q162 78 166 130 V240 Z" ${B}/>
${raios(116, 118, 34, 54, 15)}
${g(116, 244, amaterasu(`<path d="M-13 -92 L-34 -66 L-24 -46 L-14 -62 Z M13 -92 L44 -82 L42 -60 L16 -66 Z" ${B}/>${maoEm(45, -72)}`), "scale(1.15)")}
<path d="M44 240 Q18 236 22 190 Q26 140 62 146 Q80 152 76 196 Q76 236 60 240 Z" ${B}/><path d="M38 176 l10 -8 M44 210 l12 4"/>
${piso()}
<path d="M318 240 Q326 190 314 130 M334 240 Q338 190 328 130 M318 170 Q290 160 268 110 M326 140 Q340 110 370 96"/>
<path d="M300 92 Q272 96 274 70 Q276 44 306 48 Q316 20 344 30 Q376 28 374 60 Q396 76 378 98 Q356 116 334 104 Q312 112 300 92 Z" ${B}/>
<path d="M268 108 V126 M360 104 V124 M344 106 V132"/><path d="M356 124 l4 12 l4 -12 Z M340 132 l4 12 l4 -12 Z" ${B}/>
<circle cx="268" cy="154" r="28" ${B}/><circle cx="268" cy="154" r="22"/><circle cx="262" cy="152" r="1.7" ${C}/><circle cx="275" cy="152" r="1.7" ${C}/><path d="M262 161 q6 6 13 0 M254 148 Q256 136 268 136 Q280 136 282 148"/>${raios(268, 154, 33, 41, 12)}
${flor(228, 244, 0.9)}${flor(376, 244)}
`);

// ---------- O melhor negócio do mundo ----------
const NE = pasta("o-melhor-negocio-do-mundo");
const panela = (x, y, s = 1) => g(x, y, `<path d="M-30 8 q-4 -10 4 -16 M0 10 q-5 -12 2 -18 M28 8 q4 -10 -4 -16 M-38 12 L38 4 M-38 4 L38 12"/><path d="M-46 -50 Q-50 -6 -24 -4 H24 Q50 -6 46 -50 Z" ${B}/><ellipse cx="0" cy="-50" rx="48" ry="9" ${B}/><path d="M-48 -38 q-12 2 -10 14 M48 -38 q12 2 10 14"/><path d="M-18 -66 q-8 -9 0 -18 q8 -9 0 -18 M4 -68 q-8 -9 0 -18 q8 -9 0 -18 M26 -66 q-8 -9 0 -18 q8 -9 0 -18"/>`, `scale(${s})`);
const saquinho = (x, y, s = 1) => g(x, y, `<path d="M-10 -44 Q-40 -20 -34 -4 Q-28 6 0 6 Q28 6 34 -4 Q40 -20 10 -44 Z" ${B}/><path d="M-10 -44 L-18 -58 Q-8 -52 0 -60 Q8 -52 18 -58 L10 -44 Z" ${B}/><path d="M-12 -44 H12 M10 -44 q12 2 14 12 M8 -44 q4 8 0 14"/>`, `scale(${s})`);
const moeda = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" ${B}/><circle cx="${x}" cy="${y}" r="${r * 0.6}"/>`;
const pao = (x, y, s = 1) => g(x, y, `<ellipse cx="0" cy="0" rx="20" ry="6" ${B}/><ellipse cx="0" cy="-5" rx="20" ry="6" ${B}/><ellipse cx="0" cy="-10" rx="20" ry="6" ${B}/><path d="M-8 -11 h3 M4 -9 h3 M-1 -13 h2"/>`, `scale(${s})`);
const cidade = (x, y, s = 1) => g(x, y, `<path d="M-70 0 V-34 H-30 V0 M30 0 V-38 H72 V0" ${B}/><path d="M-32 0 V-46 H32 V0 Z" ${B}/><path d="M-22 -46 Q-28 -76 0 -86 Q28 -76 22 -46 Z" ${B}/><path d="M0 -86 v-12 M-10 0 V-20 Q0 -34 10 -20 V0 M-58 -20 h10 v10 h-10 Z M44 -24 h12 v12 h-12 Z"/><path d="M-84 0 V-64 H-74 V0 M74 0 V-64 H84 V0 M-86 -64 Q-79 -80 -72 -64 Z M72 -64 Q79 -80 86 -64 Z" ${B}/>`, `scale(${s})`);
svg(NE + "capa.svg", "Uma panela grande soltando vapor, com pães ao lado e o saquinho de moedas vazio", `
${sol(338, 52, 17)}${arvore(56, 250, 1.5)}${chao(266, 6)}
${panela(206, 262, 1.75)}
${pao(332, 276, 1.15)}${g(84, 280, `<path d="M-30 -10 Q-28 8 0 8 Q28 8 30 -10 Z" ${B}/><ellipse cx="0" cy="-10" rx="30" ry="6" ${B}/><circle cx="-8" cy="-11" r="1.5" ${C}/><circle cx="4" cy="-9" r="1.5" ${C}/><circle cx="12" cy="-12" r="1.5" ${C}/>`)}
`, 300);
svg(NE + "1.svg", "O saquinho de pano com as vinte moedas de prata, na beira da estrada que leva à cidade", `
${sol(54, 44, 16)}${passaro(130, 50)}${passaro(160, 66)}
${cidade(290, 126, 0.95)}<path d="M0 126 H400"/>
<path d="M284 126 Q250 160 180 180 Q110 206 100 260 M298 126 Q290 170 250 200 Q220 226 230 260"/>${arvore(40, 150, 0.9)}${arvore(372, 170, 1)}
${saquinho(316, 234, 1.25)}
${[[254, 240], [270, 246], [262, 230], [366, 240], [380, 246], [374, 230], [282, 250], [352, 250]].map(([x, y]) => moeda(x, y)).join("")}${grama([[30, 220], [60, 244], [346, 200]])}
`);
svg(NE + "2.svg", "Pessoas diferentes sentadas no chão, lado a lado, comendo juntas em volta da panela", `
${arvore(38, 130, 1.1)}${arvore(366, 130, 1.1)}<path d="M0 132 H400"/>
${panela(200, 132, 0.95)}
${[[48, { cabelo: "coque", barba: true }], [124, { cabelo: "veu" }], [200, { cabelo: "turbante", barba: true }], [276, { cabelo: "trancas" }], [352, { cabelo: "curto", extra: `<path d="M-18 -100 H18 M-12 -100 Q0 -118 12 -100 Z" ${B}/>` }]].map(([x, o]) => g(x, 232, sentado({ ...o, bracos: `<path d="M-13 -70 Q-30 -50 -10 -38 M13 -70 Q30 -50 10 -38"/><path d="M-12 -40 Q-10 -30 0 -30 Q10 -30 12 -40 Z" ${B}/>` }), "scale(0.82)")).join("")}
<path d="M4 236 H396 V246 H4 Z" ${B}/>${[48, 124, 200, 276, 352].map((x) => pao(x, 240, 0.8)).join("")}
`);

// ---------- São Francisco e o lobo ----------
const FR = pasta("sao-francisco-e-o-lobo");
const francisco = (o = {}) => pessoa({ cabelo: "careca", barba: true, roupa: "manto", braco: "frente", ...o, extra: `<path d="M-14 -114 q3 -8 7 -4 q4 -5 7 -1 q4 -4 7 1 q4 -3 7 4"/><path d="M-17 -94 Q0 -80 17 -94 M-12 -44 q2 22 -2 34 M-12 -44 q6 14 6 26 M-14 -22 h3 M-14 -16 h3"/>` + (o.extra ?? "") });
// Lobo sentado (virado para a esquerda), base em (0,0).
const loboSentado = (x, y, s = 1, pata = false) => g(x, y, `<path d="M34 -4 Q66 -2 62 -34 Q50 -22 34 -22 Z" ${B}/><path d="M-12 0 Q-18 -30 -14 -60 H14 Q40 -40 40 0 Z" ${B}/><path d="M12 0 Q8 -24 28 -26"/>${pata ? `<path d="M-12 -44 Q-30 -46 -42 -54 L-46 -46 Q-32 -32 -14 -30 Z" ${B}/>` : `<path d="M-12 0 V-30"/>`}<path d="M-4 0 V-28 M-18 1 h14"/><path d="M-12 -86 L-10 -112 L2 -96 L14 -112 L20 -84 Q24 -60 4 -56 Q-8 -56 -16 -62 L-36 -66 Q-40 -74 -32 -78 Z" ${B}/><circle cx="-35" cy="-72" r="3" ${C}/><circle cx="-8" cy="-82" r="2" ${C}/><path d="M-30 -66 Q-18 -62 -12 -68"/>`, `scale(${s})`);
svg(FR + "capa.svg", "São Francisco segurando a pata do lobo, com passarinhos em volta", `
${sol(344, 50, 17)}${passaro(90, 60)}${passaro(120, 78)}${passaro(250, 54)}
${montanhas(190)}${chao(280, 6)}
${g(120, 288, francisco({ braco: `<path d="M-14 -90 Q-30 -70 -22 -50 M14 -90 Q32 -78 44 -64"/>${maoEm(46, -62)}` }), "scale(1.6)")}
${loboSentado(268, 284, 1.65, true)}
${g(64, 284, p.passaroPousado, "scale(1.2)")}${flor(370, 288, 1.1)}${flor(26, 290)}
`, 300);
const muroCidade = (x0, y, alt) => `<path d="M${x0} ${y} V${y - alt} ${Array.from({ length: 8 }, (_, i) => `h12 v-10 h12 v10`).join(" ")}"/><path d="M${x0 + 20} ${y - alt + 24} h24 M${x0 + 70} ${y - alt + 30} h24 M${x0 + 10} ${y - alt + 52} h20"/>`;
svg(FR + "1.svg", "Francisco com a mão erguida, e o lobo enorme parando diante dele", `
${sol(200, 36, 14)}
<path d="M0 200 V120 h12 v-10 h12 v10 h12 v-10 h12 v10 h12 v-10 h12 v10 h12 V200"/><path d="M30 200 V158 Q44 140 58 158 V200 M8 140 h12 M66 138 h12 M8 170 h12"/>${[[16, 108], [40, 108], [66, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y - 6}" r="6" ${B}/><circle cx="${x - 2}" cy="${y - 7}" r="0.9" ${C}/><circle cx="${x + 2}" cy="${y - 7}" r="0.9" ${C}/>`).join("")}
<path d="M0 200 Q200 190 400 200"/>${p.pinheiro(372, 198, 1)}${p.pinheiro(330, 196, 0.8)}
${g(140, 250, francisco({ braco: `<path d="M-14 -90 Q-30 -70 -22 -50 M14 -90 Q32 -92 36 -112"/>${maoEm(36, -115)}` }), "scale(1.3)")}
${g(296, 246, p.lobo, "scale(-1.75 1.75)")}<path d="M366 236 q10 -2 14 -10 M362 250 h18 M214 242 l-8 4 M210 250 h-10"/>
`);
svg(FR + "2.svg", "O lobo na praça da cidade, comendo o pão que a menina lhe deu, com Francisco ao lado", `
<path d="M0 210 V90 L40 60 L80 90 V210 M80 210 V50 H130 V210 M80 50 L105 22 L130 50 M280 210 V70 L320 40 L360 70 V210 M360 210 V100 H400"/><path d="M16 110 h18 v24 h-18 Z M48 110 h18 v24 h-18 Z M96 70 Q105 60 114 70 V92 H96 Z M296 90 h18 v24 h-18 Z M328 90 h18 v24 h-18 Z M30 210 V170 Q40 156 52 170 V210 M308 210 V160 Q320 146 334 160 V210"/><path d="M0 210 H400"/>
${g(96, 248, francisco({ braco: "baixo" }), "scale(1.2)")}
${loboSentado(226, 246, 1.15)}<path d="M152 246 q2 -14 18 -14 q14 0 14 14 Z" ${B}/><path d="M160 238 l4 6 M169 236 l4 6"/>
${g(318, 248, pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco: "frenteEsq" }), "scale(1.15)")}${g(366, 248, pessoa({ cabelo: "curto", roupa: "tunica", barba: true, braco: "frenteEsq" }), "scale(1.1)")}
`);

// ---------- Os seis amigos e o elefante ----------
const EL = pasta("os-seis-amigos-e-o-elefante");
// Elefante grande, virado para a direita, pés em (0,0); ~250 de largura e ~150 de altura.
const elefante = (traco = "") => `<g ${traco}><path d="M-94 -96 q-18 20 -12 50 M-106 -46 l-6 12 M-106 -46 l5 12"/><path d="M-46 -54 V0 H-20 V-46 M14 -46 V0 H40 V-54" ${B}/><path d="M-74 -60 V0 H-46 V-50 M42 -50 V0 H70 V-60" ${B}/><path d="M-96 -84 Q-94 -136 -10 -136 Q74 -138 78 -86 Q76 -42 -8 -42 Q-92 -42 -96 -84 Z" ${B}/><path d="M112 -128 Q146 -112 140 -56 Q136 -24 156 -26 L156 -12 Q116 -8 120 -54 Q122 -80 104 -88" ${B}/><circle cx="90" cy="-112" r="35" ${B}/><path d="M112 -90 Q124 -70 144 -74 Q130 -60 108 -72 Z" ${B}/><path d="M82 -140 Q46 -150 44 -112 Q44 -78 68 -76 Q88 -84 86 -112 Z" ${B}/><path d="M76 -128 Q56 -130 56 -110 Q56 -92 68 -88"/><circle cx="104" cy="-118" r="2.8" ${C}/><path d="M98 -127 q6 -4 11 0 M108 -94 q-4 6 -12 5"/><path d="M-70 -3 h4 M-60 -3 h4 M46 -3 h4 M56 -3 h4"/></g>`;
const amigos = [
  { cabelo: "curto", roupa: "tunica" },
  { cabelo: "trancas", roupa: "vestido" },
  { cabelo: "turbante", barba: true, roupa: "tunica" },
  { cabelo: "coque", roupa: "vestido" },
  { cabelo: "cacheado", roupa: "calca" },
  { cabelo: "careca", barba: true, roupa: "tunica" },
];
const amigo = (i, x, y, s, braco, o = {}) => g(x, y, pessoa({ ...amigos[i], braco, ...o }), `scale(${s})`);
svg(EL + "capa.svg", "Um elefante grande e sorridente, com os seis amigos em volta", `
${sol(46, 44, 15)}${nuvem(300, 50, 1.2)}${chao(204, 4)}
${g(182, 208, elefante(), "scale(1.15)")}
${[0, 1, 2, 3, 4, 5].map((i) => amigo(i, 40 + i * 64, 294, 0.58, i % 2 ? "acenando" : "cima")).join("")}
`, 300);
svg(EL + "1.svg", "Os amigos no escuro, cada um tocando numa parte do elefante", `
<path d="M4 252 V50 L200 6 L396 50 V252 M4 50 H396"/><path d="${Array.from({ length: 24 }, (_, i) => `M${14 + i * 16} 56 l-6 14`).join(" ")}" stroke-width="1.6"/><path d="${Array.from({ length: 24 }, (_, i) => `M${14 + i * 16} 76 l-5 11`).join(" ")}" stroke-width="1.2"/>
${piso(252)}
${g(194, 246, elefante('stroke-dasharray="5 7"'), "scale(1.06)")}
${amigo(5, 38, 252, 0.78, "frente", { sorriso: false })}${amigo(0, 146, 254, 0.74, "cima")}${amigo(3, 222, 254, 0.72, "frente")}${amigo(4, 276, 254, 0.8, "cima")}${amigo(1, 322, 254, 0.72, "cima", { sorriso: false })}${amigo(2, 378, 252, 0.78, "frenteEsq", { sorriso: false })}
<path d="M30 148 q0 -7 7 -7 q7 1 6 7 q-1 5 -6 6 v4 M36 162 v1 M374 146 q0 -7 7 -7 q7 1 6 7 q-1 5 -6 6 v4 M380 160 v1"/>
`);
svg(EL + "2.svg", "A mestra levantando a lamparina, e os amigos vendo o elefante inteiro", `
<path d="M4 252 V50 L200 6 L396 50 V252"/>${piso(252)}
<path d="M104 182 H396"/>${g(244, 186, elefante(), "scale(0.92)")}
${raios(101, 78, 22, 40, 12)}
${g(62, 252, pessoa({ cabelo: "coque", roupa: "manto", oculos: false, braco: `<path d="M-14 -90 Q-28 -70 -20 -52 M14 -90 Q34 -94 32 -118"/>${maoEm(32, -121)}`, extra: `<path d="M-14 -94 L18 -50 M-7 -119 q2 -2 4 0 M3 -119 q2 -2 4 0"/>` }), "scale(1.15)")}
<path d="M99 108 V96 M90 94 H112 L108 84 H94 Z" ${B}/>${chama(101, 84, 0.95)}
${[0, 1, 3, 4, 2, 5].map((i, k) => amigo(i, 132 + k * 48, 254, 0.48, k % 2 ? "acenando" : "cima")).join("")}
`);

// ---------- Krishna e a montanha ----------
const KR = pasta("krishna-e-a-montanha");
const penaPavao = `<path d="M6 -90 Q2 -112 14 -122 Q24 -110 10 -90 Z" ${B}/><circle cx="13" cy="-110" r="4"/><circle cx="13" cy="-110" r="1.6" ${C}/>`;
const krishna = (braco, extra = "") => pessoa({ crianca: true, cabelo: "cacheado", roupa: "tunica", braco, extra: penaPavao + `<path d="M-13 -84 Q0 -91 13 -84"/><path d="M-9 -66 Q0 -46 9 -66"/><circle cx="0" cy="-56" r="2.4" ${B}/>` + extra });
const flautando = `<path d="M-10 -60 Q-24 -58 -14 -70 M10 -60 Q28 -58 22 -70"/>`;
const flauta = `<path d="M-18 -74 L34 -68 L33 -63 L-18 -69 Z" ${B}/>${maoEm(-12, -70)}${maoEm(21, -66)}<circle cx="4" cy="-69" r="0.8" ${C}/><circle cx="11" cy="-68" r="0.8" ${C}/><circle cx="28" cy="-66" r="0.8" ${C}/>`;
const nota = (x, y, s = 1) => g(x, y, `<path d="M0 0 V-18 L10 -21 V-3"/><circle cx="-3" cy="0" r="3.4" ${C}/><circle cx="7" cy="-3" r="3.4" ${C}/>`, `scale(${s})`);
const montanha = (x, y, s = 1) => g(x, y, `<path d="M-150 0 Q-120 14 -80 4 Q-40 16 0 6 Q50 16 90 4 Q130 12 150 0 L116 -44 L92 -34 L56 -86 L30 -62 L-6 -108 L-52 -50 L-76 -64 Z" ${B}/><path d="M-26 -82 l12 8 l10 -10 l14 12 M40 -72 l10 6 l10 -8 M-60 -30 l14 -10 M20 -26 l16 -8 M-96 -20 l12 -6 M84 -16 l14 -6"/>`, `scale(${s})`);
const guirlanda = `<path d="M26 -30 Q34 -10 48 -20"/><circle cx="28" cy="-26" r="3.4" ${B}/><circle cx="34" cy="-18" r="3.4" ${B}/><circle cx="42" cy="-17" r="3.4" ${B}/>`;
svg(KR + "capa.svg", "O menino Krishna, com a pena de pavão no cabelo, tocando flauta perto da montanha", `
${sol(340, 48, 17)}${g(96, 232, montanha(0, 0, 0.9))}<path d="M0 234 Q200 222 400 234"/>
${chao(284, 4)}
${g(196, 290, krishna(flautando, flauta), "scale(2.2)")}
${nota(290, 130, 1.2)}${nota(322, 104, 1)}${nota(308, 164, 0.9)}
${flor(46, 290, 1.1)}${flor(86, 294, 0.9)}${flor(300, 292, 1.1)}${g(350, 288, p.coelho, "scale(-1.3 1.3)")}
`, 300);
svg(KR + "1.svg", "Krishna segurando a montanha com o dedo mindinho, e os pastores e as vacas abrigados embaixo", `
${nuvem(24, 34, 1.2)}${nuvem(330, 34, 1.2)}<path d="${[[12, 60], [34, 70], [60, 56], [20, 100], [48, 110], [8, 150], [30, 170], [14, 210], [352, 60], [376, 72], [394, 60], [360, 100], [386, 116], [372, 160], [392, 170], [384, 210], [84, 80], [320, 80]].map(([x, y]) => `M${x} ${y} l-6 18`).join(" ")}"/>
${g(200, 124, montanha(0, 0, 1.06))}
${piso(246)}
${g(204, 250, krishna(`<path d="M-10 -60 Q-24 -46 -14 -34 M10 -60 Q24 -74 14 -92"/><path d="M14 -92 v-9" stroke-width="3"/>${maoEm(14, -93)}`), "scale(1.18)")}
${g(96, 250, pessoa({ cabelo: "turbante", barba: true, roupa: "tunica", braco: "acenando" }), "scale(0.78)")}${g(138, 250, pessoa({ cabelo: "veu", roupa: "vestido", braco: "baixo" }), "scale(0.78)")}${g(60, 250, pessoa({ crianca: true, cabelo: "trancas", roupa: "vestido", braco: "cima" }), "scale(0.8)")}
${g(278, 250, vaca, "scale(0.95)")}${g(356, 252, vaca, "scale(0.55)")}
`);
svg(KR + "2.svg", "Krishna tocando flauta ao lado de uma vaca, com a montanha de volta no lugar e o sol brilhando", `
${sol(56, 46, 18)}${passaro(120, 50)}${passaro(330, 60)}
${g(230, 182, montanha(0, 0, 1.05))}<path d="M0 190 Q200 178 400 190 V260 H0 Z" ${B} stroke="none"/><path d="M0 190 Q200 178 400 190"/>
${arvore(364, 196, 1)}
${g(136, 250, krishna(flautando, flauta), "scale(1.5)")}
${g(262, 246, vaca + guirlanda, "scale(1.35)")}
${nota(200, 136, 1)}${nota(222, 112, 0.9)}${flor(40, 250, 1.1)}${flor(74, 254, 0.8)}${flor(374, 254, 0.9)}${grama([[100, 254], [210, 254]])}
`);
