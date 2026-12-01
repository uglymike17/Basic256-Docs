---
title: "Spritedim"
sidebar_label: "Spritedim"
---

## Spritedim (Anweisung)

### Format

**spritedim** *positiver_Ganzzahl_Ausdruck*\
**spritedim** ( *positiver_Ganzzahl_Ausdruck* )

### Beschreibung

Legt Platzhalter für Sprites im Speicher an. Im Programm werden Sprites über eine Spritenummer von 0 bis n-1 angesprochen.

### Beispiel

    # legt ein Sprite mit der Nummer 0 an
    clg
    fastgraphics
    spritedim 1
    a$="Basic 256"
    Text 0,0,a$
    spriteslice 0,0,0,textwidth (a$),textheight()
    spriteshow 0

    # dreht und vergrößert das Sprite
    for n=0 to 2*pi step .002
    clg
    spriteplace 0,150,150,n,n
    refresh
    next n

### Siehe auch

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.6n | Neu in dieser Version |
