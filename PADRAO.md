# Padrão dos contos

Regras para escrever e ilustrar os contos deste repositório. Valem para todo conto novo.

## Público

- Crianças de **4 a 7 anos**. Um adulto lê junto ou acompanha.
- O texto é feito para **ler**, em voz alta ou em silêncio. Não há versão em áudio.

## Arquivos

Cada conto é uma pasta em `contos/<id>/`:

```
contos/davi-e-golias/
  conto.md     cabeçalho + texto
  capa.svg     desenho da capa (aparece na lista e no topo do conto)
  1.svg        ilustrações do meio do texto
  2.svg
```

O `<id>` usa só letras minúsculas sem acento, números e hífens (`davi-e-golias`). Depois de publicado, não muda: o app guarda onde a leitura parou pelo id.

## Cabeçalho

```markdown
---
titulo: Davi e Golias
categoria: biblicas
idade: 4+
resumo: Um menino pastor enfrenta um gigante com uma funda e muita coragem.
capa: capa.svg
revisado: nao
notas:
  - Trecho de 1 Samuel 17, recontado. Golias cai e o exército foge; não se fala da espada.
---
```

| Campo | Obrigatório | O que é |
|---|---|---|
| `titulo` | sim | Título do conto |
| `categoria` | sim | Um dos ids de [categorias.json](categorias.json) (o `grupo` de cada categoria, como "Ciência", é o título que o app mostra acima dela; categorias do mesmo grupo ficam juntas no arquivo) |
| `idade` | sim | Idade indicada (`3+`, `4+`, `6+`) |
| `resumo` | sim | Uma frase, aparece na lista |
| `capa` | sim | Arquivo SVG da capa |
| `revisado` | sim | `sim` ou `nao`. **Só os `sim` vão para o app.** |
| `serie`, `parte` | não | Para histórias em várias partes ("Vida de José", parte 1, 2...) |
| `ordem` | não | Número para forçar a ordem dentro da categoria |
| `notas` | não | Lista para quem revisa: fontes, liberdades tomadas, dúvidas. Aparece só na prévia, nunca no app. |

O tempo de leitura é calculado sozinho (120 palavras por minuto).

## Texto

- Parágrafos separados por **uma linha em branco**. Quebras de linha dentro do parágrafo são ignoradas.
- Ilustração: uma linha sozinha `![descrição da cena](1.svg)`. A descrição aparece para leitores de tela.
- `***` sozinho numa linha: separador de cena.
- `## Subtítulo`: só em contos longos, para dividir em partes.
- Nada de negrito, itálico, links ou HTML. O script recusa.
- Diálogos com travessão (—), cada fala no seu parágrafo.

### Perguntas no final

Todo conto termina com **5 perguntas simples**, para ver se a criança entendeu a história. No app, elas aparecem depois do "Fim", com a resposta escondida até um toque.

```markdown
## Perguntas

P: Qual era o trabalho de Davi?
R: Cuidar das ovelhas do pai.

P: Quantas pedrinhas Davi pegou no riacho?
R: Cinco pedrinhas lisas.
```

- A seção `## Perguntas` vem sempre por último. Tudo o que vem depois dela é pergunta.
- Cada pergunta é um par `P:` / `R:`, separado do próximo por uma linha em branco.
- As perguntas devem ter resposta **no próprio texto**: nomes, lugares, o que aconteceu, a lição. Respostas curtas.
- Misture perguntas de lembrar ("quem", "onde", "quantos") com uma ou duas de entender ("por que", "qual é a lição").

### Estilo

- Frases curtas, vocabulário do dia a dia; uma palavra nova de vez em quando, explicada no próprio texto.
- Tamanho: **400 a 1.000 palavras** (de 4 a 8 minutos).
- Começo reconhecível ("Era uma vez...", "Há muito tempo...") e final que fecha a história com calma, sem suspense.
- Pode haver uma lição, mas mostrada pela história; no máximo uma frase final que a resuma.
- Repetições e ritmo ajudam ("bufou, soprou e...").
- Violência: o perigo existe, mas sem sangue, morte detalhada ou crueldade. O vilão pode fugir, cair, ir embora ou mudar.

### Contos educativos

Valem para as categorias `corpo` (Corpo humano), `ciencia` (Como funciona), `animais` (Bichos de verdade) e `convivencia` (Convivência).

- Continua sendo **uma história com personagens**; a informação aparece na conversa e na trama, não como texto de enciclopédia.
- **Personagens fixos por categoria:** Lia e o vô Bento (bichos), Caio e a tia Rosa (corpo humano e ciência). Na convivência, a turma da professora Clara (Pedro, Joana, Miguel) e outros personagens de cada conto.
- **Fatos conferíveis**, com a fonte nas `notas` (Butantan, Ministério da Saúde, Fiocruz). Simplificações (o motor "empurra e puxa") são ditas nas `notas`.
- **Segurança:** quando houver risco (picada, tomada, fogão, desconhecidos), o conto mostra o cuidado certo e que **a criança chama um adulto**. Em emergência, o telefone é o 192. Tom calmo, sem medo exagerado do bicho.
- **Convivência:** situações do dia a dia da criança, sem discurso político e sem culpa. O final mostra algo ao alcance da criança (cumprimentar, dividir com discrição, perguntar antes de ajudar) e deixa para os adultos o que é dos adultos.
- Nas 5 perguntas, ao menos uma do tipo "o que fazer se...", quando o tema pedir.

### Mitologia e religiões

- `mitologia` é para as histórias de povos antigos (gregos, nórdicos, egípcios...). `religioes` é para as religiões que têm seguidores hoje. **Nunca chamar uma religião viva de mitologia.** As histórias da Bíblia continuam em `biblicas`.
- **Dizer de quem é a história**, no começo ou no fim ("no hinduísmo, contam que..."), sem afirmar nem negar que aconteceu, sem comparar religiões e sem tentar convencer.
- Tom de respeito: nada de piada com o que é sagrado. Os nomes e objetos importantes são explicados no próprio texto.
- Registrar nas `notas` a fonte, as variações conhecidas, o que foi amenizado e o que foi inventado.
- **Imagens:** respeitar o costume de cada religião. Maomé, os outros profetas do islã e Guru Nanak (sikhismo) não são desenhados.

### Direitos autorais

- **Sempre recontar com palavras próprias.** Os contos clássicos (Grimm, Andersen, Perrault, Esopo, La Fontaine) e as lendas do folclore são de domínio público; as traduções e adaptações publicadas, não.
- **Bíblia:** não copiar trechos de nenhuma tradução (NVI, ARA, NTLH, ACF etc.). Recontar a cena e indicar a passagem nas `notas`.
- **Folclore:** usar as versões tradicionais, não as de obras com autor (por exemplo, os personagens do Sítio do Picapau Amarelo).
- **Contos históricos:** fatos conhecidos e conferíveis. O que for inventado para a história (diálogos, pensamentos) é dito nas `notas`.

## Ilustrações

Desenho em **traço simples, sem cores**, estilo livro de colorir. Feitas à mão em SVG, sem IA de imagem e sem copiar ilustrações existentes.

- `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">`
  - `viewBox` de **400 × 260** para as ilustrações do texto e de **400 × 300** para a capa. Sem `width`/`height`: o app ajusta à tela.
- Só duas cores:
  - `currentColor` para o traço. O app usa a cor do texto, então o desenho acompanha os temas claro, sépia e escuro.
  - `#FFFFFF` como **fundo** das figuras da frente (`fill="#FFFFFF"`), para elas esconderem o que está atrás. O app troca pela cor de fundo do tema.
  - Pequenos detalhes cheios (olhos, notas musicais) podem usar `fill="currentColor"`.
- Ordem de desenho: do fundo para a frente (céu, montanhas, chão, figuras de trás, figuras da frente).
- Formas fechadas sempre que possível, para um futuro modo de colorir.
- Sem texto, imagens embutidas, `<style>` ou `<script>`. O script recusa.
- **Personagens fixos:** cada personagem tem um jeito fixo (cabelo, roupa, objeto), repetido em todas as cenas do conto.
- **Deus** não é desenhado como pessoa: aparece como luz, raios, nuvem ou arco-íris.
- 2 a 3 ilustrações por conto, além da capa.

## Fluxo

1. Escrever o `conto.md` e os SVGs com `revisado: nao`.
2. `npm run folhas` gera em `folhas/` um PNG por conto, com os desenhos lado a lado, para conferir os traços.
3. `npm run previa` abre a prévia de todos os contos no navegador, com os temas e a opção de maiúsculas.
4. Revisar, ajustar e trocar para `revisado: sim`.
5. `npm run construir` gera `docs/catalogo.json` e `docs/biblioteca-<hash>.json`, só com os revisados.
6. Commit e push. O GitHub Pages publica a pasta `docs/`, e o app busca a biblioteca nova ao abrir (o cache do Pages pode levar até 10 minutos).
