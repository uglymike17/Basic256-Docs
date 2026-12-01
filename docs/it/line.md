---
title: "Line"
sidebar_label: "Line"
---

## Line (Istruzione)

### Formato

**line** [posizione_x1](./integerexpressions.md), [posizione_y1](./integerexpressions.md), [posizione_x2](./integerexpressions.md), [posizione_y2](./integerexpressions.md)\
**line** ( [posizione_x1](./integerexpressions.md), [posizione_y1](./integerexpressions.md), [posizione_x2](./integerexpressions.md), [posizione_y2](./integerexpressions.md) )

### Descrizione

Disegna una linea dal punto ([posizione_x1](./integerexpressions.md), [posizione_y1](./integerexpressions.md)) al punto ([posizione_x2](./integerexpressions.md), [posizione_y2](./integerexpressions.md)) con il [colore](./color.md) corrente della penna. Lo spessore della linea si regola con l'istruzione [PenWidth](./penwidth.md).

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    clg

    color black

    line 50,50,200,200

    penwidth 5
    line 100,200,200,200

    penwidth 10
    line 100,200,50,50

disegna\
![Line](@site/static/img/wiki/line.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Cronologia

|     |     |
|-----|-----|
|     |     |
