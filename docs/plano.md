# Plano de desenvolvimento

Um passo por entrega verificável, em 1 a 3 commits. Marque `[x]` ao concluir. Regras e telas: `design/README.md` e `design/documentacao.md`.

## Fundação

- [ ] 1. Projeto base: Next.js, TypeScript, lint, `.gitattributes`, `.env.example` e CI (lint, typecheck e build)
- [ ] 2. Tokens (cores e fontes), ícones do site em `app/` e `public/`, `manifest` e `metadataBase`
- [ ] 3. Tipos (`Filme`, `Pedido`, resposta da API) e filmes de exemplo tipados

## Componentes (a vitrine cresce a cada passo)

- [ ] 4. `Cabine`, `ArcoLetreiro`, `Ingresso`, `NomeDuplo`
- [ ] 5. `BotaoSorteio`, `BotaoVoltar`, `CampoFiltro`
- [ ] 6. `Painel`, `PainelEpoca`, `PainelDuracao`, `PainelGenero`
- [ ] 7. `Lanterninha`, `IconeGenero`, `MedalhaOscar`
- [ ] 8. `CartaoPoster`, `PedidoResumo`, `FaixaAviso`, `TelaAviso`, `DadosSorteando`

## Domínio (independe das telas)

- [ ] 9. Sorteio básico: filtros, RN01 a RN05 e RN11, com testes
- [ ] 10. Afrouxamento e lista esgotada: RN07 a RN10 e RN12
- [ ] 11. Humor e pontuação: RN17, RN24 a RN26 e pesos

## Telas

- [ ] 12. `1` Início
- [ ] 13. `5`, `5b`, `5c`, `5d` Escolha rápida
- [ ] 14. `4`, `4b` Pelo humor
- [ ] 15. `2` História do cinema
- [ ] 16. `3` Detalhes do movimento
- [ ] 17. `6` Seus cinco filmes
- [ ] 18. `6b` a `6d` Detalhes do filme
- [ ] 19. `6e` a `6j` Variações do resultado
- [ ] 20. `7` Sobre
- [ ] 21. `8` a `11` Sorteando, lista esgotada, erro e 404

## Integração

- [ ] 22. Schema do banco e migrações (Drizzle + Neon)
- [ ] 23. Carga da curadoria: movimentos, Oscar e humores
- [ ] 24. `server/tmdb/` com tratamento de 429
- [ ] 25. Carga inicial e sincronização diária (script local e rota do cron)
- [ ] 26. API de sorteio, trocando os exemplos por dados reais
- [ ] 27. Histórico no `localStorage` (RN06) e filtros na URL
- [ ] 28. Deploy na Vercel e proteção da `main`
