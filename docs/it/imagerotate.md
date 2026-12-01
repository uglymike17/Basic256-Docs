---
title: "ImageRotate"
sidebar_label: "ImageRotate"
---

## ImageRotate (Istruzione)

### Formato

**imagerotate** [immagine](./stringexpressions.md), [radianti](./floatexpressions.md)

### Descrizione

Ruota un'immagine in memoria di *radianti* (vedi [Radians](./radians.md) per convertire dai gradi), modificandola direttamente. *immagine* è l'identificatore restituito da [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

L'immagine viene ingrandita quanto serve perché l'immagine ruotata ci stia; gli angoli che restano scoperti sono trasparenti. Se la rotazione è levigata o a bordi netti dipende da [ImageSmooth](./imagesmooth.md).

Per disegnare una copia ruotata senza modificare l'immagine memorizzata, usa [ImageCentered](./imagecentered.md) o [ImageTransformed](./imagetransformed.md).

### Esempio

    a = imageload("sprite.png")
    imagerotate a, radians(45)
    imagedraw a, 100, 100

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
