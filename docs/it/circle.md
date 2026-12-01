---
title: "Circle"
sidebar_label: "Circle"
---

## Circle (Istruzione)

### Formato

**circle** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_raggio](./numericexpressions.md)\
**circle** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_raggio](./numericexpressions.md) )

### Descrizione

Disegna un cerchio con centro in x,y e raggio r, usando i colori correnti della penna e del pennello.

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    clg

    color red
    circle 125,125,80

    penwidth 5
    color orange, yellow
    circle 250,250,125

    penwidth 10
    color blue, clear
    circle 375,375,80

disegna\
![Circle](@site/static/img/wiki/circle.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)
