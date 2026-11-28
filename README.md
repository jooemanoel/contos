# Contos

Contos infantis (texto + ilustrações em SVG) lidos pelo app [contos-mobile](https://github.com/jooemanoel/contos-mobile).
A pasta `docs/` é publicada pelo GitHub Pages em `https://jooemanoel.github.io/contos/`.

- Como escrever e ilustrar: **[PADRAO.md](PADRAO.md)** (inclui as regras de direitos autorais).
- Categorias: [categorias.json](categorias.json).
- Cada conto: `contos/<id>/conto.md` + `capa.svg` + `1.svg`, `2.svg`...

## Fluxo

```
npm install           # uma vez (sharp, para as folhas de conferência)
npm run folhas        # PNG com os desenhos de cada conto em folhas/ (conferir traços)
npm run previa        # previa.html com todos os contos, revisados ou não
npm run construir     # docs/catalogo.json + docs/biblioteca-<hash>.json (só revisados)
npm test
```

Depois de `npm run construir`, faça commit e push: o app recebe os contos novos ao abrir.

## Desenhos

`desenhos/*.js` são os geradores dos SVGs (peças comuns em `desenhos/comum.js`): rodar um deles
sobrescreve os SVGs dos contos correspondentes. Os SVGs de `davi-e-golias` foram escritos à mão.
