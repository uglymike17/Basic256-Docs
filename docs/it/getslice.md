---
title: "Getslice"
sidebar_label: "Getslice"
---

## GetSlice (Funzione)

### Formato

**getslice** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md) )\
**getslice** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md), [livello](./sliceconstants.md) )

restituisce una [lista di valori](./lists.md)

### Descrizione

Restituisce un array bidimensionale con i pixel del rettangolo definito dai parametri.

[posizione_x](./numericexpressions.md) e [posizione_y](./numericexpressions.md) sono l'angolo in alto a sinistra del rettangolo. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra, come per [Pixel](./pixel.md).

[larghezza](./numericexpressions.md) e [altezza](./numericexpressions.md) sono sempre un numero di pixel e non vengono mai cambiate da una finestra, perché sono la dimensione dell'array che ottieni. **getslice**(x, y, 10, 10) restituisce dieci pixel per dieci qualunque finestra sia impostata, così [PutSlice](./putslice.md) può rimetterli esattamente com'erano.

Il [livello](./sliceconstants.md) facoltativo indica da quale dei livelli grafici leggere i pixel. La finestra grafica è disegnata su due livelli — ciò che il programma ha dipinto con [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md) e le altre, e gli sprite che stanno sopra — e una delle [costanti di slice](./sliceconstants.md) sceglie tra i due:

|                  |                                                                            |
|------------------|----------------------------------------------------------------------------|
| **slice_all**    | Entrambi i livelli come appaiono sullo schermo. È ciò che ottieni se ometti l'argomento. |
| **slice_paint**  | Solo ciò che il programma ha dipinto, senza sprite                          |
| **slice_sprite** | Solo gli sprite, con il disegno sottostante lasciato trasparente            |

**slice_paint** segue [SetGraph](./setgraph.md), quindi legge l'immagine su cui stai disegnando. **slice_all** e **slice_sprite** leggono sempre la finestra grafica stessa, perché gli sprite appartengono allo schermo e non a un'immagine. Leggono inoltre i livelli come sono stati mostrati l'ultima volta, quindi un programma che usa [FastGraphics](./fastgraphics.md) dovrebbe fare [Refresh](./refresh.md) prima di chiedere uno dei due.

### Esempio

    clg
    color red
    plot 1,1
    color green
    plot 1,2
    color blue
    plot 2,1
    color yellow
    plot 2,2

    vals = getslice(1, 1, 2, 3)

    for rows = 0 to 2
      for cols = 0 to 1
        print "("+rows+","+cols+")="+vals[rows,cols]
      next cols
    next rows

mostra

    (0,0)=-65536
    (0,1)=-16776961
    (1,0)=-16711936
    (1,1)=-256
    (2,0)=0
    (2,1)=0

### Vedi anche

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Slice Constants](./sliceconstants.md), [SpriteSlice](./spriteslice.md), [Window](./window.md)

### Nuovo nella versione

0.9.6b

### Cronologia

|            |                                                               |
|------------|---------------------------------------------------------------|
| 0.9.6b | Nuovo in questa versione |
| 1.99.99.65 | Il valore restituito diventa un array bidimensionale di valori di pixel |
| 2.3 | L’angolo può essere indicato in unità di [Window](./window.md) |
