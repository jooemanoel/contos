// Gera previa.html: todos os contos (revisados e rascunhos) numa página só, para revisar
// no navegador o texto e as ilustrações como vão aparecer no app.
//
// Uso: npm run previa   (gera e abre o previa.html; o arquivo não vai para o git)
const { execFile } = require("node:child_process");
const { writeFileSync } = require("node:fs");
const { join, resolve } = require("node:path");
const { lerCategorias, lerTodos } = require("./construir");

const DESTINO = resolve(__dirname, "..", "previa.html");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function bloco(b) {
  if (b.tipo === "paragrafo") return `<p>${esc(b.texto)}</p>`;
  if (b.tipo === "subtitulo") return `<h3>${esc(b.texto)}</h3>`;
  if (b.tipo === "separador") return `<div class="separador">* * *</div>`;
  return `<figure>${b.svg}<figcaption>${esc(b.descricao)}</figcaption></figure>`;
}

function conto(c, nomeCategoria) {
  const situacao = c.revisado ? `<span class="ok">revisado</span>` : `<span class="pendente">aguardando revisão</span>`;
  const notas = c.notas.length ? `<div class="notas"><strong>Notas para a revisão</strong><ul>${c.notas.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>` : "";
  return `<article id="${c.id}">
  <div class="capa">${c.capa}</div>
  <h2>${esc(c.titulo)}</h2>
  <p class="meta">${esc(nomeCategoria)} · ${esc(c.idade)} · ${c.minutos} min (${c.palavras} palavras) · ${situacao}<br><code>contos/${c.id}/conto.md</code></p>
  <p class="resumo">${esc(c.resumo)}</p>
  ${notas}
  ${c.blocos.map(bloco).join("\n  ")}
  ${
    c.perguntas.length
      ? `<h3>Vamos ver se você lembra?</h3><ol class="perguntas">${c.perguntas.map((q) => `<li>${esc(q.pergunta)}<details><summary>Ver resposta</summary>${esc(q.resposta)}</details></li>`).join("")}</ol>`
      : `<p class="pendente">Sem perguntas</p>`
  }
</article>`;
}

const categorias = lerCategorias();
const nomes = Object.fromEntries(categorias.map((c) => [c.id, c.nome]));
const contos = lerTodos({ categorias, rascunhos: true });
const indice = categorias
  .map((cat) => {
    const da = contos.filter((c) => c.categoria === cat.id);
    if (!da.length) return "";
    return `<h4>${esc(cat.nome)}</h4><ul>${da.map((c) => `<li><a href="#${c.id}">${esc(c.titulo)}</a>${c.revisado ? " ✓" : ""}</li>`).join("")}</ul>`;
  })
  .join("");

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Contos · prévia</title>
<style>
  :root { --texto: #2a2620; --fundo: #ffffff; --suave: #6d655a; }
  body.sepia { --texto: #4a3b28; --fundo: #f5ecd9; }
  body.escuro { --texto: #e9e4d8; --fundo: #1b1a18; --suave: #a59e90; }
  body { margin: 0; background: var(--fundo); color: var(--texto); font: 20px/1.6 "Atkinson Hyperlegible", Verdana, sans-serif; }
  main { max-width: 640px; margin: 0 auto; padding: 16px; }
  nav { max-width: 640px; margin: 0 auto; padding: 16px; border-bottom: 1px solid #8884; font-size: 16px; }
  nav h4 { margin: 8px 0 0; } nav ul { margin: 0; }
  article { padding: 24px 0 48px; border-bottom: 1px solid #8884; }
  .capa svg { display: block; width: 100%; height: auto; color: var(--texto); }
  figure { margin: 24px 0; } figure svg { width: 100%; height: auto; color: var(--texto); }
  figcaption, .meta, .resumo { font-size: 15px; color: var(--suave); }
  code { font-size: 13px; }
  h2 { margin: 12px 0 4px; } .separador { text-align: center; color: var(--suave); }
  .ok { color: #1f7a3f; font-weight: 700; } .pendente { color: #b3261e; font-weight: 700; }
  .notas { font-size: 15px; background: #fff4d6; color: #5a4300; border-radius: 8px; padding: 8px 12px; }
  body.maiusculas article p:not(.meta):not(.resumo), body.maiusculas h2 { text-transform: uppercase; }
  .perguntas li { margin: 10px 0; } details { font-size: 17px; color: var(--suave); } summary { cursor: pointer; color: #b4532a; }
  .perguntas li { margin: 10px 0; } details { font-size: 17px; color: var(--suave); } summary { cursor: pointer; color: #b4532a; }
  .controles { position: sticky; top: 0; background: var(--fundo); padding: 8px 16px; border-bottom: 1px solid #8884; font-size: 15px; display: flex; gap: 8px; flex-wrap: wrap; }
</style></head>
<body>
<div class="controles">
  <button onclick="document.body.className=''">Claro</button>
  <button onclick="document.body.className='sepia'">Sépia</button>
  <button onclick="document.body.className='escuro'">Escuro</button>
  <button onclick="document.body.classList.toggle('maiusculas')">MAIÚSCULAS</button>
</div>
<script>
  // O app troca a cor de fundo das figuras (#FFFFFF) pela do tema; aqui o CSS faz o mesmo.
  document.write('<style>[fill="#FFFFFF"]{fill:var(--fundo)}</style>');
</script>
<nav><strong>${contos.length} contos</strong> (${contos.filter((c) => c.revisado).length} revisados)${indice}</nav>
<main>
${contos.map((c) => conto(c, nomes[c.categoria])).join("\n")}
</main>
</body></html>
`;

writeFileSync(DESTINO, html);
console.log(`Prévia com ${contos.length} conto(s): ${DESTINO}`);
if (!process.argv.includes("--sem-abrir") && process.platform === "win32") execFile("cmd", ["/c", "start", "", DESTINO]);
module.exports = { DESTINO: join(DESTINO) };
