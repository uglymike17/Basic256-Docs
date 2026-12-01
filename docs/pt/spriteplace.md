---
title: "Spriteplace"
sidebar_label: "Spriteplace"
---

## Spriteplace (Instrução)

### Formato

**spriteplace** *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md)\
**spriteplace** ( *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md) )\
**spriteplace** *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md)\
**spriteplace** ( *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md) )\
**spriteplace** *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md)\
**spriteplace** ( *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md) )

### Descrição

Coloca o centro de um sprite numa posição determinada do ecrã (x,y). Tal como em [Imgload](./imgload.md), a posição de um sprite é relativa ao centro do sprite, e não ao canto superior esquerdo como na maior parte das outras instruções gráficas.\
\
Opcionalmente, o sprite pode ser rodado ou ampliado, indicando os parâmetros opcionais [expressão_rotação](./floatexpressions.md) e [expressão_escala](./floatexpressions.md). A [expressão_rotação](./floatexpressions.md) é medida em radianos.

### Exemplo

Veja [Spritedim](./spritedim.md)

### Ver também

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Histórico

|          |                        |
|----------|------------------------|
| 0.9.6n | Novo nesta versão |
| 0.9.9.15 | Acrescentadas a rotação e a escala |
