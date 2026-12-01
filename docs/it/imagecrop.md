---
title: "ImageCrop"
sidebar_label: "ImageCrop"
---

## ImageCrop (Istruzione)

### Formato

**imagecrop** [immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [larghezza](./integerexpressions.md), [altezza](./integerexpressions.md)

### Descrizione

Ritaglia un'immagine in memoria al rettangolo che parte da (*x*, *y*) con la *larghezza* e l'*altezza* indicate, in pixel. La modifica viene fatta direttamente sull'immagine — *immagine* è l'identificatore restituito da [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

Per togliere automaticamente un bordo uniforme invece di indicare limiti precisi, vedi [ImageAutoCrop](./imageautocrop.md).

### Esempio

    a = imageload("photo.png")
    imagecrop a, 10, 10, 100, 100   # tiene una regione di 100x100
    imagedraw a, 0, 0

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
