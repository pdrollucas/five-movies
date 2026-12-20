---
name: novo-componente
description: Cria um componente visual em src/ui/ a partir de design/html/componentes.html, evitando duplicação. Use ao pedir um componente novo.
argument-hint: <NomeDoComponente>
---

# Novo componente: $ARGUMENTS

1. **Procure antes de criar.** Busque em `src/ui/` algo que já cubra o caso ou que possa receber uma variante simples. Se existir, estenda em vez de duplicar.
2. **Referência:** `design/html/componentes.html` (cores, rostos, ícones, dado, seta, medalha, quepe) e as telas que o usam. Extraia medidas e SVGs; escreva componente limpo, sem estilos embutidos copiados.
3. **Regras:**
   - Em `src/ui/`, sem regra de negócio e sem importar de `features/` ou `server/`. Recebe dados por props.
   - Cores e fontes só pelos tokens de `src/styles/tokens.css`.
   - Máximo de 100 linhas. Se passar, divida em subcomponentes com sentido próprio.
   - Props mínimas. Sem opção "por precaução".
   - Acessível: nome acessível em ícones e botões sem texto, foco visível, alvo de toque adequado.
   - Responsivo por CSS, mesmo componente no celular e no computador.
4. **Vitrine:** adicione o componente à página que mostra todos (estados e variações principais).
5. Rode lint e typecheck. Não faça commit.
