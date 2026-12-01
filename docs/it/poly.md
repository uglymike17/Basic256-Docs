---
title: "Poly"
sidebar_label: "Poly"
---

## Poly (Istruzione)

### Formato

**poly** [variabile\[](./arrays.md)\]\
**poly** ( [variabile\[](./arrays.md)\] )\
**poly** [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**poly** [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)

### Descrizione

Disegna un poligono. I lati del poligono sono definiti dai valori memorizzati nell'array, che devono essere memorizzati come coppie x,y una dopo l'altra. La lunghezza di un array unidimensionale divisa per 2, o il numero di righe di un array bidimensionale, definisce il numero di punti.

Gli array unidimensionali e le liste devono avere almeno sei valori e un numero pari di valori. Un array bidimensionale può avere 3 o più righe ma deve avere due colonne.

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    # con un array
    clg blue
    color green
    dim tri = {100, 100, 400, 400, 100, 400}
    poly tri[]

    # con una lista
    clg blue
    color green
    poly {{100, 100}, {400, 400}, {100, 400}}

Entrambi i programmi usano l'istruzione poly per disegnare quanto segue:\
![poly.png](@site/static/img/wiki/en/poly.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Cronologia

|  |  |
|----|----|
| 0.9.4 | Il numero di punti nell’argomento array è stato tolto dall’istruzione poly |
| 1.99.99.55 | Aggiunto il supporto per le liste bidimensionali |
| 1.99.99.72 | Le \[\] diventano obbligatorie per passare una variabile array |
