---
title: "ImageSmooth"
sidebar_label: "ImageSmooth"
---

## ImageSmooth (Istruzione)

### Formato

**imagesmooth** [attivo](./booleanexpressions.md)

### Descrizione

Attiva o disattiva la levigatura per le trasformazioni di immagine fatte in seguito. Quando *attivo* è vero, le operazioni che ridimensionano o ruotano un'immagine usano un campionamento levigato (anti-aliasing, bilineare); quando è falso, usano il veloce campionamento del vicino più prossimo, che è più rapido e mantiene netti i bordi dei pixel.

Questa sola impostazione riguarda [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageCentered](./imagecentered.md), [ImageTransformed](./imagetransformed.md) e la forma ridimensionata di [ImageDraw](./imagedraw.md). Resta in vigore finché non viene cambiata.

### Esempio

    imagesmooth false        # mantiene nitida la pixel art quando la si ingrandisce
    a = imageload("pixels.png")
    imageresize a, 4.0
    imagedraw a, 0, 0

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
