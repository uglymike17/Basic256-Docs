---
title: "ImageNew"
sidebar_label: "ImageNew"
---

## ImageNew (Funzione)

### Formato

**imagenew** ( [larghezza](./integerexpressions.md), [altezza](./integerexpressions.md) )\
**imagenew** ( [larghezza](./integerexpressions.md), [altezza](./integerexpressions.md), [colore](./integerexpressions.md) )

restituisce [identificatore_interno_immagine](./stringexpressions.md)

### Descrizione

Crea in memoria una nuova immagine vuota della *larghezza* e dell'*altezza* indicate (in pixel) e ne restituisce un identificatore stringa, da usare con le altre funzioni e istruzioni Image\*.

L'immagine viene riempita con *colore* (vedi [Rgb](./rgb.md)). Se *colore* è omesso, l'immagine è completamente trasparente, così puoi disegnarci sopra e poi stamparla su uno sfondo senza un rettangolo pieno dietro.

Libera l'immagine con [Unload](./unload.md) quando non ti serve più.

### Esempio

    a = imagenew(100, 100)          # immagine trasparente di 100x100
    b = imagenew(64, 64, rgb(255,0,0))  # immagine rossa piena di 64x64
    imagedraw a, 10, 10
    imagedraw b, 120, 10

### Vedi anche

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
