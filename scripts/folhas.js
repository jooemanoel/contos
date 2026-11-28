// Gera uma "folha de contato" PNG por conto (capa + ilustrações lado a lado) em folhas/,
// para conferir os desenhos sem abrir o app: traços que se cruzam, figuras cortadas etc.
//
// Uso: npm run folhas [-- <id do conto> ...] [--escuro]
const { mkdirSync, readFileSync, readdirSync } = require("node:fs");
const { join, resolve } = require("node:path");
const sharp = require("sharp");

const RAIZ = resolve(__dirname, "..");
const args = process.argv.slice(2);
const escuro = args.includes("--escuro");
const ids = args.filter((a) => !a.startsWith("--"));
const [TRACO, FUNDO] = escuro ? ["#e9e4d8", "#1b1a18"] : ["#222222", "#ffffff"];
const LARGURA = 600;

async function png(svg) {
  const pintado = svg.replace(/currentColor/g, TRACO).replace(/#FFFFFF/g, FUNDO);
  return sharp(Buffer.from(pintado), { density: 150 }).resize({ width: LARGURA }).flatten({ background: FUNDO }).png().toBuffer();
}

(async () => {
  const pasta = join(RAIZ, "folhas");
  mkdirSync(pasta, { recursive: true });
  const contos = ids.length ? ids : readdirSync(join(RAIZ, "contos"));
  for (const id of contos) {
    const dir = join(RAIZ, "contos", id);
    const svgs = readdirSync(dir).filter((n) => n.endsWith(".svg")).sort((a, b) => (a === "capa.svg" ? -1 : b === "capa.svg" ? 1 : a.localeCompare(b)));
    const imagens = await Promise.all(svgs.map((n) => png(readFileSync(join(dir, n), "utf8"))));
    const metas = await Promise.all(imagens.map((i) => sharp(i).metadata()));
    const altura = Math.max(...metas.map((m) => m.height));
    const folha = sharp({ create: { width: LARGURA * imagens.length + 20 * (imagens.length - 1), height: altura, channels: 3, background: "#9a9a9a" } });
    const destino = join(pasta, `${id}${escuro ? "-escuro" : ""}.png`);
    await folha.composite(imagens.map((input, i) => ({ input, left: i * (LARGURA + 20), top: 0 }))).png().toFile(destino);
    console.log(`${id}: ${svgs.join(", ")} → folhas/${id}${escuro ? "-escuro" : ""}.png`);
  }
})();
