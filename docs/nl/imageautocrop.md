---
title: "ImageAutoCrop"
sidebar_label: "ImageAutoCrop"
---

## ImageAutoCrop (Opdracht)

### Formaat

**imageautocrop** [afbeelding](./stringexpressions.md)\
**imageautocrop** [afbeelding](./stringexpressions.md), [kleur](./integerexpressions.md)

### Beschrijving

Snijdt een gelijkmatige rand weg van een afbeelding in het geheugen, zodat ze krimpt tot de kleinste rechthoek waarin de interessante inhoud past. De afbeelding zelf wordt aangepast — *image* is het id dat [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) of [ImageCopy](./imagecopy.md) teruggaf.

- Zonder *color* worden de helemaal doorzichtige randen van de afbeelding weggehaald.
- Met een *color* (zie [Rgb](./rgb.md)) worden in plaats daarvan de randen weggehaald die helemaal uit die kleur bestaan.

Wil je bijsnijden tot een precieze rechthoek in plaats van op inhoud, gebruik dan [ImageCrop](./imagecrop.md).

### Voorbeeld

    a = imageload("scan.png")
    imageautocrop a, rgb(255,255,255)   # snijd de witte marges weg
    print imagewidth(a) + " x " + imageheight(a)

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
