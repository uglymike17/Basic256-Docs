---
title: "Arc"
sidebar_label: "Arc"
---

## Arc (Istruzione)

### Formato

**arc** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md)\
**arc** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md) )\
**arc** [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md), [raggio](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md)\
**arc** ( [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md), [raggio](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md) )

### Descrizione

Disegna un arco (una parte di cerchio o di ellisse) all'interno di un rettangolo di contorno (definito da [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md) e [altezza](./numericexpressions.md)) oppure di un quadrato che racchiude un cerchio (definito da [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md) e [raggio](./numericexpressions.md)). Gli angoli si misurano in radianti, a partire dalla posizione delle ore 12 e in senso orario.

Arc può anche disegnare un cerchio o un'ellisse non riempiti, se l'ampiezza angolare fa il giro completo (2\*pi).

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    # arc_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # esempio dell'istruzione arc, aggiunta nella 0.9.9.25

    clg
    color black
    for t = 1 to 100 step 3
       arc 150-t,150-t,t*2,t*2,0,pi*2*t/100
    next t

disegna\
![arc_example](@site/static/img/wiki/arc_example.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Cronologia

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25 | Nuovo in questa versione |
| 1.99.99.65 | Aggiunto il quadrato di contorno definito dal cerchio |
