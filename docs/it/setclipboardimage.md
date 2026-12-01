---
title: "Setclipboardimage"
sidebar_label: "Setclipboardimage"
---

## SetClipboardImage (Istruzione)

### Formato

**SetClipboardImage** ( [identificatore_interno_immagine](./stringexpressions.md) )

### Descrizione

Copia negli appunti di sistema l'immagine in memoria.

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
