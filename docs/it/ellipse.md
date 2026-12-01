---
title: "Ellipse"
sidebar_label: "Ellipse"
---

## Ellipse (Istruzione)

### Formato

**ellipse** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md)\
**ellipse** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md) )

### Descrizione

Disegna un'ellisse con i colori correnti della penna e del pennello. L'ellisse riempie il rettangolo di [larghezza](./numericexpressions.md) x [altezza](./numericexpressions.md) pixel il cui angolo in alto a sinistra è in [posizione_x](./numericexpressions.md),[posizione_y](./numericexpressions.md) — lo stesso rettangolo di contorno che disegnerebbe [Rect](./rect.md).

Il contorno è disegnato con il colore e lo spessore correnti della penna (vedi [PenWidth](./penwidth.md)) e l'interno è riempito con il colore corrente del pennello (vedi [Color](./color.md)). Usa un pennello di colore CLEAR per disegnare un'ellisse non riempita.

Quando [larghezza](./numericexpressions.md) e [altezza](./numericexpressions.md) sono uguali il risultato è un cerchio. Nota che [Circle](./circle.md) si posiziona con il centro e il raggio, mentre **ellipse** si posiziona con l'angolo in alto a sinistra di un rettangolo di contorno.

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    clg

    color red
    ellipse 75,75,150,75

    penwidth 5
    color orange, yellow
    ellipse 120,120,200,100

    penwidth 10
    color blue, clear
    ellipse 200,200,120,60

disegna\
![Ellipse](@site/static/img/wiki/ellipse.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Disponibilità

Presente in BASIC-256 ma non documentata in precedenza. Descritta qui a partire dal codice sorgente del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
