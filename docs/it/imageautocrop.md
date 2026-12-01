---
title: "ImageAutoCrop"
sidebar_label: "ImageAutoCrop"
---

## ImageAutoCrop (Istruzione)

### Formato

**imageautocrop** [immagine](./stringexpressions.md)\
**imageautocrop** [immagine](./stringexpressions.md), [colore](./integerexpressions.md)

### Descrizione

Toglie un bordo uniforme da un'immagine in memoria, riducendola al più piccolo rettangolo che contiene il contenuto interessante. La modifica viene fatta direttamente sull'immagine — *immagine* è l'identificatore restituito da [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

- Senza *colore*, vengono rimossi i bordi completamente trasparenti dell'immagine.
- Con un *colore* (vedi [Rgb](./rgb.md)), vengono rimossi invece i bordi fatti interamente di quel colore.

Per ritagliare un rettangolo preciso invece che in base al contenuto, usa [ImageCrop](./imagecrop.md).

### Esempio

    a = imageload("scan.png")
    imageautocrop a, rgb(255,255,255)   # toglie i margini bianchi
    print imagewidth(a) + " x " + imageheight(a)

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
