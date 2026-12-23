# Validação do TMDB (passo 3)

Medido em 20/12/2026 com `npm run tmdb:validar` (`scripts/validar-tmdb.ts`). Precisa de `TMDB_API_TOKEN` (token de leitura da API) em `.env.local`. O script só lê e imprime; nada do TMDB é gravado.

## Autenticação

`Authorization: Bearer <token>` e `language=pt-BR`. Nunca usar `?api_key=` na URL.

## Endpoints usados

| Chamada | Para quê | Resultado |
| --- | --- | --- |
| `genre/movie/list` | Gêneros | 19 gêneros em português, com o mesmo `id` do TMDB (ex.: 18 Drama, 37 Faroeste) |
| `discover/movie?include_adult=false&vote_count.gte=100` | Catálogo (RN13, RN19) | 20.001 filmes, 1.001 páginas de 20 |
| `movie/{id}?append_to_response=credits,keywords,release_dates` | Detalhes de um filme | 1 chamada traz tudo |
| `movie/now_playing?region=BR` | Em cartaz no Brasil (RN16) | 236 filmes em 12 páginas; `dates` = janela de 11/11 a 23/12/2026 |

## Formato real e mapeamento para a tabela `filme`

| Campo da tabela | Origem no TMDB | Observação |
| --- | --- | --- |
| `tmdb_id` | `id` | |
| `titulo` / `titulo_original` | `title` / `original_title` | `title` já vem em português quando existe (ex.: "Clube da Luta") |
| `ano`, `data_lancamento` | `release_date` (`AAAA-MM-DD`) | Data BR: `release_dates.results[iso_3166_1=BR].release_dates[].release_date` (ISO com hora) |
| `duracao_min` | `runtime` | Só vem em `movie/{id}`, não no `discover` |
| `sinopse` | `overview` | |
| `poster_path` | `poster_path` | Caminho relativo; falta montar a URL do servidor de imagens |
| `diretores` | `credits.crew` com `job == "Director"` | Pode haver mais de um (Matrix tem 2) |
| `elenco` | `credits.cast[0..2]` | Já vem na ordem do TMDB (RN27) |
| `nota_media`, `total_votos` | `vote_average`, `vote_count` | |
| gêneros | `genres[]` em `movie/{id}`; `genre_ids[]` no `discover` | |
| palavras-chave | `keywords.keywords[]` (`id`, `name`) | |
| `em_cartaz_br` | `id` presente em `now_playing?region=BR` | Calculado na sincronização |

## O que o TMDB entrega e a decisão para cada caso

- **Palavras-chave vêm em inglês**, mesmo com `language=pt-BR`. Sem problema: o humor usa o `id`, não o nome (tabela `humor_peso`). Não traduzir.
- **Datas BR**: o `release_dates` traz vários tipos (3 = cinema, 4 = digital, 5 = físico). Para RN21, usar o tipo 3 mais antigo do BR; sem ele, `release_date`. Sem nenhuma data BR (ex.: *Viver*, 1952), usa a original, como a RN21 já prevê.
- **Cidade de Deus** tem duas datas BR do tipo 3 (2002 e 2004, reestreia). Pegar a menor.
- **Paginação**: o `discover` só aceita as páginas 1 a 500 (erro 400 em 501), ou seja, 10.000 itens por consulta. Com 20.001 resultados, a carga precisa dividir a consulta, por exemplo por ano (`primary_release_year`) ou faixa de data.
- **Campo extra** `softcore` no `discover`. Ignorar; `include_adult=false` já cumpre a RN19.
- **Elenco em outros alfabetos** (ex.: *Viver*: 志村喬): o TMDB só tem o nome original. Mostrar como vem.
- **Sem sinopse em português**: não apareceu nos 6 filmes da amostra. O script já consulta `en-US` quando `overview` vem vazio. Decisão atual: seguir a RN29 ("Ainda não temos a sinopse deste filme."), sem usar inglês. Reavaliar no passo 28 com um lote maior.
- **Sem pôster**: `poster_path` pode ser `null`. Cobrir com a RN29 (quepe do lanterninha).
- **Nomes dos gêneros** (passo 15): a interface usa a lista fixa de `src/app/generos.ts`, com os nomes do design ("Musical" e "Ficção" no lugar de "Música" e "Ficção científica") e sem "Cinema TV" (10770), que fica de fora dos 18. Do TMDB e do banco valem só os `id`. No passo 30, manter esses nomes em vez de trocá-los pelos do `genre/movie/list`.

## Ritmo e custo

- Rajada de 40 chamadas em paralelo: 436 ms (~90 por segundo), todas com 200, nenhum 429. O limite informado é ~40 por segundo, sem garantia.
- Para a carga, o teto de 20 chamadas por segundo e o tratamento de 429 estão no bullet "Ritmo do TMDB" de `design/documentacao.md`.
- Custo por filme: 1 chamada (`movie/{id}` com `append_to_response`). Catálogo de ~20 mil filmes, mais ~1.000 páginas de `discover` e ~12 de `now_playing`: cerca de 21 mil chamadas, ou uns 18 minutos a 20 por segundo. Cabe no script local e não cabe na Vercel (5 min), como a documentação já previa.
- Pela RN13, só entram os filmes com 100 votos ou mais, o que reduz o volume. Filmes da curadoria e em cartaz são isentos e entram por `id`.

## Para o passo 4

- `Filme` tem `titulo`, `ano`, `duracaoMin`, `direcao[]`, `elenco[3]`, `sinopse` e `posterUrl` anuláveis conforme a RN29.
- A URL do pôster vem de `https://image.tmdb.org/t/p/<tamanho>` + `poster_path`.
- Nenhuma divergência com `design/documentacao.md`.
