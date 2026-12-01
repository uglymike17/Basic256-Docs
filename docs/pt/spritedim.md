---
title: "Spritedim"
sidebar_label: "Spritedim"
---

## Spritedim (Instrução)

### Formato

**spritedim** *expressão_inteira_positiva*\
**spritedim** ( *expressão_inteira_positiva* )

### Descrição

Cria lugares para sprites na memória. Os sprites são referidos no programa por um número de sprite de 0 a n-1.

### Exemplo

    # cria um sprite com o número 0
    clg
    fastgraphics
    spritedim 1
    a$="Basic 256"
    Text 0,0,a$
    spriteslice 0,0,0,textwidth (a$),textheight()
    spriteshow 0

    # roda e aumenta o sprite
    for n=0 to 2*pi step .002
    clg
    spriteplace 0,150,150,n,n
    refresh
    next n

### Ver também

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.6n | Novo nesta versão |
