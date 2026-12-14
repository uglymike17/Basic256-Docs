---
title: "Spritedim"
sidebar_label: "Spritedim"
---

## Spritedim (Оператор)

### Формат

**spritedim** *положит_целое*\
**spritedim** ( *положит_целое* )

### Описание

Создаёт в памяти места для спрайтов. В программе к спрайтам обращаются по номеру от 0 до n-1.

### Пример

    # создаёт спрайт с номером 0
    clg
    fastgraphics
    spritedim 1
    a$="Basic 256"
    Text 0,0,a$
    spriteslice 0,0,0,textwidth (a$),textheight()
    spriteshow 0

    # поворачивает и увеличивает спрайт
    for n=0 to 2*pi step .002
    clg
    spriteplace 0,150,150,n,n
    refresh
    next n

### См. также

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### История

|        |                |
|--------|----------------|
| 0.9.6n | Новое в этой версии |
