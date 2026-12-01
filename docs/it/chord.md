---
title: "Chord"
sidebar_label: "Chord"
---

## Chord (Istruzione)

### Formato

**chord** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md)\
**chord** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md) )\
**chord** [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md), [raggio](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md)\
**chord** ( [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md), [raggio](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md) )

### Descrizione

Disegna un'area delimitata da un arco e dalla corda (segmento) del cerchio o dell'ellisse, all'interno di un rettangolo di contorno (definito da [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md) e [altezza](./numericexpressions.md)) oppure di un quadrato che racchiude un cerchio (definito da [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md) e [raggio](./numericexpressions.md)). Gli angoli si misurano in radianti, a partire dalla posizione delle ore 12 e in senso orario.

Come si vede nell'esempio qui sotto, chord può disegnare un cerchio o un'ellisse pieni, se l'ampiezza angolare fa il giro completo (2\*pi).

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    # chord_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # esempio dell'istruzione chord, aggiunta nella 0.9.9.25

    clg
    color black
    rect 140,50,20,150
    color blue
    chord 0,0,300,200,radians(-60), radians(120)
    chord 100,175,60,50,radians(90),radians(180)

    color green
    chord 200,200,25,75,0,pi*2

disegna\
![chord_example](@site/static/img/wiki/chord_example.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Cronologia

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25 | Nuovo in questa versione |
| 1.99.99.65 | Aggiunto il quadrato di contorno definito dal cerchio |
