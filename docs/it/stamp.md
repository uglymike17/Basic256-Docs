---
title: "Stamp"
sidebar_label: "Stamp"
---

## Stamp (Istruzione)

### Formato

**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [variabile\[](./arrays.md)\]\
**stamp** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [variabile\[](./arrays.md)\] )\
**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [variabile\[](./arrays.md)\]\
**stamp** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [variabile\[](./arrays.md)\] )\
**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md), [variabile\[](./arrays.md)\]\
**stamp** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md), [variabile\[](./arrays.md)\] )\
**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ([posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ([posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Descrizione

Disegna un poligono. I lati del poligono sono definiti dai valori memorizzati nell'array, che devono essere memorizzati come coppie x,y una dopo l'altra. La lunghezza di un array unidimensionale divisa per 2, o il numero di righe di un array bidimensionale, definisce il numero di punti.

Gli array unidimensionali e le liste devono avere almeno sei valori e un numero pari di valori. Un array bidimensionale può avere 3 o più righe ma deve avere due colonne.

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

Disegna un poligono con l'angolo in alto a sinistra (l'origine) in x, y. Facoltativamente ridimensiona il poligono secondo la scala indicata (1 = dimensione normale). Può anche, facoltativamente, ruotare il poligono di un certo angolo attorno all'origine (in senso orario, in radianti). I vertici del poligono sono definiti dai valori di un array, che devono essere memorizzati come coppie x,y una dopo l'altra. La lunghezza dell'array divisa per 2 definisce il numero di punti. Un poligono timbrato si può indicare anche con una lista di coppie x,y racchiusa tra graffe {}.

### Esempio

Entrambi i blocchi di codice qui sotto disegnano una coppia di triangoli verdi nella finestra grafica:

    clg blue
    color green
    tri = {{0, 0}, {200, 200}, {0, 200}}
    # timbra il triangolo in 100,100 (dimensione piena)
    stamp 100, 100, tri[]
    # timbra il triangolo in 350,100 (metà dimensione)
    stamp 350, 100, .5, tri[]

    clg blue
    color green
    # timbra il triangolo in 100,100 (dimensione piena)
    stamp 100, 100, {{0, 0}, {200, 200}, {0, 200}}
    # timbra il triangolo in 350,100 (metà dimensione)
    stamp 350, 100, .5, {0, 0, 200, 200, 0, 200}

Entrambi i programmi disegnano:\
![stamp.png](@site/static/img/wiki/en/stamp.png)

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Cronologia

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.4 | Nuovo in questa versione |
| 1.99.99.55 | Aggiunto il supporto per le liste bidimensionali |
| 1.99.99.72 | Le \[\] diventano obbligatorie per passare una variabile array |
