---
title: "Spritecollide"
sidebar_label: "Spritecollide"
---

## Spritecollide (Funzione)

### Formato

**spritecollide** ( *numero_sprite*, *numero_sprite* )\
**spritecollide** ( *numero_sprite*, *numero_sprite*, [esatto](./booleanexpressions.md) )

restituisce [espressione_booleana](./booleanexpressions.md)

### Descrizione

La funzione restituisce vero se i due sprite si stanno scontrando.

Senza il terzo argomento, o quando *esatto* è falso, ogni sprite viene trattato come il rettangolo della sua intera immagine, comprese le parti trasparenti. Uno sprite ridimensionato o ruotato con [Spriteplace](./spriteplace.md) o [Spritemove](./spritemove.md) viene trattato come il suo rettangolo ridimensionato e ruotato. È veloce, ma per sprite rotondi o di forma irregolare può segnalare una collisione prima che le forme visibili si tocchino.

Quando *esatto* è vero, la funzione restituisce vero solo se un pixel non trasparente di uno sprite cade su un pixel non trasparente dell'altro. È più lento, quindi un programma può controllare prima i rettangoli e fare il test esatto solo quando si sovrappongono.

Uno sprite nascosto non si scontra mai con nulla. Un numero di sprite confrontato con se stesso restituisce sempre vero.

### Esempio

    # due triangoli i cui riquadri si sovrappongono ma le cui forme non si toccano
    spritedim 2
    color red
    spritepoly 0, {0, 0, 60, 0, 0, 60}
    color blue
    spritepoly 1, {60, 0, 60, 60, 0, 60}
    spriteplace 0, 200, 250
    spriteplace 1, 250, 250
    spriteshow 0
    spriteshow 1
    print spritecollide(0, 1)
    print spritecollide(0, 1, true)
    spritemove 1, -30, -30
    print spritecollide(0, 1, true)

visualizzerà

    1
    0
    1

### Vedi anche

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.6n | Nuovo in questa versione |
