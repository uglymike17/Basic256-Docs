---
title: "Spritew"
sidebar_label: "Spritew"
---

## Spritew (Funzione)

### Formato

**spritew** ( *numero_sprite* )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce la larghezza, in pixel, di uno sprite caricato così come appare sullo schermo.

Se lo sprite è stato ridimensionato o ruotato da [Spriteplace](./spriteplace.md) o [Spritemove](./spritemove.md), è la larghezza dello sprite trasformato e non quella dell'immagine da cui è stato fatto. Uno sprite largo 40 pixel misura 120 con scala 3 e 20 con scala 0.5.

Uno sprite ruotato è largo quanto il riquadro diritto che lo racchiude una volta girato, quindi lo stesso sprite di 40 pixel misura circa 57 girato di un ottavo di giro, e di nuovo 40 a mezzo giro. Quel riquadro è ciò su cui lavora [Spritecollide](./spritecollide.md), quindi un test come **if** x > [graphwidth](./graphwidth.md) - **spritew**(n) / 2 tiene uno sprite ridimensionato o ruotato dentro la finestra grafica.

### Vedi anche

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Cronologia

|        |                                                          |
|--------|----------------------------------------------------------|
| 0.9.6n | Nuovo in questa versione |
| 2.3 | Segue la scala e la rotazione con cui lo sprite è stato posizionato |
