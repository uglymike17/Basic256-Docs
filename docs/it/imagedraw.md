---
title: "ImageDraw"
sidebar_label: "ImageDraw"
---

## ImageDraw (Istruzione)

### Formato

**imagedraw** [identificatore_interno_immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\

### Descrizione

Disegna un'immagine in memoria nella finestra grafica, in una posizione precisa.

### Esempio

    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)

    ## mostra a metà dimensione
    imageresize a, .5
    imagedraw a,100,100

    # mostra una miniatura di 127x72
    imageresize a, 128, 72
    imagedraw a, 10,10

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Cronologia

|      |                |
|------|----------------|
| 1.99 | Nuovo in questa versione |
