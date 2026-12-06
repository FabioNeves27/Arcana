# ARCANA — Grimório Digital

ARCANA é um site estático, responsivo e preparado para GitHub Pages. O projeto usa HTML, CSS, JavaScript e JSON locais, sem backend, banco de dados, autenticação ou APIs obrigatórias.

## Estrutura

As páginas HTML ficam na raiz. `css/` contém o sistema visual; `js/` concentra o comportamento compartilhado, catálogo, favoritos e Carta do Dia; `data/` contém cartas e categorias; `assets/images/` contém ilustrações SVG locais demonstrativas. O catálogo é paginado e renderiza somente a página atual, deixando a interface preparada para centenas ou milhares de registros.

## Executar localmente

Como o navegador bloqueia `fetch()` de JSON quando os arquivos são abertos diretamente, execute um servidor estático na pasta do projeto:

```bash
python3 -m http.server 3000
```

Depois, acesse `http://localhost:3000`. No Windows, também é possível usar `py -m http.server 3000`.

## Publicar no GitHub Pages

Envie o conteúdo deste diretório para um repositório GitHub. Em **Settings → Pages**, escolha **Deploy from a branch**, selecione a branch principal e a pasta `/ (root)`. Como os caminhos são relativos e não há etapa de build obrigatória, o site pode ser servido diretamente pelo GitHub Pages.

## Adicionar uma carta

Abra `data/cartas.json` e adicione um novo objeto à lista mantendo o padrão abaixo. Não é necessário alterar `catalogo.js`, `carta-do-dia.js` ou qualquer página. O catálogo passa a reconhecer automaticamente a carta, incluindo-a na busca, nos filtros, na paginação, nos favoritos e na seleção determinística da Carta do Dia.

```json
{
  "id": "nome-unico",
  "nome": "Nome da carta",
  "titulo": "Um subtítulo evocativo",
  "categoria": "mitologia",
  "raridade": "Rara",
  "elemento": "Fogo",
  "numero": "VII",
  "simbolo": "✧",
  "cor": "vermelho",
  "imagem": "assets/images/nome-unico.svg",
  "descricao": "Descrição breve.",
  "significado": "Significado simbólico.",
  "origem": "Referência ou origem mitológica.",
  "atributos": ["Atributo 1", "Atributo 2"],
  "palavrasChave": ["palavra", "tema"]
}
```

O campo `imagem` aponta para uma imagem local. SVG, PNG e JPG são aceitos pelo navegador. Se a imagem ainda não existir, mantenha o campo vazio ou remova-o para usar a arte tipográfica de fallback.

## Adicionar uma categoria

Inclua um novo objeto em `data/categorias.json` com `id`, `numero`, `nome`, `descricao` e `simbolo`. A home e os filtros do catálogo carregam essas categorias automaticamente. Para que uma carta pertença a ela, use o mesmo valor de `id` no campo `categoria` da carta.

## Recursos implementados na segunda etapa

O Grimório pesquisa por nome, título, categoria, nome legível da categoria, raridade, elemento e palavras-chave. Os três filtros são montados automaticamente a partir dos dados JSON e podem ser combinados. A grade é responsiva, tem ordenação, paginação e estado vazio. Cada carta abre `carta.html?id=...`, onde o modelo completo exibe descrição, significado, origem, atributos, palavras-chave, imagem e botão de favorito.

Os favoritos ficam em `localStorage` no navegador, portanto funcionam sem backend e permanecem no mesmo dispositivo e navegador. A Carta do Dia utiliza a mesma coleção de cartas do catálogo, mantendo a seleção determinística por data e a troca às 08:00 no horário de Brasília.
