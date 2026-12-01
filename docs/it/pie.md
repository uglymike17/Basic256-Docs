---
title: "Pie"
sidebar_label: "Pie"
---

## Pie (Istruzione)

### Formato

**pie** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md)\
**pie** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md) )\
**pie** [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md), [raggio](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md)\
**pie** ( [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md), [raggio](./numericexpressions.md), [angolo_iniziale](./numericexpressions.md), [ampiezza_angolo](./numericexpressions.md) )

### Descrizione

Disegna una fetta a forma di spicchio di torta all'interno di un rettangolo di contorno (definito da [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md) e [altezza](./numericexpressions.md)) oppure di un quadrato che racchiude un cerchio (definito da [posizione_x_centro](./numericexpressions.md), [posizione_y_centro](./numericexpressions.md) e [raggio](./numericexpressions.md)). Gli angoli si misurano in radianti, a partire dalla posizione delle ore 12 e in senso orario.

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

### Esempio

    # pie_chart.kbs
    # 2012-12-29 j.m.reneau
    #
    # esempio dell'istruzione pie, aggiunta nella 0.9.9.25

    dim data(5)
    data = {1,3,5,7,10}
    dim colors(5)
    colors = {red,blue,green,yellow,cyan}
    total = 0
    for n = 0 to data[?]-1
       total += data[n]
    next n

    clg
    font "Arial", 20,100
    startangle = 0
    for n = 0 to data[?]-1
       # calcola l'ampiezza dello spicchio in radianti
       slicesize = 2*pi*data[n]/total
       color colors[n]
       pie 50,50,200,200,startangle,slicesize
       # scrive il numero del valore fuori dalla torta
       text 140+sin(startangle+slicesize*.5)*120, 140-cos(startangle+slicesize*.5)*120, data[n]
       startangle += slicesize
    next n

disegna\
![Pie_Chart](@site/static/img/wiki/pie_chart.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Cronologia

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25 | Nuovo in questa versione |
| 1.99.99.65 | Aggiunto il quadrato di contorno definito dal cerchio |
