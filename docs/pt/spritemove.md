---
title: "Spritemove"
sidebar_label: "Spritemove"
---

## Spritemove (Instrução)

### Formato

**spritemove** *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md)\
**spritemove** ( *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md) )\
**spritemove** *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md)\
**spritemove** ( *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md) )\
**spritemove** *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md)\
**spritemove** ( *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md) )

### Descrição

Move um sprite, a partir da posição atual, o número de píxeis indicado. O sprite não para na borda do ecrã: pode sair parcial ou totalmente do ecrã, por isso um programa que o queira manter visível tem de verificar ele próprio [Spritex](./spritex.md) e [Spritey](./spritey.md). Opcionalmente, o sprite pode ser rodado ou ampliado, indicando os parâmetros opcionais [expressão_rotação](./floatexpressions.md) e [expressão_escala](./floatexpressions.md). A [expressão_rotação](./floatexpressions.md) é medida em radianos. A rotação e a escala são relativas ao estado anterior do sprite.

### Ver também

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Histórico

|          |                        |
|----------|------------------------|
| 0.9.6n | Novo nesta versão |
| 0.9.9.15 | Acrescentadas a rotação e a escala |
