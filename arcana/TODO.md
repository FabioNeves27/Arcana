# ARCANA — Segunda etapa concluída

## Catálogo expansível
- [x] O catálogo carrega automaticamente cartas de `data/cartas.json` sem nomes fixos espalhados pelo código.
- [x] Novas cartas entram na pesquisa, filtros, paginação, favoritos e Carta do Dia apenas com a inclusão de um novo objeto JSON.
- [x] A página usa paginação e renderiza somente o conjunto visível, mantendo a estrutura adequada para centenas ou milhares de registros.

## Pesquisa e filtros
- [x] A pesquisa consulta nome, título, categoria, raridade, elemento e palavras-chave.
- [x] Os filtros de categoria, raridade e elemento são gerados a partir dos dados disponíveis e podem ser combinados.
- [x] A ordenação por recentes, nome e raridade foi adicionada.

## Cards e detalhes
- [x] A grade é responsiva e apresenta cards colecionáveis com imagem local, metadados e estado visual consistente com o ARCANA.
- [x] Cada card abre o modelo reutilizável de detalhes por `carta.html?id=...`.
- [x] O padrão de dados inclui nome, título, categoria, raridade, elemento, descrição, significado, origem, atributos, palavras-chave e caminho da imagem.

## Favoritos e integração
- [x] Cartas podem ser favoritada ou removidas dos favoritos diretamente na grade e na página de detalhes.
- [x] Favoritos são armazenados no `localStorage`, sem backend, e possuem página própria.
- [x] Todas as cartas do JSON alimentam a seleção determinística da Carta do Dia.

## Dados demonstrativos
- [x] As onze categorias iniciais foram cadastradas.
- [x] Apenas seis cartas demonstrativas foram incluídas nesta etapa, sem criar um catálogo extenso.
- [x] O README foi atualizado com o modelo de dados e as instruções de expansão.
