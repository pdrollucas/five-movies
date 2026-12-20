---
name: nova-tela
description: Implementa uma tela do Cinco Filmes a partir do pacote de design (celular e computador). Use ao pedir "faça a tela X".
argument-hint: <nome-da-tela, ex.: 5-escolha-rapida>
---

# Implementar tela: $ARGUMENTS

1. **Ler a referência** (não copie a estrutura do HTML):
   - `design/html/$ARGUMENTS.html` e `design/imagens/$ARGUMENTS.png` (celular).
   - `design/html/computador/$ARGUMENTS.html` e `design/imagens/computador/$ARGUMENTS.png` (a partir de 1024 px). Veja em `design/README.md` as telas sem versão própria.
   - Painéis e variações citados no `design/README.md` (tabela de telas).
   - `design/comportamento/*.js` correspondente, se houver.
   - Regras em `design/documentacao.md` (RN citadas pela tela).
2. **Plan mode:** liste os componentes de `src/ui/` a reaproveitar, os que faltam e os arquivos a criar. Aguarde aprovação.
3. **Implementar** uma só página responsiva. Arranjo por CSS, sem rota separada e sem detecção de aparelho. Lógica de negócio em `src/features/`, nunca no componente. Respeite os limites de linhas do CLAUDE.md.
4. **Acessibilidade:** painéis com Esc, foco preso e devolvido; nome acessível em ícones; `prefers-reduced-motion`.
5. **Verificar:** lint, typecheck, testes e build. Depois execute `/conferir-design $ARGUMENTS`.
6. Resuma o que foi criado e as divergências restantes. Não faça commit.
