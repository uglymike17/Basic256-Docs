---
title: "ImageFlip"
sidebar_label: "ImageFlip"
---

## ImageFlip (Istruzione)

### Formato

**imageflip** [immagine](./stringexpressions.md), [orizzontale](./booleanexpressions.md)\
**imageflip** [immagine](./stringexpressions.md), [orizzontale](./booleanexpressions.md), [verticale](./booleanexpressions.md)

### Descrizione

Rispecchia un'immagine in memoria, modificandola direttamente. *immagine* è l'identificatore restituito da [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

- *orizzontale* — se è vero, l'immagine viene rispecchiata da sinistra a destra.
- *verticale* — se è vero, l'immagine viene rispecchiata dall'alto in basso. Se è omesso, non viene applicato alcun ribaltamento verticale.

### Esempio

    a = imageload("arrow.png")
    imageflip a, true        # punta dall'altra parte
    imagedraw a, 0, 0

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
