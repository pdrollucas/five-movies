# Recomendador de filmes: documentação do projeto

Dec 19, 2026 · @Pedro Lucas

Site gratuito e sem login que indica 5 filmes por vez, a partir da história do cinema, de filtros rápidos, do humor da pessoa ou de dois atalhos (novidades e vencedores do Oscar). Projeto de portfólio em Next.js, publicado na Vercel. O planejamento está feito; nenhum código foi escrito.

## Visão geral

**Problema.** Escolher um filme cansa: há opções demais, e a maioria dos recomendadores só olha para gênero e popularidade.

**Objetivo.** Entrar, dizer pouco e sair com um filme para ver. O diferencial é o recorte por história do cinema, inspirado nas seções dos livros da área.

**Público.** Dois perfis: quem se interessa por história do cinema e quem só quer, por exemplo, uma comédia dos anos 2000.

**Natureza.** Portfólio, sem fins comerciais, com custo zero e manutenção simples.

### Fora do escopo

- Login, contas e perfis
- Machine learning ou IA (vedado pelos termos do TMDB)
- Monetização
- Séries de TV

### Decisões tomadas

| Tema | Decisão | Motivo |
| --- | --- | --- |
| Dados | API do TMDB | Traz pôster, sinopse em português, filtros e filmes em cartaz |
| Humor | Regras com pesos, sem ML | Os termos do TMDB vetam aplicações com ML ou IA |
| Stack | Next.js + TypeScript | Um só projeto, e é o encaixe mais natural na Vercel |
| Banco | PostgreSQL no Neon | Plano gratuito e boa integração com funções serverless |
| Deploy | Vercel Hobby | Gratuito para uso pessoal e não comercial |
| Autenticação | Nenhuma | O histórico fica no navegador |
| Página inicial | Três portas em destaque e dois atalhos | Cinco opções com o mesmo peso dificultariam a escolha |
| Curadoria | Coleções, do tipo movimento ou prêmio | Novos prêmios entram só com uma lista, sem mudar o código |
| Dispositivo | Celular primeiro (390 × 844), com versão para computador (1440 × 900) | É onde o site será mais usado |
| Adaptação de tela | Um só frontend responsivo, sem fluxos separados | Cada regra ou correção é feita uma vez só |
| Acesso ao banco | Drizzle, versão estável 0.45.x, com versão fixada | Leve, próximo do SQL e com suporte ao Neon. O Prisma está no meio da troca da versão 7 para a 8 |
| Instalação | Instalável na tela inicial (manifest e ícones), sem service worker | O sorteio depende do banco, então o modo offline não teria uso |
| Identidade visual | Bilheteria: cinema de rua, com letreiro e ingressos | O tema tem função: cada opção é um ingresso |

.NET foi descartado porque só roda na Vercel via Docker, em beta. Go tem runtime próprio, também em beta, mas exigiria uma segunda linguagem. Python saiu junto com o classificador de ML.

## Fluxos de usuário

Três portas de entrada e dois atalhos levam ao mesmo resultado: 5 filmes. Escolha rápida e Pelo humor têm filtros de época e duração. Os movimentos não têm filtros, porque cada lista é pequena.

### Explorar a história

1. A pessoa escolhe “História do cinema” na página inicial.
2. Vê os movimentos como ingressos, em ordem cronológica e divididos por era, e abre um deles.
3. Na tela de detalhes, lê o contexto, aprende como reconhecer o movimento e vê os filmes essenciais.
4. Clica em “Sortear 5 filmes” na própria tela de detalhes. A lista não sorteia.

### Escolha rápida

1. A pessoa escolhe gênero, época e duração. Nenhum campo é obrigatório.
2. Clica em “Sortear 5 filmes”.

### Pelo humor

1. A pessoa responde “Como você está?”.
2. Responde “Quer manter ou mudar esse clima?”.
3. Clica em “Sortear 5 filmes”.

A segunda pergunta existe porque quem está triste pode querer chorar ou rir.

Época e duração são filtros opcionais na mesma tela e começam em “Qualquer”. A época abre um painel com “Qualquer”, “Recentes”, “Em cartaz” e as décadas de 1910 a 2020. Tocar na primeira e na última década define o período, como 1960 a 1989.

### Atalhos

Ficam logo abaixo das três portas, com menos destaque. Um clique já sorteia 5 filmes, sem perguntas.

- **Novidades:** filmes lançados nos últimos 12 meses. No resultado, a opção “Só em cartaz” restringe aos que estão em cartaz no Brasil.
- **Vencedores do Oscar:** ganhadores do Oscar de Melhor Filme, de qualquer época.

### Resultado e novo sorteio

1. Aparecem 5 pôsteres com título, ano e duração. Tocar em um abre a sinopse, a direção e o elenco. Vencedores do Oscar de Melhor Filme levam uma medalha.
2. Se nenhum agradar, “Sortear novamente” traz outros 5 com os mesmos parâmetros.
3. A pessoa também pode voltar e ajustar os filtros.

### Telas

| Tela | Conteúdo |
| --- | --- |
| Início | As três portas em destaque e os dois atalhos abaixo |
| Filtros | Uma tela curta para cada porta |
| Resultado | Lanterninha, 5 pôsteres, o pedido com a opção de mudar, painel de detalhes do filme e “Sortear novamente” |
| História do cinema | Lista de movimentos em ingressos: período, nome e filmes de exemplo |
| Pelo humor | Lanterninha, seis humores, manter ou mudar o clima, época, duração e o botão de sorteio |
| Escolha rápida | Grade de gêneros com ícones, época, duração e o botão de sorteio. “Mais” abre os 18 gêneros |
| Detalhes da coleção | Ilustração, país e período, contexto, como reconhecer, filmes essenciais e o botão de sorteio |
| Sobre | Créditos finais: autor, como os filmes são escolhidos, crédito e logo do TMDB, “Ver o código” e “Apagar sorteados” |
| Sorteando | Cinco molduras com dados animados, o pedido e “Cancelar” |
| Avisos no resultado | Faixa clara que explica um pedido ampliado ou com poucos filmes |
| Avisos em tela cheia | Lista esgotada, erro ou sem internet e página não encontrada |

## Regras de negócio

Os números marcados com (proposta) são pontos de partida e devem ser ajustados com testes.

| Código | Regra |
| --- | --- |
| RN01 | Cada sorteio devolve 5 filmes diferentes entre si. |
| RN02 | O uso não exige login nem dado pessoal. |
| RN03 | Todos os filtros são opcionais. Sem nenhum, o sorteio usa o catálogo inteiro. |
| RN04 | Filtros escolhidos se somam: gênero E época E duração. |
| RN05 | “Sortear novamente” mantém os parâmetros e exclui os filmes já sorteados. |
| RN06 | Os já sorteados ficam no navegador, até os 200 mais recentes (proposta). A pessoa não marca nada e pode apagar a lista na tela “Sobre”. Não há marcação de filme assistido, porque rever um filme é comum. |
| RN07 | Se todos os filmes do pedido já foram sorteados, o site avisa e oferece recomeçar a lista. Recomeçar libera só os filmes desse pedido. |
| RN08 | Com menos de 5 filmes possíveis, o sistema afrouxa um filtro por vez e avisa o que mudou. |
| RN09 | Ordem para afrouxar: duração (20 min a mais ou a menos), depois época (5 anos para cada lado) (proposta). |
| RN10 | Gênero, coleção e “em cartaz” nunca são afrouxados. Se ainda faltarem filmes, mostra os que houver e explica. |
| RN11 | No máximo 1 filme por diretor e 2 por década em cada sorteio (proposta). O limite de década não vale quando há filtro de época, coleção do tipo movimento ou o atalho Novidades. |
| RN12 | Se a regra de variedade impedir chegar a 5, ela cede antes dos filtros. |
| RN13 | Fora das coleções, só entram filmes com pelo menos 100 votos no TMDB (proposta). Filmes da curadoria e em cartaz são isentos. Em Novidades, o mínimo cai para 20 (proposta). |
| RN14 | Um filme pode pertencer a várias coleções, e a um movimento mesmo fora do período oficial, se a curadoria decidir. |
| RN15 | O pertencimento a uma coleção é sempre manual, nunca deduzido por data ou país. |
| RN16 | “Em cartaz” significa em cartaz no Brasil. Fica no painel de época e substitui a escolha de décadas. |
| RN17 | Humor altera a pontuação. Só elimina filmes quando a regra define duração máxima. |
| RN18 | O resultado mostra o pedido da pessoa, como “Comédia, 2000 a 2009, até 2 horas”, com atalho para mudar. No humor, mostra o humor e a direção; no movimento, o nome, o país e o período; nos atalhos, o nome da lista. Não há motivo por filme. |
| RN19 | Conteúdo adulto fica fora do catálogo. |
| RN20 | O crédito ao TMDB aparece na página “Sobre”. |
| RN21 | Novidades são filmes lançados nos últimos 12 meses (proposta). Vale a data de lançamento no Brasil; sem ela, a original. Essa janela nunca é afrouxada. |
| RN22 | A coleção do Oscar traz só os vencedores de Melhor Filme. Indicados e outras categorias ficam de fora. |
| RN23 | Os atalhos sorteiam na hora. Só Novidades tem um filtro no resultado: “Só em cartaz”. |
| RN24 | No humor, a época é opcional: qualquer, recentes ou um período contínuo de décadas. |
| RN25 | Recentes são filmes dos últimos 5 anos (proposta). É diferente de Novidades, que cobre 12 meses. |
| RN26 | A duração escolhida pela pessoa vale mais que a duração máxima definida pelo humor. |
| RN27 | Os detalhes do filme mostram os 3 primeiros nomes do elenco, na ordem do TMDB. |
| RN28 | A medalha aparece em qualquer sorteio, mas só para vencedores do Oscar de Melhor Filme. O dado vem da coleção do Oscar, com o ano da cerimônia. |
| RN29 | Filme sem pôster mostra o quepe do lanterninha e “Sem pôster”. Sem sinopse, mostra “Ainda não temos a sinopse deste filme.” Direção ou elenco ausentes não aparecem. |

Exemplo de aviso da RN08: “Não achei 5 filmes com até 90 min, então ampliei para 110 min.”

## Conteúdo inicial

### Movimentos históricos

A primeira versão tem 12 movimentos, com meta de 20 a 40 filmes em cada. As datas são aproximadas e variam entre autores. A lista ainda aguarda aprovação.

| Movimento | Período | Exemplos |
| --- | --- | --- |
| Expressionismo alemão | 1919–1927 | *O Gabinete do Dr. Caligari*, *Nosferatu* |
| Montagem soviética | 1924–1930 | *O Encouraçado Potemkin*, *Um Homem com uma Câmera* |
| Realismo poético francês | 1934–1940 | *O Atalante*, *A Regra do Jogo* |
| Faroeste clássico | 1939–1962 | *No Tempo das Diligências*, *Rastros de Ódio* |
| Film noir | 1941–1958 | *Pacto de Sangue*, *A Marca da Maldade* |
| Neorrealismo italiano | 1943–1952 | *Roma, Cidade Aberta*, *Ladrões de Bicicleta* |
| Nouvelle vague | 1958–1968 | *Os Incompreendidos*, *Acossado* |
| Cinema Novo | 1960–1972 | *Vidas Secas*, *Deus e o Diabo na Terra do Sol* |
| Nova onda tcheca | 1963–1970 | *As Pequenas Margaridas*, *Trens Estreitamente Vigiados* |
| Novo cinema alemão | 1966–1982 | *Aguirre, a Cólera dos Deuses*, *O Medo Devora a Alma* |
| Nova Hollywood | 1967–1980 | *Bonnie e Clyde*, *Taxi Driver* |
| Dogma 95 | 1995–2005 | *Festa de Família*, *Os Idiotas* |

Candidatos para depois: cinema marginal, faroeste spaghetti, cinema iraniano e a Retomada brasileira.

### Oscar de Melhor Filme

A lista é manual, com 98 vencedores até a cerimônia de 2026 e um novo por ano. Exemplos: *Casablanca*, *O Poderoso Chefão* e *Parasita*.

São cerca de 19 sorteios sem repetir, e bem menos com filtros. Incluir os indicados é o caminho para ampliar. Palma de Ouro e Urso de Ouro podem entrar depois como novas coleções.

### Humores

| Como estou | Quero manter o clima | Quero mudar o clima |
| --- | --- | --- |
| Feliz | Comédia, aventura, música | Drama, mistério |
| Triste | Drama, romance | Comédia, animação, família |
| Ansioso | Thriller, mistério | Comédia leve, animação, família |
| Entediado | Documentário, drama lento | Ação, ficção científica, crime |
| Cansado | Comédia, romance, até 100 min | Aventura, ação |
| Reflexivo | Drama, história, documentário | Comédia, aventura |

Os gêneros não distinguem “leve” de “lento”. As palavras-chave do TMDB refinam esses casos.

## Identidade visual

O site parece a bilheteria de um cinema de rua: arco de letreiro com lâmpadas no topo e opções em forma de ingresso. As telas estão no [arquivo de design](https://claude.ai/artifact/9BtvUXVj6a9NKm7dWR18Dw), nas páginas “Telas escolhidas” (celular), “Computador” e “Logo”. O nome do site é “Cinco Filmes”.

### Logo

O lanterninha azul sorri com uma claquete aberta no lugar do quepe. Cada barra tem cinco listras, uma para cada filme, e um contorno escuro envolve o desenho.

- **Com o nome:** em duas linhas ou em uma, nas cores Tinta (fundo claro) ou Creme (fundo escuro).
- **Abaixo de 64 px:** usar a versão simplificada, com três listras e rosto mais simples.
- **Fundo:** preferir creme, branco ou verde-petróleo. Em fundo quase preto, o contorno some, mas o desenho continua legível.
- **Cuidados:** não mudar as cores, não inclinar e não tirar o contorno.
- **Arquivos:** SVG, ícones do site e imagem de compartilhamento estão na pasta `logo/` do pacote de design.

### Cores

| Cor | Hex | Uso |
| --- | --- | --- |
| Verde-petróleo | #0F4650 | Fundo |
| Verde-petróleo claro | #175A66 | Raios do fundo |
| Petróleo escuro | #0B363E | Rodapé |
| Vermelho | #B31E28 | Letreiro, setas e bordas |
| Vermelho escuro | #7E121A | Interior do arco |
| Amarelo | #FFD65C | Ingressos e botão principal |
| Rosa | #F3A9B5 | Ingressos |
| Menta | #BFE6D3 | Ingressos |
| Creme | #FFF3C9 | Lâmpadas e letras do letreiro |
| Tinta | #10262B | Texto sobre cores claras |
| Azul | #8CCBE0 | Logo, rosto do humor triste e ícones de gênero |
| Laranja | #F2A154 | Só no rosto do humor reflexivo e em ícones de gênero |

### Tipografia

- **Big Shoulders Display, peso 800:** títulos e nomes, em maiúsculas, como letras de letreiro.
- **Barlow, pesos 500 e 600:** todo o resto, com no mínimo 14 px.

### Componentes

- **Arco com lâmpadas:** abre cada tela. Na de detalhes, vira uma vitrine com a ilustração do movimento.
- **Ingresso:** é sempre tocável, com cantos recortados e canhoto picotado.
- **Nome em dois tamanhos:** a palavra principal é grande; a secundária é pequena e vermelha.
- **Botão de sorteio:** ingresso amarelo fixo no rodapé, com o dado na face 5.
- **Eras:** na lista, a cor do ingresso indica a era. Cinema mudo é amarelo, era clássica é rosa, cinemas novos é menta e fim do século é amarelo.

**Lanterninha.** Personagem da tela “Pelo humor”, com quepe de funcionário de cinema. Muda de cor e expressão conforme o humor escolhido. Também apresenta os 5 filmes na tela de resultado.

### Celular e computador

As duas versões estão aprovadas e usam os mesmos dados, textos, regras e componentes. Só muda a posição das partes, por CSS. Até 1023 px de largura vale o arranjo do celular; de 1024 px em diante, o do computador.

| Tela | No celular | No computador |
| --- | --- | --- |
| História, detalhes do movimento, humor e escolha rápida | Arco no topo, escolhas abaixo | Bilheteria fixa à esquerda, pilar de lâmpadas e escolhas à direita |
| Início | Três ingressos empilhados | Três ingressos lado a lado, presos ao balcão |
| Resultado e sorteando | Três pôsteres e dois abaixo | Cinco pôsteres em uma linha, com pedido e sorteio no rodapé |
| Época, gênero, duração e detalhes do filme | Painel que sobe do rodapé | Janela no centro |
| Avisos em tela cheia | Arco no topo, botões empilhados | Fachada larga, botões lado a lado |
| Sobre | Tela de cinema estreita | Sala completa, com cortinas e fileira de poltronas |

- **Só no computador:** o ícone do gênero escolhido aparece grande no arco da Escolha rápida, e o lanterninha aparece na lista de movimentos.
- **Telas baixas:** com até 800 px de altura, o arco e os pôsteres encolhem.
- **Lista de movimentos:** usa uma coluna até 1200 px de largura e pode rolar em telas menores.
- **Início e Sobre:** são as que mais mudam e podem precisar de um trecho próprio para cada arranjo.

### Conteúdo a produzir

Cada movimento precisa de uma ilustração, um parágrafo de contexto, três traços de “como reconhecer” e dois filmes essenciais. Só o Cinema Novo está pronto, e o texto ainda precisa de revisão.

## Arquitetura

Tudo roda em um único projeto Next.js na Vercel, com o banco no Neon.

- Navegador → páginas Next.js: abre o site; guarda os filmes já sorteados no `localStorage`.
- Navegador → API de sorteio: pede 5 filmes.
- API de sorteio → PostgreSQL no Neon: lê catálogo, curadoria e pesos de humor.
- Cron da Vercel → rota de sincronização: dispara uma vez por dia.
- Rota de sincronização → API do TMDB: consulta os dados. Depois grava no PostgreSQL.

Como o sorteio nunca depende do TMDB em tempo real, uma falha lá não derruba o site. A exceção são os pôsteres, que o navegador carrega direto do servidor de imagens do TMDB.

## Documentação técnica

Banco, rotas e algoritmo abaixo são propostas de partida: nada foi implementado ainda.

### Banco de dados

| Tabela | Campos principais | Papel |
| --- | --- | --- |
| filme | tmdb\_id (PK), titulo, titulo\_original, ano, data\_lancamento, duracao\_min, sinopse, poster\_path, diretores, elenco, nota\_media, total\_votos, em\_cartaz\_br, atualizado\_em | Cache do catálogo |
| genero | id (PK, o mesmo do TMDB), nome | Lista de gêneros |
| filme\_genero | filme\_id, genero\_id | Ligação N:N |
| palavra\_chave | id (PK, o mesmo do TMDB), nome | Refina o humor |
| filme\_palavra\_chave | filme\_id, palavra\_chave\_id | Ligação N:N |
| colecao | id, slug, tipo (movimento ou premio), nome, ano\_inicio, ano\_fim, pais, era, texto, tracos (como reconhecer), ilustracao | Conteúdo da curadoria |
| filme\_colecao | filme\_id, colecao\_id, essencial, ano\_premio | Curadoria; marca os essenciais |
| humor | id, slug, nome | Lista de humores |
| humor\_peso | humor\_id, direcao (manter ou mudar), genero\_id ou palavra\_chave\_id, peso | Regras de pontuação |
| humor\_limite | humor\_id, direcao, duracao\_max | Duração máxima, como a de “cansado” |

Índices úteis: ano, data\_lancamento, duracao\_min, em\_cartaz\_br e as chaves das tabelas de ligação. A curadoria fica em arquivos versionados no repositório e é carregada no banco por um script.

### Rotas da API

| Método e rota | Função |
| --- | --- |
| POST /api/sorteio | Recebe os filtros e os já sorteados; devolve os filmes |
| GET /api/generos | Lista os gêneros |
| GET /api/colecoes | Lista as coleções; aceita filtro por tipo |
| GET /api/colecoes/\[slug\] | Contexto e filmes essenciais |
| GET /api/humores | Lista os humores |
| GET /api/cron/sincronizar | Atualiza o catálogo; exige um segredo no cabeçalho |

Corpo do sorteio, com todos os campos opcionais:

```json
{
  "colecao": null,
  "novidades": false,
  "genero": null,
  "anoDe": null,
  "anoAte": null,
  "duracaoMax": 120,
  "emCartaz": false,
  "recentes": false,
  "humor": "triste",
  "direcao": "mudar",
  "excluir": [603, 550]
}
```

Resposta:

```json
{
  "filmes": [
    {
      "tmdbId": 123,
      "titulo": "Título do filme",
      "ano": 2004,
      "duracaoMin": 98,
      "direcao": ["Nome da direção"],
      "elenco": ["Nome 1", "Nome 2", "Nome 3"],
      "sinopse": "...",
      "posterUrl": "...",
      "oscarMelhorFilme": null
    }
  ],
  "ajustes": ["Ampliamos a duração para 140 min"],
  "esgotado": false
}
```

`oscarMelhorFilme` traz o ano da cerimônia quando o filme venceu. Direção e elenco vêm da rota de créditos do TMDB (`/movie/{id}/credits`).

### Algoritmo do sorteio

1. Aplicar os filtros e remover os já sorteados.
2. Se sobrarem menos de 5, afrouxar conforme a RN09 e registrar o ajuste.
3. Pontuar: `pontos = humor + qualidade`.
4. Converter os pontos em peso: `peso = exp(pontos / T)`, com T = 2.
5. Sortear um filme por vez, sem reposição, respeitando a RN11.
6. Devolver os 5 filmes e os ajustes feitos nos filtros.

Valores iniciais: gênero indicado para o humor soma 3, palavra-chave indicada soma 2 e gênero que destoa tira 3. A qualidade vai de 0 a 2, conforme a nota média. T maior deixa o sorteio mais aleatório; T menor favorece os mais bem pontuados.

### Sincronização com o TMDB

- **Carga inicial:** script rodado na máquina local, porque não cabe no limite de 5 minutos da Vercel.
- **Todo dia:** o cron busca lançamentos, atualiza os filmes em cartaz no Brasil e um lote dos registros mais antigos.
- **Meta de renovação:** todo registro atualizado a cada 5 meses, no máximo, para respeitar o limite de cache de 6 meses do TMDB.
- **Tamanho:** gravar só os filmes que passam na RN13, para caber com folga em 1 GB.

### Frontend

- Página inicial estática, para abrir na hora mesmo com a API e o banco “dormindo”.
- Uma chamada leve à API ao abrir a página acorda os dois antes do primeiro sorteio.
- Os já sorteados ficam no `localStorage`.
- Filtros na URL, para compartilhar uma busca.

### Variáveis de ambiente

| Variável | Uso |
| --- | --- |
| TMDB\_API\_TOKEN | Acesso ao TMDB, só no servidor |
| DATABASE\_URL | Conexão com o Neon |
| CRON\_SECRET | Protege a rota de sincronização |

### Testes prioritários

- Sorteio: 5 filmes distintos, sem repetir os já sorteados
- Afrouxamento na ordem certa e com aviso
- Pontuação de cada combinação de humor e direção
- Catálogo com menos de 5 filmes possíveis
- Cliente do TMDB (`server/tmdb/`), com `fetch` simulado e respostas reais gravadas, sem rede nem token:
  - requisição com `Authorization: Bearer` e `language=pt-BR`, nunca `api_key` na URL
  - mapeamento para `Filme`: `poster_path` nulo, sem sinopse, mais de um diretor, elenco limitado a 3 e data BR do tipo 3 mais antiga (RN21)
  - 429 com espera e nova tentativa
- Rota do cron: recusa sem o segredo e escolhe os registros mais antigos para renovar
- `npm run tmdb:validar` continua como verificação manual do formato real; não roda no CI

## Restrições e riscos

Planos gratuitos e termos mudam. Os dados abaixo são de dezembro de 2026 e precisam ser conferidos antes de começar.

### Limites dos serviços

| Serviço | Limite | Efeito no projeto |
| --- | --- | --- |
| TMDB | Gratuito só para uso não comercial, com crédito | Sem anúncios nem cobrança |
| TMDB | Veta aplicações com ML ou IA | Humor só por regras |
| Vercel Hobby | Uso pessoal e não comercial | Serve para portfólio |
| Vercel Hobby | 5 minutos por execução | Sincronização em lotes pequenos |
| Vercel Hobby | Cron no máximo 1 vez por dia | “Em cartaz” atualiza uma vez por dia |
| Neon Free | 1 GB por projeto | Catálogo filtrado por votos |
| Neon Free | Pausa após 5 min sem uso | Primeiro acesso um pouco mais lento |

Conferido nas páginas oficiais em 20 de dezembro de 2026. Dos termos do TMDB, só foi possível ler trechos:

- **Cache do TMDB:** nenhum dado pode ficar guardado por mais de 6 meses. O limite aparece nos próprios termos.
- **Crédito ao TMDB:** exige o logo aprovado e a frase em inglês “This product uses the TMDB API but is not endorsed or certified by TMDB.”, em uma tela de créditos.
- **Ritmo do TMDB:** cerca de 40 requisições por segundo, sem garantia. Nosso limitador no módulo do TMDB impõe 20 por segundo (proposta). Ao receber o erro 429, esperar o `Retry-After` e tentar de novo.
- **Cota mensal da Vercel Hobby:** 4 horas de CPU ativa, 1 milhão de chamadas de função e 100 GB de transferência.
- **Imagens na Vercel:** só 5.000 transformações por mês. Os pôsteres devem vir direto do TMDB, sem a otimização de imagens do Next.js.
- **Cron da Vercel:** roda em qualquer momento da hora marcada, no fuso UTC. O recurso será substituído por Schedules; conferir a documentação ao programar.
- **Neon Free:** 100 horas de CPU (CU-hora) e 5 GB de transferência por mês. Ao passar, o banco para até o mês seguinte. Acima de 1 GB, deixa de gravar, mas não apaga nada.

### Riscos

| Risco | Resposta |
| --- | --- |
| Curadoria toma muito tempo | Lançar com 4 movimentos e crescer aos poucos |
| Filmes antigos sem sinopse em português | Escrever uma própria nos filmes da curadoria; nos demais, mostrar o aviso da RN29 |
| Cota da Vercel estourada | O recurso pode parar por 30 dias, e uma conta pausada não volta sozinha; acompanhar o uso |
| Abuso da API de sorteio | Regra de rate limiting por IP em `/api/sorteio` no firewall da Vercel, 20 por minuto (proposta), configurada no deploy. Sem contador no código; sem limite global. Reavaliar se houver abuso |
| Humor com resultados ruins | Ajustar os pesos no banco, sem mexer no código |

## Fases e retomada

### Fases

1. **MVP:** catálogo, gênero, época, duração, sorteio de 5, novo sorteio e atalho Novidades com a opção de filmes em cartaz, já publicado na Vercel.
2. **Diferencial:** movimentos históricos, humor por regras e vencedores do Oscar.
3. **Evolução:** onde assistir, mais movimentos e prêmios, indicados ao Oscar e compartilhamento da lista.

### Pontos em aberto

- [ ] Aprovar a lista de 12 movimentos e conferir a dos vencedores do Oscar
- [ ] Verificar se o domínio está livre e consultar o nome no INPI
- [ ] Desenhar as ilustrações dos outros 11 movimentos

### Como retomar em outro chat

Anexe este documento e envie:

> Quero desenvolver o projeto descrito neste documento. As decisões tomadas já estão fechadas; não as reabra sem motivo. Os limites foram conferidos em 20 de dezembro de 2026; reveja só se já tiver passado muito tempo. Resolva comigo os pontos em aberto e proponha os passos da fase 1.

## Fontes

Consultadas em trechos de busca em 19 de dezembro de 2026, sem leitura integral das páginas. Movimentos, número de vencedores do Oscar, datas e exemplos de filmes vêm de conhecimento geral e devem ser conferidos na curadoria.

- [Termos de uso da API do TMDB](https://www.themoviedb.org/api-terms-of-use): uso comercial, ML e IA
- [Perguntas frequentes do TMDB](https://developer.themoviedb.org/docs/faq): gratuidade e crédito
- [Discussão no fórum do TMDB](https://themoviedb.org/talk/663166e61283e9012a0bcef9): relato do limite de 6 meses de cache
- [Plano Hobby da Vercel](https://vercel.com/docs/plans/hobby): uso permitido, duração e cotas
- [Cron da Vercel](https://vercel.com/docs/cron-jobs/usage-and-pricing): frequência por plano
- [Runtimes da Vercel](https://vercel.com/docs/functions/runtimes): linguagens aceitas
- [Plano gratuito do Neon](https://neon.com/faqs/free-plan-limits-and-quotas): armazenamento e pausa

* [Limite de requisições do TMDB](https://developer.themoviedb.org/docs/rate-limiting): ritmo aceito e erro 429
* [Uso justo da Vercel](https://vercel.com/docs/limits/fair-use-guidelines): cotas e pausa da conta
* [Preços do Neon](https://neon.com/pricing): limites do plano gratuito
* [Drizzle e Prisma em 2026](https://makerkit.dev/blog/tutorials/drizzle-vs-prisma): comparação e versões; as versões foram conferidas no npm
