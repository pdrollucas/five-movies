---
name: conferir-design
description: Compara a tela implementada com as imagens do design em 390x844 e 1440x900 e corrige as diferenças. Use ao terminar uma tela.
argument-hint: <nome-da-tela, ex.: 5-escolha-rapida>
---

# Conferir design: $ARGUMENTS

1. Suba o app (`/run`) e abra a tela no navegador.
2. Capture em **390 × 844** e em **1440 × 900**.
3. Compare com `design/imagens/$ARGUMENTS.png` e `design/imagens/computador/$ARGUMENTS.png`. A imagem manda no visual.
4. Delegue ao agente `fiel-ao-design` para listar as divergências de layout, cor, fonte, espaçamento e estados. Confira também 320 px, 800 px de altura e uma largura entre 391 e 1023 px (sem texto cortado).
5. Corrija o que for divergência real, reaproveitando os tokens. Não ajuste a imagem nem a referência.
6. Repita a captura até ficar igual. Relate o que sobrou e por quê.
