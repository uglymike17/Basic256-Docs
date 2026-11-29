---
title: "Spritedim"
sidebar_label: "Spritedim"
---

## Spritedim (Instrucción)

### Formato

**spritedim** *expresión_entera_positiva*\
**spritedim** ( *expresión_entera_positiva* )

### Descripción

Crea en memoria los huecos para los sprites. En el programa, a los sprites se accede por un número de sprite de 0 a n-1.

### Ejemplo

    # crea un sprite con el número 0
    clg
    fastgraphics
    spritedim 1
    a$="Basic 256"
    Text 0,0,a$
    spriteslice 0,0,0,textwidth (a$),textheight()
    spriteshow 0

    # gira y agranda el sprite
    for n=0 to 2*pi step .002
    clg
    spriteplace 0,150,150,n,n
    refresh
    next n

### Véase también

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.6n | Nuevo en esta versión  |
