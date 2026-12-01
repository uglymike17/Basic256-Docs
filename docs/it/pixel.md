---
title: "Pixel"
sidebar_label: "Pixel"
---

## Pixel (Funzione)

### Formato

**pixel** ([posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md) )

restituisce *espressione_rgb*

### Descrizione

Restituisce il colore del pixel alla coordinata [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), come lo stesso tipo di numero prodotto da [Rgb](./rgb.md), alfa compreso. Un pixel su cui non si è disegnato dall'ultimo [Clg](./clg.md), o che è stato disegnato con il colore CLEAR, è trasparente e restituisce 0. Il bianco restituisce -1.

**pixel** legge la finestra grafica, o l'immagine su cui sta disegnando [SetGraph](./setgraph.md). Vede solo ciò che è stato disegnato: gli sprite galleggiano sopra il disegno e restano esclusi (usa [GetSlice](./getslice.md) per leggere anche quelli). Un colore semitrasparente disegnato sopra qualcos'altro viene riletto come il colore risultante. Un punto fuori dalla finestra grafica dà un numero senza senso (12345), quindi tieni le coordinate al suo interno.

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra e viene letto il pixel più vicino.

### Programma di esempio

Il programma di esempio seguente mostra come usare l'AND binario e la divisione intera per estrarre i valori di rosso, verde e blu dal numero restituito da pixel.

    color red
    rect 0,0,100,100

    color rgb(100,50,150)
    rect 100,100,100,100

    color white
    rect 200,200,100,100

    while true
        c = pixel(mousex, mousey)
        r = (c & 0xff0000) \ 0x10000
        g = (c & 0xff00) \ 0x100
        b = (c & 0xff)
        print r,g,b
        pause .5
    end while

### Vedi anche

[GetSlice](./getslice.md), [ImagePixel](./imagepixel.md), [Pixel](./pixel.md), [Rgb](./rgb.md), [SetGraph](./setgraph.md), [Window](./window.md)

### Cronologia

|         |                |
|---------|----------------|
| 0.9.5m | Nuovo in questa versione |
| 2.0.0.4 | Aggiunto un esempio |
