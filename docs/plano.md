# Plano de desenvolvimento

Um passo por entrega verificável, em 1 a 3 commits. Marque `[x]` ao concluir. Regras e telas: `design/README.md` e `design/documentacao.md`.

## Fundação

- [x] 1. Projeto base: Next.js, TypeScript, lint, `.gitattributes`, `.env.example` e CI (lint, typecheck e build)
- [x] 2. Tokens (cores e fontes), ícones do site em `app/` e `public/`, `manifest` e `metadataBase`
- [x] 3. Validação do TMDB: script em `scripts/` que consulta `discover`, `movie/{id}` (créditos, palavras-chave e datas de lançamento), `now_playing` no Brasil e gêneros, em português. Registrar em `docs/tmdb.md` o formato real, o que falta e o ritmo de requisições
- [x] 4. Tipos (`Filme`, `Pedido`, resposta da API) a partir da resposta real do TMDB e filmes de exemplo tipados

## Componentes (a vitrine cresce a cada passo)

- [x] 5. `Cabine`, `ArcoLetreiro`, `Ingresso`, `NomeDuplo`
- [x] 6. `BotaoSorteio`, `BotaoVoltar`, `CampoFiltro`
- [x] 7. `Painel`, `PainelEpoca`, `PainelDuracao`, `PainelGenero`
- [x] 8. `Lanterninha`, `IconeGenero`, `MedalhaOscar`
- [x] 9. `CartaoPoster`, `PedidoResumo`, `FaixaAviso`, `TelaAviso`, `DadosSorteando`

## Domínio (independe das telas)

- [ ] 10. Sorteio básico: filtros, RN01 a RN05 e RN11, com testes
- [ ] 11. Afrouxamento e lista esgotada: RN07 a RN10 e RN12
- [ ] 12. Humor e pontuação: RN17, RN24 a RN26 e pesos

## Telas

- [ ] 13. `1` Início
- [ ] 14. `5` Escolha rápida: página, grade de gêneros, campos de filtro e botão (sem painéis abertos)
- [ ] 15. `5b`, `5c`, `5d` Painéis ligados à Escolha rápida
- [ ] 16. `4`, `4b` Pelo humor
- [ ] 17. `2` História do cinema
- [ ] 18. `3` Detalhes do movimento
- [ ] 19. `6` Seus cinco filmes
- [ ] 20. `6b` a `6d` Detalhes do filme
- [ ] 21. `6e`, `6f` Avisos no resultado
- [ ] 22. `6g` a `6j` Ingresso "Seu pedido"
- [ ] 23. `7` Sobre
- [ ] 24. `8` Sorteando
- [ ] 25. `9` a `11` Lista esgotada, erro ou sem internet e 404

## Integração

- [ ] 26. Schema do banco e migrações (Drizzle + Neon)
- [ ] 27. Carga da curadoria: movimentos, Oscar e humores
- [ ] 28. `server/tmdb/` com tratamento de 429, com testes: requisição (Bearer, `language=pt-BR`, sem `api_key` na URL), mapeamento para `Filme` e 429 com espera e nova tentativa, usando `fetch` simulado e respostas reais gravadas do `tmdb:validar` (offline, sem token)
- [ ] 29. Carga inicial e sincronização diária (script local e rota do cron), com teste da rota (segredo no cabeçalho) e da seleção do lote mais antigo (meta de 5 meses)
- [ ] 30. API de sorteio, trocando os exemplos por dados reais
- [ ] 31. Histórico no `localStorage` (RN06) e filtros na URL
- [ ] 32. Deploy na Vercel, proteção da `main` e regra de rate limiting em `/api/sorteio`
