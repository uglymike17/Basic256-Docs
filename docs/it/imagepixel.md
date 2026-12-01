---
title: "ImagePixel"
sidebar_label: "ImagePixel"
---

## ImagePixel (Funzione)

### Formato

**imagepixel** ( [immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce il colore del pixel in (*x*, *y*) di un'immagine in memoria, come intero che include il canale alfa (trasparenza). *immagine* è l'identificatore restituito da [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

Per impostare un pixel usa [ImageSetPixel](./imagesetpixel.md).

### Esempio

    a = imageload("photo.png")
    c = imagepixel(a, 0, 0)
    print "top-left pixel color value: " + c

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
