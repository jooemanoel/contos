const assert = require("node:assert/strict");
const { mkdirSync, mkdtempSync, rmSync, writeFileSync, readdirSync, readFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { test } = require("node:test");
const { conferirSvg, lerBlocos, lerCabecalho, lerTodos, limparSvg, montarBiblioteca, publicar } = require("../scripts/construir.js");

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" fill="none" stroke="currentColor"><!-- x --><title>t</title>\n  <circle cx="1" cy="1" r="1" fill="#FFFFFF"/></svg>';
const CATEGORIAS = [{ id: "fabulas", nome: "Fábulas" }, { id: "ficcao", nome: "Ficção" }];

function criarConto(pasta, id, { categoria = "fabulas", revisado = "sim", titulo = id, corpo = "Era uma vez.\n\n![cena](1.svg)\n\nFim." } = {}) {
  const dir = join(pasta, id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "capa.svg"), SVG);
  writeFileSync(join(dir, "1.svg"), SVG);
  writeFileSync(join(dir, "conto.md"), `---\ntitulo: ${titulo}\ncategoria: ${categoria}\nidade: 4+\nresumo: Um resumo.\ncapa: capa.svg\nrevisado: ${revisado}\nnotas:\n  - nota um\n---\n${corpo}\n`);
}

test("lerCabecalho entende chaves e listas", () => {
  const { dados, corpo } = lerCabecalho("---\ntitulo: Oi\nnotas:\n  - a\n  - b\nparte: 2\n---\nTexto");
  assert.deepEqual(dados, { titulo: "Oi", notas: ["a", "b"], parte: "2" });
  assert.equal(corpo, "Texto");
  assert.throws(() => lerCabecalho("sem cabeçalho"), /cabeçalho/);
});

test("lerBlocos separa parágrafos, imagens, separadores e subtítulos", () => {
  const blocos = lerBlocos("Linha um\ncontinua.\n\n![Uma cena](1.svg)\n\n***\n\n## Parte 2\n\n— Fala.", () => "<svg/>");
  assert.deepEqual(blocos, [
    { tipo: "paragrafo", texto: "Linha um continua." },
    { tipo: "imagem", descricao: "Uma cena", svg: "<svg/>" },
    { tipo: "separador" },
    { tipo: "subtitulo", texto: "Parte 2" },
    { tipo: "paragrafo", texto: "— Fala." },
  ]);
  assert.throws(() => lerBlocos("Texto com <b>html</b>", () => ""), /não suportada/);
});

test("limparSvg e conferirSvg", () => {
  const limpo = limparSvg(SVG);
  assert.ok(!limpo.includes("<!--") && !limpo.includes("<title>"));
  conferirSvg(limpo, "ok");
  assert.throws(() => conferirSvg('<svg viewBox="0 0 1 1"><path fill="red"/></svg>', "x"), /cores/);
  assert.throws(() => conferirSvg('<svg width="10" viewBox="0 0 1 1"></svg>', "x"), /width/);
  assert.throws(() => conferirSvg("<svg></svg>", "x"), /viewBox/);
  assert.throws(() => conferirSvg('<svg viewBox="0 0 1 1"><text>a</text></svg>', "x"), /só formas/);
});

test("lerTodos filtra rascunhos e ordena por categoria", () => {
  const pasta = mkdtempSync(join(tmpdir(), "contos-"));
  try {
    criarConto(pasta, "zeta", { categoria: "fabulas" });
    criarConto(pasta, "alfa", { categoria: "ficcao" });
    criarConto(pasta, "beta", { categoria: "fabulas", revisado: "nao" });
    const revisados = lerTodos({ pastaContos: pasta, categorias: CATEGORIAS });
    assert.deepEqual(revisados.map((c) => c.id), ["zeta", "alfa"]);
    const todos = lerTodos({ pastaContos: pasta, categorias: CATEGORIAS, rascunhos: true });
    assert.deepEqual(todos.map((c) => c.id), ["beta", "zeta", "alfa"]);
    assert.equal(todos[1].blocos.length, 3);
    assert.equal(todos[1].palavras, 4);
    assert.deepEqual(todos[1].notas, ["nota um"]);

    criarConto(pasta, "ruim", { categoria: "inexistente" });
    assert.throws(() => lerTodos({ pastaContos: pasta, categorias: CATEGORIAS }), /categoria/);
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
});

test("montarBiblioteca tira campos internos; publicar troca a biblioteca antiga", () => {
  const pasta = mkdtempSync(join(tmpdir(), "contos-"));
  const saida = mkdtempSync(join(tmpdir(), "docs-"));
  try {
    criarConto(pasta, "um");
    const contos = lerTodos({ pastaContos: pasta, categorias: CATEGORIAS });
    const b1 = montarBiblioteca(contos, CATEGORIAS);
    assert.deepEqual(b1.categorias, [CATEGORIAS[0]]); // só as categorias usadas
    assert.equal(b1.contos[0].revisado, undefined);
    assert.equal(b1.contos[0].notas, undefined);
    assert.match(b1.versao, /^[0-9a-f]{12}$/);
    assert.equal(montarBiblioteca(contos, CATEGORIAS).versao, b1.versao); // determinístico

    publicar(b1, saida);
    criarConto(pasta, "dois");
    const b2 = montarBiblioteca(lerTodos({ pastaContos: pasta, categorias: CATEGORIAS }), CATEGORIAS);
    assert.notEqual(b2.versao, b1.versao);
    const catalogo = publicar(b2, saida);
    assert.deepEqual(readdirSync(saida).sort(), ["biblioteca-" + b2.versao + ".json", "catalogo.json"].sort());
    assert.equal(JSON.parse(readFileSync(join(saida, "catalogo.json"), "utf8")).arquivo, catalogo.arquivo);
  } finally {
    rmSync(pasta, { recursive: true, force: true });
    rmSync(saida, { recursive: true, force: true });
  }
});

test("lerPerguntas separa a seção final de perguntas", () => {
  const { lerPerguntas } = require("../scripts/construir.js");
  const { texto, perguntas } = lerPerguntas("Era uma vez.\n\nFim.\n\n## Perguntas\n\nP: Quem era?\nR: Davi.\n\nP: Onde\nmorava?\nR: No vale.\n");
  assert.equal(texto.trim(), "Era uma vez.\n\nFim.");
  assert.deepEqual(perguntas, [
    { pergunta: "Quem era?", resposta: "Davi." },
    { pergunta: "Onde morava?", resposta: "No vale." },
  ]);
  assert.deepEqual(lerPerguntas("Sem perguntas.").perguntas, []);
  assert.throws(() => lerPerguntas("Texto.\n\n## Perguntas\n\nSó uma linha solta"), /formato/);
});
