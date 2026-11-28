---
title: "ImageCrop"
sidebar_label: "ImageCrop"
---

## ImageCrop (Opdracht)

### Formaat

**imagecrop** [afbeelding](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [breedte](./integerexpressions.md), [hoogte](./integerexpressions.md)

### Beschrijving

Snijdt een afbeelding in het geheugen bij tot de rechthoek die begint op (*x*, *y*) met de opgegeven *width* (breedte) en *height* (hoogte), in pixels. De afbeelding zelf wordt aangepast — *image* is het id dat [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) of [ImageCopy](./imagecopy.md) teruggaf.

Wil je een gelijkmatige rand automatisch wegsnijden in plaats van de grenzen precies op te geven, kijk dan bij [ImageAutoCrop](./imageautocrop.md).

### Voorbeeld

    a = imageload("photo.png")
    imagecrop a, 10, 10, 100, 100   # houd een stuk van 100x100 over
    imagedraw a, 0, 0

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
