---
title: "Putslice"
sidebar_label: "Putslice"
---

## PutSlice (Istruzione)

### Formato

**putslice** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [variabile\[](./arrays.md)\]\
**putslice** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [variabile\[](./arrays.md)\] )\
**putslice** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**putslice** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

### Descrizione

Mette sullo schermo la grafica memorizzata nell'array della fetta (slice), in x,y, che è l'angolo in alto a sinistra del punto in cui viene dipinta.

Le coordinate sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra, come per [Pixel](./pixel.md).

La fetta in sé è sempre larga e alta un certo numero di pixel. Una finestra ne posiziona l'angolo ma non la rende più grande o più piccola, quindi **putslice** x, y, [getslice](./getslice.md)(x, y, w, h) rimette ogni pixel esattamente dov'era, con o senza una finestra impostata.

### Vedi anche

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Window](./window.md)

### Cronologia

|  |  |
|----|----|
| 0.9.6b | Nuovo in questa versione |
| 1.99.99.65 | Da stringa di dati diventa un array bidimensionale. Rimossa l’opzione del colore di trasparenza. |
| 1.99.99.72 | Le \[\] diventano obbligatorie per passare una variabile array |
| 2.3 | L’angolo può essere indicato in unità di [Window](./window.md) |
