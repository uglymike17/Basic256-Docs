---
title: "Graphsize"
sidebar_label: "Graphsize"
---

## Graphsize (Istruzione)

### Formato

**graphsize** [larghezza_grafica](./integerexpressions.md), [altezza_grafica](./integerexpressions.md)\
**graphsize** ( [larghezza_grafica](./integerexpressions.md), [altezza_grafica](./integerexpressions.md) )\
**graphsize** [larghezza_grafica](./integerexpressions.md), [altezza_grafica](./integerexpressions.md), [scala](./floatexpressions.md)\
**graphsize** ( [larghezza_grafica](./integerexpressions.md), [altezza_grafica](./integerexpressions.md), [scala](./floatexpressions.md) )

### Descrizione

Cambia le dimensioni della finestra grafica e ridisegna l'applicazione BASIC256.

larghezza_grafica e altezza_grafica impostano le dimensioni dell'area di disegno in pixel. Se una delle due è zero o negativa, viene usata la dimensione predefinita di 500 per 500.

La scala facoltativa ingrandisce il modo in cui l'area di disegno viene mostrata sullo schermo, senza cambiarne le dimensioni. Con graphsize 200, 150, 3 il programma disegna ancora su un'area di 200 per 150, quindi [Graphwidth](./graphwidth.md) restituisce 200 e il punto 199, 149 è ancora l'angolo in basso a destra, ma la finestra è di 600 per 450 e ogni pixel appare come un blocco di 3 per 3. Anche le funzioni del mouse ([Mousex](./mousex.md), [Mousey](./mousey.md), [Clickx](./clickx.md), [Clicky](./clicky.md)) riportano posizioni sull'area di 200 per 150, quindi un programma non deve mai dividere per la scala. Sono ammesse le frazioni: 1.5 mostra l'area una volta e mezza più grande e 0.5 la mostra a metà dimensione. Omettere la scala equivale a una scala di 1. La scala non può essere zero.

Una scala negativa capovolge l'immagine (ruotata di 180 gradi) oltre a ingrandirla del valore del numero, quindi -1 mostra l'immagine ruotata alle sue dimensioni normali. Le coordinate di disegno e le posizioni del mouse non cambiano.

La scala si combina con lo Zoom finestra grafica scelto nel menu Visualizza: una scala di 2 vista con uno zoom di 2:1 appare quattro volte più grande. Un programma può impostare la scala, ma non può leggere né cambiare lo zoom scelto dall'utente.

### Esempio

Una piccola tela mostrata in grande, per la pixel art a pixel grossi:

    graphsize 32, 32, 12
    clg white
    color red
    rect 8, 8, 16, 16
    color black
    plot 12, 13
    plot 19, 13
    line 12, 20, 19, 20
    print graphwidth + " x " + graphheight

visualizza\
32 x 32\
e mostra il disegno di 32 per 32 in una finestra di 384 per 384 (con lo zoom 1:1 del menu Visualizza).

Le posizioni del mouse restano sull'area di disegno, qualunque sia la scala:

    graphsize 100, 100, 4
    clg
    color blue
    while true
        if clickb then
            circle clickx, clicky, 3
            print clickx + ", " + clicky
            clickclear
        end if
    end while

Un clic al centro della finestra di 400 per 400 visualizza 50, 50.

Una scala negativa mostra lo stesso disegno ruotato:

    graphsize 200, 100, -2
    clg
    color green
    text 10, 10, "Upside down"

### Vedi anche

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphheight](./graphheight.md), [Graphsize](./graphsize.md), [Graphwidth](./graphwidth.md), [Mousex](./mousex.md), [Mousey](./mousey.md), [Refresh](./refresh.md)

### Cronologia

|       |                |
|-------|----------------|
| 0.9.3 | Nuovo in questa versione |
