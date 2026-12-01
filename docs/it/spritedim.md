---
title: "Spritedim"
sidebar_label: "Spritedim"
---

## Spritedim (Istruzione)

### Formato

**spritedim** *espressione_intera_positiva*\
**spritedim** ( *espressione_intera_positiva* )

### Descrizione

Crea in memoria i posti per gli sprite. Nel programma gli sprite si indicano con un numero di sprite da 0 a n-1.

### Esempio

    # crea uno sprite con il numero 0
    clg
    fastgraphics
    spritedim 1
    a$="Basic 256"
    Text 0,0,a$
    spriteslice 0,0,0,textwidth (a$),textheight()
    spriteshow 0

    # ruota e ingrandisce lo sprite
    for n=0 to 2*pi step .002
    clg
    spriteplace 0,150,150,n,n
    refresh
    next n

### Vedi anche

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.6n | Nuovo in questa versione |
