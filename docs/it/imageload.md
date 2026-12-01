---
title: "ImageLoad"
sidebar_label: "ImageLoad"
---

## ImageLoad (Funzione)

### Formato

**imageload** ( [nome_file](./stringexpressions.md))

restituisce [identificatore_interno_immagine](./stringexpressions.md)

### Descrizione

Carica in memoria un file immagine e restituisce una stringa con un identificatore da usare con le altre funzioni e istruzioni Image\*.

### Esempio

    # mostra le dimensioni di un file immagine scelto (senza visualizzarlo)
    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)
    print imagewidth(a), imageheight(a)

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Cronologia

|      |                |
|------|----------------|
| 1.99 | Nuovo in questa versione |
