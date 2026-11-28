// Gera folhas/grade.png com os desenhos de vários contos (uma linha por conto), para
// conferir muitos de uma vez. Uso: node scripts/grade.js <id> <id> ...
const { mkdirSync, readFileSync, readdirSync } = require("node:fs");
const { join, resolve } = require("node:path");
const sharp = require("sharp");

const RAIZ = resolve(__dirname, "..");
const L = 360; // largura de cada desenho
const ids = process.argv.slice(2);

(async () => {
  const linhas = [];
  for (const id of ids) {
    const dir = join(RAIZ, "contos", id);
    const svgs = readdirSync(dir).filter((n) => n.endsWith(".svg")).sort((a, b) => (a === "capa.svg" ? -1 : b === "capa.svg" ? 1 : a.localeCompare(b)));
    const imgs = await Promise.all(
      svgs.map((n) => sharp(Buffer.from(readFileSync(join(dir, n), "utf8").replace(/currentColor/g, "#222").replace(/#FFFFFF/g, "#fff")), { density: 110 }).resize({ width: L, height: 270, fit: "contain", background: "#fff" }).flatten({ background: "#fff" }).png().toBuffer()),
    );
    linhas.push(imgs);
  }
  const colunas = Math.max(...linhas.map((l) => l.length));
  const composicao = [];
  linhas.forEach((imgs, y) => imgs.forEach((input, x) => composicao.push({ input, left: x * (L + 8), top: y * 278 })));
  mkdirSync(join(RAIZ, "folhas"), { recursive: true });
  await sharp({ create: { width: colunas * (L + 8), height: linhas.length * 278, channels: 3, background: "#999" } }).composite(composicao).png().toFile(join(RAIZ, "folhas/grade.png"));
  console.log("folhas/grade.png");
})();
