---
name: regra-negocio
description: Implementa uma ou mais regras de negócio (RNxx) do domínio com teste primeiro. Use para sorteio, afrouxamento, humor, variedade e similares.
argument-hint: <RN08 ou RN08-RN12>
---

# Regra(s): $ARGUMENTS

1. **Ler** a(s) regra(s) em `design/documentacao.md` e o algoritmo do sorteio. Se a regra tiver número "(proposta)", mantenha-o como constante nomeada e fácil de ajustar.
2. **Local:** `src/features/<assunto>/`. Domínio puro: sem Next, banco, rede ou `localStorage`. Recebe dados, devolve resultado.
3. **Teste primeiro (Vitest):**
   - O nome do teste cita o código (ex.: `RN08: afrouxa a duração antes da época`).
   - Cubra o caso normal, os limites e o caso de falta de filmes.
   - Veja o teste falhar, depois implemente o mínimo para passar.
4. **Implementar** com funções pequenas, uma responsabilidade cada. Sem classes, interfaces ou camadas que não tenham dois usos reais.
5. Rode lint, typecheck e testes. Informe quais regras ficaram cobertas e quais ainda dependem de outra. Não faça commit.
