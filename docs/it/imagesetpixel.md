---
title: "ImageSetPixel"
sidebar_label: "ImageSetPixel"
---

## ImageSetPixel (Istruzione)

### Formato

**imagesetpixel** [immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [colore](./integerexpressions.md)\
**imagesetpixel** [immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### Descrizione

Imposta al *colore* indicato (vedi [Rgb](./rgb.md)) il singolo pixel in (*x*, *y*) di un'immagine in memoria. *immagine* è l'identificatore restituito da [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

Se *colore* è omesso, viene usato il colore corrente della penna (impostato da [Color](./color.md)).

Per rileggere un pixel usa [ImagePixel](./imagepixel.md).

### Esempio

    a = imagenew(50, 50, rgb(0,0,0))
    for x = 0 to 49
        imagesetpixel a, x, x, rgb(255,255,0)   # diagonale gialla
    next x
    imagedraw a, 0, 0

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
