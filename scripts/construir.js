// Monta a biblioteca de contos que o app contos-mobile lê.
//
// Cada conto é uma pasta em contos/<id>/ com um conto.md (cabeçalho + texto) e as
// ilustrações em SVG. Este script lê tudo, confere o formato e gera um único JSON com
// os textos já divididos em blocos e os SVGs embutidos.
//
// Uso:
//   npm run construir                       → docs/catalogo.json + docs/biblioteca-<hash>.json (só os revisados)
//   node scripts/construir.js --rascunhos --saida <arquivo.json>   → biblioteca com todos (para testar)
//
// O app baixa primeiro o catalogo.json (pequeno) e, se o hash mudou, a biblioteca nova.
// O hash no nome evita que o cache do GitHub Pages (10 min) entregue uma versão velha.
const { createHash } = require("node:crypto");
const { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } = require("node:fs");
const { dirname, join, resolve } = require("node:path");

const RAIZ = resolve(__dirname, "..");
const PASTA_CONTOS = join(RAIZ, "contos");
const PASTA_PUBLICACAO = join(RAIZ, "docs");
// Palavras por minuto lendo em voz alta, devagar, para uma criança.
const PALAVRAS_POR_MINUTO = 120;

const CAMPOS_OBRIGATORIOS = ["titulo", "categoria", "idade", "resumo", "capa", "revisado"];

/** Lê o cabeçalho entre "---" (chave: valor, e listas "- item" sob uma chave vazia). */
function lerCabecalho(texto) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(texto);
  if (!m) throw new Error("falta o cabeçalho entre --- e ---");
  const dados = {};
  let lista = null;
  for (const linha of m[1].split(/\r?\n/)) {
    if (!linha.trim() || linha.trim().startsWith("#")) continue;
    const item = /^\s+-\s+(.*)$/.exec(linha);
    if (item && lista) {
      dados[lista].push(item[1].trim());
      continue;
    }
    const par = /^([a-z_]+):\s*(.*)$/i.exec(linha);
    if (!par) throw new Error(`linha do cabeçalho não entendida: "${linha}"`);
    const [, chave, valor] = par;
    if (valor === "") {
      dados[chave] = [];
      lista = chave;
    } else {
      dados[chave] = valor.trim();
      lista = null;
    }
  }
  return { dados, corpo: texto.slice(m[0].length) };
}

/** Deixa o SVG pronto para o app: sem comentários, sem <title>, espaços enxutos. */
function limparSvg(svg) {
  return svg
    .replace(/<\?xml[^>]*>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<title>[\s\S]*?<\/title>/g, "")
    .replace(/>\s+</g, "><")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** Confere as regras do PADRAO.md: viewBox, só traço (currentColor) e fundo (#FFFFFF). */
function conferirSvg(svg, nome) {
  if (!/^<svg[^>]*\sviewBox="[^"]+"/.test(svg)) throw new Error(`${nome}: o <svg> precisa de viewBox`);
  if (/\s(width|height)="[^"]*"/.test(svg.slice(0, svg.indexOf(">")))) throw new Error(`${nome}: tire width/height do <svg> (o app ajusta o tamanho)`);
  const cores = [...svg.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map((c) => c[1]);
  const estranhas = cores.filter((c) => !["currentColor", "#FFFFFF", "none"].includes(c));
  if (estranhas.length) throw new Error(`${nome}: cores fora do padrão: ${[...new Set(estranhas)].join(", ")}`);
  if (/<(image|text|style|script|foreignObject)\b/.test(svg)) throw new Error(`${nome}: use só formas (sem image, text, style ou script)`);
}

/** Divide o corpo em blocos: parágrafo, ilustração, separador (***) e subtítulo (##). */
function lerBlocos(corpo, lerSvg) {
  const blocos = [];
  for (const trecho of corpo.split(/\r?\n\s*\r?\n/)) {
    const t = trecho.trim();
    if (!t) continue;
    const imagem = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(t);
    if (imagem) blocos.push({ tipo: "imagem", descricao: imagem[1].trim(), svg: lerSvg(imagem[2]) });
    else if (/^\*{3,}$/.test(t)) blocos.push({ tipo: "separador" });
    else if (t.startsWith("## ")) blocos.push({ tipo: "subtitulo", texto: t.slice(3).trim() });
    else if (/!\[|\]\(|<[a-z]/i.test(t)) throw new Error(`trecho com marcação não suportada: "${t.slice(0, 60)}..."`);
    else blocos.push({ tipo: "paragrafo", texto: t.replace(/\s*\r?\n\s*/g, " ") });
  }
  return blocos;
}

/**
 * Separa a seção final "## Perguntas" do corpo. Cada pergunta é um trecho com duas linhas:
 *   P: pergunta
 *   R: resposta
 * Devolve { texto, perguntas } (texto = corpo sem a seção).
 */
function lerPerguntas(corpo) {
  const m = /(^|\r?\n)## Perguntas[ \t]*\r?\n/.exec(corpo);
  if (!m) return { texto: corpo, perguntas: [] };
  const texto = corpo.slice(0, m.index);
  const perguntas = [];
  for (const trecho of corpo.slice(m.index + m[0].length).split(/\r?\n\s*\r?\n/)) {
    const t = trecho.trim();
    if (!t) continue;
    const pr = /^P:\s*(.+?)\s*\r?\n\s*R:\s*(.+?)\s*$/s.exec(t);
    if (!pr) throw new Error(`pergunta fora do formato "P: ... / R: ...": "${t.slice(0, 60)}..."`);
    perguntas.push({ pergunta: pr[1].replace(/\s*\r?\n\s*/g, " "), resposta: pr[2].replace(/\s*\r?\n\s*/g, " ") });
  }
  return { texto, perguntas };
}

function contarPalavras(blocos) {
  return blocos
    .filter((b) => b.tipo === "paragrafo" || b.tipo === "subtitulo")
    .reduce((soma, b) => soma + b.texto.split(/\s+/).filter(Boolean).length, 0);
}

/** Lê um conto da pasta. Devolve o objeto que vai para o app (mais "revisado" e "notas"). */
function lerConto(pasta, idsCategorias) {
  const id = pasta.split(/[\\/]/).pop();
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`${id}: o nome da pasta deve ser só minúsculas, números e hífens`);
  const arquivo = join(pasta, "conto.md");
  if (!existsSync(arquivo)) throw new Error(`${id}: falta o conto.md`);
  const { dados, corpo } = lerCabecalho(readFileSync(arquivo, "utf8"));
  for (const campo of CAMPOS_OBRIGATORIOS) if (!dados[campo]) throw new Error(`${id}: falta o campo "${campo}" no cabeçalho`);
  if (!idsCategorias.includes(dados.categoria)) throw new Error(`${id}: categoria "${dados.categoria}" não está em categorias.json`);
  if (!["sim", "nao"].includes(dados.revisado)) throw new Error(`${id}: "revisado" deve ser sim ou nao`);

  const lerSvg = (nome) => {
    const caminho = join(pasta, nome);
    if (!existsSync(caminho)) throw new Error(`${id}: ilustração não encontrada: ${nome}`);
    const svg = limparSvg(readFileSync(caminho, "utf8"));
    conferirSvg(svg, `${id}/${nome}`);
    return svg;
  };

  let separado;
  try {
    separado = lerPerguntas(corpo);
  } catch (e) {
    throw new Error(`${id}: ${e.message}`);
  }
  const blocos = lerBlocos(separado.texto, lerSvg);
  if (!blocos.some((b) => b.tipo === "paragrafo")) throw new Error(`${id}: o conto está sem texto`);
  const palavras = contarPalavras(blocos);
  return {
    id,
    titulo: dados.titulo,
    categoria: dados.categoria,
    idade: dados.idade,
    serie: dados.serie || null,
    parte: dados.parte ? Number(dados.parte) : null,
    ordem: dados.ordem ? Number(dados.ordem) : null,
    resumo: dados.resumo,
    palavras,
    minutos: Math.max(1, Math.round(palavras / PALAVRAS_POR_MINUTO)),
    capa: lerSvg(dados.capa),
    blocos,
    perguntas: separado.perguntas,
    revisado: dados.revisado === "sim",
    notas: Array.isArray(dados.notas) ? dados.notas : dados.notas ? [dados.notas] : [],
  };
}

/** Ordem dentro da categoria: "ordem" do cabeçalho, depois série/parte, depois título. */
function comparar(a, b) {
  const oa = a.ordem ?? Infinity;
  const ob = b.ordem ?? Infinity;
  if (oa !== ob) return oa - ob;
  const sa = a.serie ?? a.titulo;
  const sb = b.serie ?? b.titulo;
  if (sa !== sb) return sa.localeCompare(sb, "pt-BR");
  return (a.parte ?? 0) - (b.parte ?? 0);
}

/** Lê todos os contos. Com rascunhos = false, deixa de fora os não revisados. */
function lerTodos({ pastaContos = PASTA_CONTOS, categorias = lerCategorias(), rascunhos = false } = {}) {
  const ids = categorias.map((c) => c.id);
  const contos = readdirSync(pastaContos, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => lerConto(join(pastaContos, d.name), ids))
    .filter((c) => rascunhos || c.revisado);
  const ordemCategoria = (c) => ids.indexOf(c.categoria);
  contos.sort((a, b) => ordemCategoria(a) - ordemCategoria(b) || comparar(a, b));
  return contos;
}

function lerCategorias() {
  return JSON.parse(readFileSync(join(RAIZ, "categorias.json"), "utf8"));
}

/** Monta a biblioteca (o que o app recebe). O hash depende só do conteúdo. */
function montarBiblioteca(contos, categorias) {
  const usadas = new Set(contos.map((c) => c.categoria));
  const paraApp = contos.map(({ revisado, notas, ordem, ...c }) => c); // eslint-disable-line no-unused-vars
  const conteudo = { categorias: categorias.filter((c) => usadas.has(c.id)), contos: paraApp };
  const hash = createHash("sha256").update(JSON.stringify(conteudo)).digest("hex").slice(0, 12);
  return { versao: hash, ...conteudo };
}

function gravar(caminho, dados) {
  mkdirSync(dirname(caminho), { recursive: true });
  writeFileSync(caminho, JSON.stringify(dados) + "\n");
}

/** Grava docs/catalogo.json e docs/biblioteca-<hash>.json, apagando as bibliotecas antigas. */
function publicar(biblioteca, pasta = PASTA_PUBLICACAO) {
  mkdirSync(pasta, { recursive: true });
  const nome = `biblioteca-${biblioteca.versao}.json`;
  for (const antigo of readdirSync(pasta)) {
    if (/^biblioteca-[0-9a-f]+\.json$/.test(antigo) && antigo !== nome) rmSync(join(pasta, antigo));
  }
  gravar(join(pasta, nome), biblioteca);
  const catalogo = { versao: biblioteca.versao, arquivo: nome, contos: biblioteca.contos.length, geradoEm: new Date().toISOString() };
  writeFileSync(join(pasta, "catalogo.json"), JSON.stringify(catalogo, null, 2) + "\n");
  return catalogo;
}

module.exports = { lerCabecalho, limparSvg, conferirSvg, lerBlocos, lerPerguntas, lerConto, lerTodos, lerCategorias, montarBiblioteca, publicar, comparar };

if (require.main === module) {
  const args = process.argv.slice(2);
  const rascunhos = args.includes("--rascunhos");
  const iSaida = args.indexOf("--saida");
  const categorias = lerCategorias();
  const todos = lerTodos({ categorias, rascunhos: true });
  const contos = rascunhos ? todos : todos.filter((c) => c.revisado);
  const biblioteca = montarBiblioteca(contos, categorias);
  const pendentes = todos.filter((c) => !c.revisado).map((c) => c.id);
  if (iSaida >= 0) {
    const destino = resolve(args[iSaida + 1]);
    gravar(destino, biblioteca);
    console.log(`${contos.length} conto(s) → ${destino}`);
  } else {
    const catalogo = publicar(biblioteca);
    console.log(`${contos.length} conto(s) revisado(s) → docs/${catalogo.arquivo}`);
  }
  if (pendentes.length) console.log(`Aguardando revisão (${pendentes.length}): ${pendentes.join(", ")}`);
}
