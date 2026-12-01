---
title: "SetGraph"
sidebar_label: "SetGraph"
---

## SetGraph (Istruzione)

### Formato

**setgraph** [identificatore_interno_immagine](./stringexpressions.md)\
**setgraph** ( [identificatore_interno_immagine](./stringexpressions.md) )\
**setgraph**\
**setgraph** ( )

### Descrizione

Reindirizza tutto il disegno verso un'immagine in memoria, oppure lo rimanda alla finestra grafica.

Con un identificatore restituito da [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md), ogni istruzione di disegno che segue — [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md), [Circle](./circle.md), [Ellipse](./ellipse.md), [Arc](./arc.md), [Chord](./chord.md), [Pie](./pie.md), [Poly](./poly.md), [Text](./text.md), [Stamp](./stamp.md), [ImageDraw](./imagedraw.md) e così via — dipinge su quell'immagine invece che sullo schermo.

Senza argomento, o con una stringa vuota, il disegno torna alla finestra grafica.

Mentre il disegno è reindirizzato verso un'immagine:

- [GraphWidth](./graphwidth.md) e [GraphHeight](./graphheight.md) restituiscono le dimensioni dell'immagine, non quelle della finestra grafica.
- [Clg](./clg.md) cancella l'immagine.
- [Pixel](./pixel.md) legge dall'immagine, e [ImgSave](./imgsave.md) salva l'immagine.
- [GetSlice](./getslice.md) e [SpriteDim](./spritedim.md) prendono i pixel dall'immagine.
- [Refresh](./refresh.md) e [FastGraphics](./fastgraphics.md) non hanno effetto, dato che sullo schermo non si sta disegnando nulla.

Fare [Unload](./unload.md) dell'immagine su cui si sta disegnando rimanda automaticamente il disegno alla finestra grafica.

### Errori

Se il valore è un identificatore di immagine ma nessuna immagine del genere è caricata, viene provocato ERROR_IMAGERESOURCE e il disegno torna alla finestra grafica. Se il valore non è affatto un identificatore di immagine, viene provocato ERROR_INVALIDRESOURCE e la destinazione del disegno resta invariata. Vedi [Codici di errore](./errorcodes.md).

### Esempio

    graphsize 300,300
    clg

    color blue
    circle 50,50,50

    # copia in memoria l'angolo in alto a sinistra della finestra
    i = imagecopy(0,0,100,100)

    # disegna sulla copia, non sullo schermo
    setgraph i
    color red
    rect 0,0,20,20

    # rimanda il disegno allo schermo
    setgraph
    color green
    rect 0,150,150,150

    # mette la copia modificata sopra il quadrato verde
    imagedraw i, 0, 150
    refresh
    unload i

### Vedi anche

[Clg](./clg.md), [GraphHeight](./graphheight.md), [GraphWidth](./graphwidth.md), [ImageCopy](./imagecopy.md), [ImageDraw](./imagedraw.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImgSave](./imgsave.md), [Pixel](./pixel.md), [Unload](./unload.md)

### Disponibilità

Presente in BASIC-256 2.0 insieme alle istruzioni Image\*, ma non documentata in precedenza. Descritta qui a partire dal codice sorgente del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
