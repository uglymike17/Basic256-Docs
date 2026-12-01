---
title: "ImageCentered"
sidebar_label: "ImageCentered"
---

## ImageCentered (Istruzione)

### Formato

**imagecentered** [immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\
**imagecentered** [immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [scala](./floatexpressions.md)\
**imagecentered** [immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [scala](./floatexpressions.md), [radianti](./floatexpressions.md)\
**imagecentered** [immagine](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [scala](./floatexpressions.md), [radianti](./floatexpressions.md), [opacità](./floatexpressions.md)

### Descrizione

Disegna nella finestra grafica un'immagine in memoria con il centro in (*x*, *y*), facoltativamente ridimensionata, ruotata e resa in parte trasparente. A differenza di [ImageDraw](./imagedraw.md) (che posiziona con l'angolo in alto a sinistra e non modifica nulla), questa istruzione centra l'immagine sul punto — comodo per sprite, quadranti e qualunque cosa si ruoti attorno al proprio centro. L'immagine memorizzata non viene modificata.

- *scala* — fattore di dimensione (1.0 = dimensione originale). Predefinito 1.0.
- *radianti* — rotazione attorno al centro, in radianti (vedi [Radians](./radians.md)). Predefinito 0.
- *opacità* — da 0.0 (invisibile) a 1.0 (opaca). Predefinito 1.0.

La levigatura del risultato ridimensionato/ruotato segue [ImageSmooth](./imagesmooth.md).

### Esempio

    a = imageload("wheel.png")
    for angle = 0 to 350 step 10
        clg
        imagecentered a, 150, 150, 1.0, radians(angle)
        refresh
        pause 0.05
    next angle

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
