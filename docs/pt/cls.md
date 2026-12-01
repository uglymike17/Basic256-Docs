---
title: "Cls"
sidebar_label: "Cls"
---

## Cls (Instrução)

### Formato

**cls**

### Descrição

Limpa a área de texto.

As cores e o tipo de letra são **mantidos**, como sempre acontecia numa consola, por isso um programa que definiu [TextColor](./textcolor.md), [TextBackground](./textbackground.md) ou [TextFont](./textfont.md) pode limpar o ecrã quantas vezes quiser sem ter de voltar a dizer o que pretende. Tudo volta ao normal quando um programa arranca, por isso um programa nunca pode deixar a janela ao seguinte num estado em que o texto fique invisível.

O cursor fica no canto superior esquerdo, por isso o próximo [Print](./print.md) começa aí. Numa janela fixada por [TextScreen](./textscreen.md), o ecrã é apagado e o cursor volta a 0, 0 da mesma maneira.

### Ver também

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)
