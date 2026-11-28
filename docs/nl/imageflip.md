---
title: "ImageFlip"
sidebar_label: "ImageFlip"
---

## ImageFlip (Opdracht)

### Formaat

**imageflip** [afbeelding](./stringexpressions.md), [horizontal](./booleanexpressions.md)\
**imageflip** [afbeelding](./stringexpressions.md), [horizontal](./booleanexpressions.md), [vertical](./booleanexpressions.md)

### Beschrijving

Spiegelt een afbeelding in het geheugen; de afbeelding zelf wordt aangepast. *image* is het id dat [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) of [ImageCopy](./imagecopy.md) teruggaf.

- *horizontal* — als dit waar is, wordt de afbeelding van links naar rechts gespiegeld.
- *vertical* — als dit waar is, wordt de afbeelding van boven naar onder gespiegeld. Laat je het weg, dan wordt er niet verticaal gespiegeld.

### Voorbeeld

    a = imageload("arrow.png")
    imageflip a, true        # kijk de andere kant op
    imagedraw a, 0, 0

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
