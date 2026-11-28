---
title: "ImageSetPixel"
sidebar_label: "ImageSetPixel"
---

## ImageSetPixel (Opdracht)

### Formaat

**imagesetpixel** [afbeelding](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [kleur](./integerexpressions.md)\
**imagesetpixel** [afbeelding](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### Beschrijving

Geeft de pixel op (*x*, *y*) in een afbeelding in het geheugen de kleur *color* (zie [Rgb](./rgb.md)). *image* is het id dat [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) of [ImageCopy](./imagecopy.md) teruggaf.

Laat je *color* weg, dan wordt de huidige penkleur gebruikt (die je met [Color](./color.md) instelt).

Een pixel lees je terug met [ImagePixel](./imagepixel.md).

### Voorbeeld

    a = imagenew(50, 50, rgb(0,0,0))
    for x = 0 to 49
        imagesetpixel a, x, x, rgb(255,255,0)   # gele diagonaal
    next x
    imagedraw a, 0, 0

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
