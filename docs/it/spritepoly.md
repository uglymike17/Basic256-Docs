---
title: "Spritepoly"
sidebar_label: "Spritepoly"
---

## Spritepoly (Istruzione)

### Formato

**spritepoly** *numero_sprite*, [variabile\[](./arrays.md)\]\
**spritepoly** ( *numero_sprite*, [variabile\[](./arrays.md)\] )\
**spritepoly** *numero_sprite*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**spritepoly** ( *numero_sprite*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**spritepoly** *numero_sprite*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**spritepoly** ( *numero_sprite*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Descrizione

Crea uno sprite da un elenco di punti che rappresentano un poligono. I lati del poligono sono definiti dai valori memorizzati nell'array, che devono essere memorizzati come coppie x,y una dopo l'altra. La lunghezza di un array unidimensionale divisa per 2, o il numero di righe di un array bidimensionale, definisce il numero di punti.

Il poligono viene spostato automaticamente nell'angolo in alto a sinistra dello sprite, quindi non importa dove viene disegnato — le coordinate negative vanno bene. Lo sprite è grande quanto basta per contenere il poligono e lo spessore della penna ([penwidth](./penwidth.md)) con cui è disegnato, dato che metà dello spessore di una linea cade fuori dalla forma che contorna.

Gli array unidimensionali e le liste devono avere almeno sei valori e un numero pari di valori. Un array bidimensionale può avere 3 o più righe ma deve avere due colonne.

### Esempio

    # crea una freccia che gira e segue il mouse
    spritedim 1
    color darkblue, blue
    penwidth 2
    spritepoly 0, {15,0, 30,10, 25,10, 25,30, 5,30, 5,10, 0,10}

    color grey
    rect 0,0,500,500
    spriteshow 0
    s = 1
    ds = .1
    r = 0
    while true
       spriteplace 0, mousex, mousey, s, r
       r = r + .1
       if s > 5 or s < 1 then ds = ds * -1
       s = s + ds
       pause .1
    end while

### Vedi anche

[Poly](./poly.md), [Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Cronologia

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.9.70 | Nuovo in questa versione |
| 1.99.99.55 | Aggiunto il supporto per le liste bidimensionali |
| 1.99.99.72 | Le \[\] diventano obbligatorie per passare una variabile array |
| 2.1.2 | Il poligono viene ora posizionato correttamente ovunque sia disegnato, e lo sprite tiene conto dello spessore della penna |
