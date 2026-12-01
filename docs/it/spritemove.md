---
title: "Spritemove"
sidebar_label: "Spritemove"
---

## Spritemove (Istruzione)

### Formato

**spritemove** *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md)\
**spritemove** ( *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md) )\
**spritemove** *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md)\
**spritemove** ( *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md) )\
**spritemove** *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md)\
**spritemove** ( *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md) )

### Descrizione

Sposta uno sprite dalla sua posizione corrente del numero di pixel indicato. Lo sprite non si ferma al bordo dello schermo: può uscirne in parte o del tutto, quindi un programma che vuole tenerlo visibile deve controllare da sé [Spritex](./spritex.md) e [Spritey](./spritey.md). Facoltativamente lo sprite può essere ruotato o ridimensionato indicando i parametri facoltativi [espressione_rotazione](./floatexpressions.md) ed [espressione_scala](./floatexpressions.md). L'[espressione_rotazione](./floatexpressions.md) è misurata in radianti. Rotazione e scala sono relative allo stato precedente dello sprite.

### Vedi anche

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Cronologia

|          |                        |
|----------|------------------------|
| 0.9.6n | Nuovo in questa versione |
| 0.9.9.15 | Aggiunte la rotazione e la scala |
