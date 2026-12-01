---
title: "Spriteslice"
sidebar_label: "Spriteslice"
---

## Spriteslice (Instrução)

### Formato

**spriteslice** *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md)\
**spriteslice** ( *número_do_sprite*, [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md) )

### Descrição

Copia a região retangular do ecrã cujo canto superior esquerdo está em [posição_x](./numericexpressions.md) e [posição_y](./numericexpressions.md), com a [altura](./numericexpressions.md) e a [largura](./numericexpressions.md) indicadas, e cria com ela um sprite. O sprite fica ativo e pode ser movido, mas só fica visível quando for executada a instrução Spriteshow. Recomenda-se executar o comando [Clg](./clg.md) antes de desenhar e recortar o sprite. Todos os píxeis não pintados ficam transparentes quando o sprite é desenhado no ecrã. Também se podem tornar píxeis transparentes desenhando com a cor CLEAR.

### Ver também

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.6o | Novo nesta versão |
