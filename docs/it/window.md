---
title: "Window"
sidebar_label: "Window"
---

## Window (Istruzione)

### Formato

**window** [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md)\
**window** ( [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md) )\
**window**

### Descrizione

Dà alla finestra grafica le coordinate che scegli tu. [x1](./numericexpressions.md),[y1](./numericexpressions.md) diventa l'angolo in alto a sinistra dell'area di disegno e [x2](./numericexpressions.md),[y2](./numericexpressions.md) l'angolo in basso a destra. Ogni istruzione di disegno lavora poi in quelle unità invece che in pixel, quindi **window -1,-1,1,1** mette 0,0 al centro dello schermo.

**window** senza argomenti torna ai semplici pixel. È lo stato in cui parte un programma, e si comporta esattamente come se avessi scritto **window** 0, 0, [GraphWidth](./graphwidth.md), [GraphHeight](./graphheight.md).

L'ordine degli argomenti sceglie in che verso va ogni asse, perché y1 è sempre in alto e y2 sempre in basso:

|                        |                                                         |
|------------------------|---------------------------------------------------------|
| **window** -1,-1,1,1   | y cresce verso il basso, come funziona di solito lo schermo |
| **window** -1,1,1,-1   | y cresce verso l'alto, come sulla carta millimetrata |

Lo stesso vale per x, quindi **window** 1,-1,-1,1 fa andare x da destra a sinistra.

[Pixel](./pixel.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [ClickX](./clickx.md) e [ClickY](./clicky.md) rileggono nelle stesse unità, così puoi ritrovare ciò che hai disegnato.

[PenWidth](./penwidth.md) e [Font](./font.md) mantengono le loro dimensioni in pixel. Una linea non diventa più spessa, né le scritte più grandi, solo perché la finestra rende grande un'unità.

Un'immagine mantiene la sua dimensione in pixel per lo stesso motivo. [Imgload](./imgload.md), [GetSlice](./getslice.md) e [PutSlice](./putslice.md) ricevono la posizione in unità della finestra, ma l'immagine o la fetta viene dipinta alla sua dimensione reale. Usa l'argomento della scala di [Imgload](./imgload.md) per dipingere un'immagine più grande o più piccola.

La finestra appartiene a ciò su cui stai disegnando, quindi segue [SetGraph](./setgraph.md) su un'immagine e ritorno. Lo stesso **window** -1,-1,1,1 copre allo stesso modo una piccola immagine e tutta la finestra grafica.

Una finestra che non ha la stessa forma della finestra grafica deforma ciò che disegni, quindi un [Circle](./circle.md) diventa un ovale. Una finestra senza larghezza o senza altezza è un errore.

### Esempio

    graphsize 300,300
    clg
    window -1.5, 1.5, 1.5, -1.5

    color black
    line -1.5, 0, 1.5, 0
    line 0, -1.5, 0, 1.5

    color red, clear
    penwidth 2
    circle 0, 0, 1

    color blue
    penwidth 1
    for a = -1.5 to 1.5 step 0.005
       plot a, sin(a * 3) * 0.7
    next a

disegna\
![Window](@site/static/img/wiki/window.png)

Il cerchio ha raggio 1 e la curva va da -1.5 a 1.5, con 0,0 al centro e y che cresce verso l'alto. Niente nel programma ha bisogno di sapere quanti pixel è larga la finestra grafica.

### Vedi anche

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [Font](./font.md), [GetSlice](./getslice.md), [GraphSize](./graphsize.md), [Imgload](./imgload.md), [Line](./line.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Pixel](./pixel.md), [Plot](./plot.md), [Poly](./poly.md), [PutSlice](./putslice.md), [Rect](./rect.md), [SetGraph](./setgraph.md), [Stamp](./stamp.md), [Text](./text.md)

### Cronologia

|         |                                                                                                   |
|---------|---------------------------------------------------------------------------------------------------|
| 2.1.2 | Nuovo in questa versione |
| 2.3 | [Imgload](./imgload.md), [GetSlice](./getslice.md) e [PutSlice](./putslice.md) seguono la finestra |
