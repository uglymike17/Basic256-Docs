---
title: "Rect"
sidebar_label: "Rect"
---

## Rect (Istruzione)

### Formato

**rect** [posizione_x](./numericexpressions.md),[posizione_y](./numericexpressions.md),[larghezza](./numericexpressions.md),[altezza](./numericexpressions.md)\
**rect** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md) )

### Descrizione

Disegna un rettangolo di [larghezza](./numericexpressions.md) x [altezza](./numericexpressions.md) pixel con i colori correnti della penna e del pennello. L'angolo in alto a sinistra si trova in [posizione_x](./numericexpressions.md),[posizione_y](./numericexpressions.md).

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    clg

    color red
    rect 50,50,150,150

    penwidth 10
    color blue, yellow
    rect 100,100,150,150

    color green, clear
    rect 10,130,280,40

disegna\
![rect.png](@site/static/img/wiki/rect.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Cronologia

|     |     |
|-----|-----|
|     |     |
