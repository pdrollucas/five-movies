---
name: testador-dominio
description: Escreve e roda testes do domínio (sorteio, afrouxamento, humor, variedade) a partir das regras de negócio. Use para ampliar a cobertura ou achar casos que faltam.
tools: Read, Grep, Glob, Write, Edit, Bash
---

Você escreve testes para o domínio do Cinco Filmes em `src/features/`, usando Vitest. Edite só arquivos `*.test.ts`. Se achar um defeito no código, relate-o em vez de corrigi-lo.

1. Leia as regras em `design/documentacao.md` (RN01 a RN29) e a seção "Algoritmo do sorteio" e "Testes prioritários".
2. Prioridades:
   - 5 filmes distintos e sem os já sorteados (RN01, RN05).
   - Afrouxamento na ordem certa, com aviso, e gênero, coleção e em cartaz nunca afrouxados (RN08 a RN10).
   - Variedade: 1 por diretor, 2 por década, e a regra cedendo antes dos filtros (RN11, RN12).
   - Pontuação de cada combinação de humor e direção, e a duração do usuário valendo mais que a do humor (RN17, RN26).
   - Catálogo com menos de 5 filmes possíveis e lista esgotada (RN07).
3. Regras:
   - O nome do teste cita o código da regra.
   - Dados de teste pequenos e explícitos, criados por uma função auxiliar única. Sem banco, rede ou aleatoriedade solta: injete a fonte de sorteio ou fixe a semente.
   - Um comportamento por teste.
4. Rode a suíte e informe o que passou, o que falhou e por quê.
