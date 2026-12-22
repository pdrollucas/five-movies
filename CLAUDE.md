# Cinco Filmes

Site gratuito, sem login, que sorteia 5 filmes (Next.js + TypeScript, Drizzle 0.45.x + Neon, Vercel). Projeto de portfólio.

## Fontes de verdade

- Regras de negócio, banco, API e algoritmo: `design/documentacao.md` (RN01 a RN29).
- Visual: `design/imagens/*.png`. Estrutura, medidas e SVGs: `design/html/` (celular) e `design/html/computador/`.
- Guia de implementação: `design/README.md`.
- Conflito: **a imagem manda no visual, a documentação manda nas regras.**
- O HTML do design é referência, não código final. Nunca copie estilos embutidos nem a estrutura.
- Filmes, anos e elenco nas telas são exemplos. Dados reais vêm do TMDB.
- Decisões da documentação estão fechadas. Não as reabra sem motivo.

## Arquitetura

```
src/
  app/              rotas finas: compõem e delegam
  ui/               componentes visuais, sem regra de negócio (desenhos, controles, paineis, estrutura)
  features/         domínio por assunto (sorteio, humor, colecoes, historico)
  server/           db (Drizzle), tmdb (única porta ao TMDB), sync
  styles/tokens.css cores e fontes do design, definidas uma única vez
docs/               mini-planos por etapa, só onde há decisão nova
```

- `features/sorteio` é domínio **puro**: sem Next, banco, rede ou `localStorage`. Recebe dados, devolve resultado.
- `ui/` não importa de `features/` nem de `server/`.
- Só `server/tmdb/` fala com o TMDB, sempre pelo servidor. O navegador só carrega os pôsteres. O sorteio lê só do banco.
- Next.js já é o backend. Não crie BFF nem camada extra.
- O Next 16 pode diferir do que você conhece: antes de usar uma API que não domina, consulte `node_modules/next/dist/docs/`.

## Padrões de código

- Arquivo com no máximo 150 linhas. Componente com no máximo 100. Função com uma responsabilidade. Um hook confere isso.
- DRY: não duplique regra, estilo nem texto. Cores e fontes só via tokens.
- ETC: escreva de modo que mudar a regra mude um só lugar.
- Ortogonalidade: módulos sem dependência escondida entre si. Dependências apontam para dentro (`app` → `features`/`ui`, nunca o contrário).
- **Sem overengineering:** nada de interface, camada, factory ou abstração sem pelo menos 2 usos reais. Três linhas parecidas valem mais que uma abstração prematura.
- Comentário só quando o porquê não é óbvio. Cite o código da regra (ex.: `// RN09`) onde ela é aplicada.

## Frontend

- **Um só frontend.** Celular até 1023 px, computador a partir de 1024 px. Mude o arranjo por CSS (grid e media queries), nunca por detecção de aparelho nem rotas separadas. Só Início e Sobre podem ter trecho próprio por arranjo.
- Entre 391 e 1023 px: arranjo do celular centralizado, largura máxima ~560 px.
- Deve funcionar de 320 a 2560 px sem cortar texto. Com até 800 px de altura, arco e pôsteres encolhem.
- `Painel` é um componente só (sobe do rodapé no celular, abre no centro no computador). Esc fecha, prende o foco e o devolve ao botão de origem.
- Animação dos dados respeita `prefers-reduced-motion`.
- Todo rosto, ícone e botão sem texto tem nome acessível. Texto com no mínimo 14 px.
- Pôsteres direto do TMDB com `unoptimized` (cota de imagens da Vercel).
- Fontes: Big Shoulders Display 800 (títulos) e Barlow 500/600, de `design/html/fontes/`.

## Dados e integrações

- Drizzle 0.45.x com versão fixada (não usar a 1.0 candidata). Driver Neon.
- Sem ML nem IA: o humor é regra com pesos (termos do TMDB).
- Crédito ao TMDB em inglês: "This product uses the TMDB API but is not endorsed or certified by TMDB."
- Cache do TMDB: nenhum registro com mais de 6 meses. Tratar 429 com espera e nova tentativa.
- Variáveis: `TMDB_API_TOKEN` (só servidor), `DATABASE_URL`, `CRON_SECRET`. O build não pode depender delas.
- Curadoria (movimentos, Oscar) fica em arquivos versionados e é carregada por script. Nunca dentro de componentes.

## Fluxo de trabalho

1. Plan mode no início de cada etapa. Ordem e andamento: `docs/plano.md` (marque `[x]` ao concluir).
2. Domínio com teste primeiro; depois a interface.
3. Tela nova: `/nova-tela`. Componente novo: `/novo-componente`. Regra nova: `/regra-negocio`.
4. Verificar: `lint`, `typecheck`, `test`, `build` e, em telas, captura em 390×844 e 1440×900 (`/conferir-design`).
5. Revisar com o agente `revisor-arquitetura` e `/simplify`.
6. Um commit pequeno por etapa. **Não faça commit sem o usuário pedir.**

## Comandos

`npm run lint`, `npm run typecheck`, `npm run build`. O `test` entra no passo 10 do plano.
