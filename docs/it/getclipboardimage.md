---
title: "Getclipboardimage"
sidebar_label: "Getclipboardimage"
---

## GetClipboardImage (Funzione)

### Formato

**GetClipboardImage** ( )

restituisce [identificatore_interno_immagine](./stringexpressions.md)

### Descrizione

Prende l'immagine presente negli appunti di sistema e crea una nuova immagine in memoria. Restituisce una stringa con un identificatore da usare con le altre funzioni e istruzioni Image\*.

### Esempio

    clg
    color blue
    rect 10,10,10,10

    a = imagecopy(0,0,100,100)
    setclipboardimage a

    clg

    b = getclipboardimage
    imagedraw b, 0,0
    imagedraw b, 100,100

### Vedi anche

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)
ImageAutoCrop, ImageCentered, [ImageCopy](./imagecopy.md), ImageCrop, [ImageDraw](./imagedraw.md), ImageFlip, [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), ImageNew, ImagePixel, [ImageResize](./imageresize.md), ImageRotate, ImageSetPixel, ImageSmooth, ImageTransformed, [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.0.0.8 | Nuovo in questa versione |
