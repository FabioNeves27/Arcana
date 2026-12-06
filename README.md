# ARCANA — Grimório Digital

ARCANA é um site estático, responsivo e preparado para GitHub Pages. O projeto usa HTML, CSS, JavaScript e JSON locais, sem backend, banco de dados, autenticação ou APIs obrigatórias.

## Abrir no Windows

Não abra `index.html` diretamente com dois cliques. Nesse modo o navegador usa `file://` e pode bloquear o carregamento dos arquivos JSON do catálogo. Depois de extrair o projeto, dê dois cliques em `abrir-arcana.bat`. O script iniciará o servidor local e abrirá `http://localhost:3000` no navegador. Para encerrar, volte à janela preta do servidor e pressione `Ctrl+C`.

## Executar manualmente

Dentro da pasta do projeto, também é possível executar:

```bash
python3 -m http.server 3000
```

No Windows, use `py -m http.server 3000`. Depois, acesse `http://localhost:3000`. Nenhuma dependência adicional é necessária.

## Estrutura

As páginas HTML ficam na raiz. `css/` contém o sistema visual; `js/` concentra o comportamento compartilhado, catálogo, favoritos e Carta do Dia; `data/` contém cartas e categorias; `assets/images/` contém as seis ilustrações SVG locais demonstrativas. `docs-fontes-cartas.md` reúne as referências usadas na pesquisa das cartas. O catálogo é paginado e renderiza somente a página atual, deixando a interface preparada para centenas ou milhares de registros.

## Catálogo atual

O catálogo contém **110 cartas**, exatamente 10 em cada uma das 11 categorias: Bestiário, Guardiões, Dragões, Cristais e pedras, Ervas e plantas, Símbolos e runas, Entidades e seres espirituais, Mitologia e divindades, Elementais, Arquétipos e Criaturas lendárias.

As descrições foram redigidas em texto original a partir de referências enciclopédicas, museológicas e institucionais. Os campos `fontes` de cada carta preservam os links usados, e o arquivo [`docs-fontes-cartas.md`](docs-fontes-cartas.md) organiza essas referências por categoria. Os significados são interpretações simbólicas do projeto, não previsões nem afirmações sobrenaturais.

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
  "descricao": "Descrição abrangente em texto original.",
  "significado": "Significado simbólico.",
  "origem": "Referência ou origem mitológica.",
  "atributos": ["Atributo 1", "Atributo 2"],
  "palavrasChave": ["palavra", "tema"],
  "fontes": ["https://exemplo.org/fonte"]
}
```

O `id` precisa ser único em todo o arquivo. O campo `imagem` aponta para uma imagem local. SVG, PNG e JPG são aceitos pelo navegador. Se a imagem ainda não existir, mantenha o campo vazio para usar a arte tipográfica de fallback. Para criar uma nova categoria, inclua um objeto em `data/categorias.json` com `id`, `numero`, `nome`, `descricao` e `simbolo`, e use esse mesmo `id` nas cartas.

## Recursos implementados

O Grimório pesquisa por nome, título, categoria, nome legível da categoria, raridade, elemento e palavras-chave. Os três filtros são montados automaticamente a partir dos dados JSON e podem ser combinados. A grade é responsiva, tem ordenação, paginação e estado vazio. Cada carta abre `carta.html?id=...`, onde o modelo completo exibe descrição, significado, origem, atributos, palavras-chave, fontes incorporadas ao dado e botão de favorito.

Os favoritos ficam em `localStorage` no navegador, portanto funcionam sem backend e permanecem no mesmo dispositivo e navegador. A Carta do Dia utiliza a mesma coleção de 110 cartas do catálogo, mantém a seleção determinística por data e troca às 08:00 no horário de Brasília.
