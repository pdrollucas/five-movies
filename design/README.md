# Cinco Filmes: pacote de design

Referência visual e técnica para desenvolver o site em Next.js + TypeScript. O nome do site é "Cinco Filmes".

## O que há aqui

| Pasta ou arquivo | Para que serve |
| --- | --- |
| `documentacao.md` | Objetivo, fluxos, regras de negócio, banco, API, algoritmo e identidade visual |
| `html/` | Telas de **celular**: uma página por tela ou estado, com cores, medidas e desenhos exatos. Abre direto no navegador |
| `html/computador/` | As mesmas telas no **computador**, com os mesmos nomes de arquivo |
| `html/componentes.html` | Cores, os rostos do lanterninha, ícones de gênero, dado, seta, medalha e o quepe de "Sem pôster" |
| `html/fontes/` | Big Shoulders Display 800 e Barlow 500 e 600 (licença aberta OFL) |
| `imagens/` e `imagens/computador/` | Como cada página deve ficar, com o mesmo nome do HTML |
| `logo/` | Logo em SVG, ícones do site e imagem de compartilhamento |
| `comportamento/` | Lógica do protótipo: seleção de humor, gênero, época, duração, troca de filmes e o filtro de Novidades |

## Telas

| Arquivo | Tela |
| --- | --- |
| `1-inicio` | Início |
| `2-historia-do-cinema` | Lista de movimentos; a lista rola |
| `3-detalhes-do-movimento` | Detalhes, com o Cinema Novo de exemplo |
| `4-pelo-humor` | Pelo humor |
| `4b-pelo-humor-escolha-de-epoca` | Painel de época, usado também na Escolha rápida |
| `5-escolha-rapida` | Escolha rápida |
| `5b-escolha-rapida-todos-os-generos` | Painel aberto pelo ingresso "Mais" |
| `5c-escolha-rapida-duracao` | Painel de duração |
| `5d-escolha-rapida-em-cartaz` | Painel de época com "Em cartaz" escolhido |
| `6-seus-cinco-filmes` | Resultado do sorteio |
| `6b-detalhes-do-filme-com-oscar` | Detalhes de um vencedor de Melhor Filme |
| `6c-detalhes-do-filme-sem-oscar` | Detalhes de um filme sem o prêmio |
| `6d-detalhes-do-filme-sem-poster` | Detalhes de um filme sem pôster e sem sinopse |
| `6e-aviso-pedido-ampliado` | Resultado com a faixa que explica o filtro ampliado |
| `6f-aviso-poucos-filmes` | Resultado com menos de 5 filmes |
| `6g` a `6j` | Ingresso "Seu pedido" para humor, movimento, Novidades e Oscar |
| `7-sobre` | Sobre, com o crédito ao TMDB |
| `8-sorteando` | Carregamento, com dados animados |
| `9-lista-esgotada` | Todos os filmes do pedido já foram sorteados |
| `10-erro-ou-sem-internet` | Falha ao buscar |
| `11-pagina-nao-encontrada` | Página 404 |

`5c`, `5d` e `6c` não têm versão própria em `computador/`. No computador, `5c` e `5d` usam a janela central de `4b`, e `6c` segue `6b` sem a faixa do Oscar.

## Celular e computador

- É **um só frontend**: mesmos componentes, dados, textos e regras. Não crie rotas nem páginas separadas.
- Até 1023 px de largura, siga `html/`. De 1024 px em diante, siga `html/computador/`.
- Mude a posição das partes por CSS (grid e media queries), não por detecção de aparelho no JavaScript.
- `Painel` é um componente só: sobe do rodapé no celular e abre no centro no computador.
- Só "Início" e "Sobre" podem ter um trecho próprio para cada arranjo.
- Com até 800 px de altura, o arco e os pôsteres encolhem. As regras estão nos HTML de `computador/`.
- Entre 391 e 1023 px, mantenha o arranjo do celular centralizado, com largura máxima em torno de 560 px. Essa faixa não foi desenhada.

## Logo

| Arquivo em `logo/` | Uso |
| --- | --- |
| `simbolo.svg` e `simbolo-1024.png` | Só o desenho, a partir de 64 px |
| `simbolo-pequeno.svg` | Só o desenho, abaixo de 64 px |
| `logo-fundo-claro.svg` e `logo-fundo-escuro.svg` | Desenho e nome em duas linhas |
| `logo-uma-linha-fundo-claro.svg` e `logo-uma-linha-fundo-escuro.svg` | Desenho e nome em uma linha |
| `icones/favicon.ico`, `icon.svg`, `apple-icon.png`, `opengraph-image.png` | Copiar para a pasta `app/` do Next.js, que os reconhece pelo nome |
| `icones/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Copiar para `public/` e citar no `manifest` |

As letras já estão em curvas, então os SVG não dependem da fonte. Para o compartilhamento funcionar, defina `metadataBase` com o endereço do site. As telas aprovadas não mudam: a logo entra nos ícones, no compartilhamento e no README do repositório.

## Regras para quem for programar

- O HTML é referência visual, não código final. Use os valores e os SVGs dele, mas escreva componentes limpos, sem copiar os estilos embutidos.
- Em caso de conflito: a imagem manda no visual, e `documentacao.md` manda nas regras.
- As telas foram feitas em 390 × 844 e 1440 × 900. Devem funcionar de 320 px a 2560 px, sem cortar texto.
- Filmes, anos, elenco e sinopses são exemplos. Os dados reais vêm do TMDB. Um filme "sem pôster" também é só exemplo.
- As máscaras, claquetes e cactos nos pôsteres são espaços reservados para a imagem do TMDB, na proporção 2:3.
- Painéis devem fechar com Esc, prender o foco e devolvê-lo ao botão que os abriu.
- A animação dos dados deve parar para quem prefere movimento reduzido.
- No `7-sobre`, trocar o quadro "Logo TMDB" por um logo aprovado, com link para https://www.themoviedb.org, e apontar "Ver o código" para o repositório.
- O TMDB pede a frase em inglês: "This product uses the TMDB API but is not endorsed or certified by TMDB." Use essa frase no lugar da tradução que aparece nas telas.
- Pôsteres: carregar direto do TMDB, sem a otimização de imagens do Next.js (`unoptimized`), para não gastar a cota da Vercel.
- Banco: Drizzle 0.45.x com a versão fixada, com o driver do Neon. Não usar a 1.0 enquanto for versão candidata.
- Todo rosto, ícone e botão sem texto precisa de nome acessível.

## Componentes sugeridos

`Cabine` (arco, balcão e base; topo no celular, coluna no computador), `ArcoLetreiro`, `Ingresso`, `NomeDuplo`, `BotaoSorteio`, `BotaoVoltar`, `CampoFiltro`, `Painel`, `PainelEpoca`, `PainelDuracao`, `PainelGenero`, `Lanterninha`, `IconeGenero`, `CartaoPoster`, `MedalhaOscar`, `PedidoResumo`, `FaixaAviso`, `TelaAviso`, `DadosSorteando`.

## Ordem dos pedidos

1. Criar o projeto, os ícones do site, as fontes, as cores e os componentes, com uma página que mostre todos eles.
2. Início.
3. Escolha rápida, com os três painéis.
4. Pelo humor, reaproveitando os painéis.
5. História do cinema e detalhes do movimento.
6. Resultado, detalhes do filme e as variações `6d` a `6j`.
7. Sobre, carregamento e avisos (`7` a `11`).
8. Banco, sincronização com o TMDB e API de sorteio, trocando os exemplos por dados reais.

### Primeiro pedido

> Leia `design/README.md` e `design/documentacao.md`. Crie o projeto em Next.js com TypeScript, instale os ícones de `design/logo/icones/` e faça só os componentes listados, com base em `design/html/componentes.html` e nas telas de celular e de computador. Monte uma página que mostre todos. Não faça as telas ainda.

### Pedido para cada tela

> Faça a tela "Escolha rápida" seguindo `design/html/5-escolha-rapida.html` e `design/imagens/5-escolha-rapida.png` no celular, e os arquivos de mesmo nome em `computador/` a partir de 1024 px. É uma página só, responsiva. Os painéis estão em `4b`, `5b` e `5c`, e o comportamento em `design/comportamento/escolha-rapida.js`. Reaproveite os componentes existentes. O HTML é referência visual: não copie a estrutura dele. No fim, tire uma captura em 390 × 844 e outra em 1440 × 900, compare com as imagens e corrija as diferenças.

## Ainda falta desenhar

- Ilustrações e textos dos outros 11 movimentos.
