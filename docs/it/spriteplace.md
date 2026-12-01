---
title: "Spriteplace"
sidebar_label: "Spriteplace"
---

## Spriteplace (Istruzione)

### Formato

**spriteplace** *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md)\
**spriteplace** ( *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md) )\
**spriteplace** *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md)\
**spriteplace** ( *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md) )\
**spriteplace** *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md)\
**spriteplace** ( *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md) )

### Descrizione

Mette il centro di uno sprite in una posizione precisa dello schermo (x,y). Come per [Imgload](./imgload.md), la posizione di uno sprite si riferisce al centro dello sprite e non all'angolo in alto a sinistra come nella maggior parte delle altre istruzioni grafiche.\
\
Facoltativamente lo sprite può essere ruotato o ridimensionato indicando i parametri facoltativi [espressione_rotazione](./floatexpressions.md) ed [espressione_scala](./floatexpressions.md). L'[espressione_rotazione](./floatexpressions.md) è misurata in radianti.

### Esempio

Vedi [Spritedim](./spritedim.md)

### Vedi anche

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Cronologia

|          |                        |
|----------|------------------------|
| 0.9.6n | Nuovo in questa versione |
| 0.9.9.15 | Aggiunte la rotazione e la scala |
