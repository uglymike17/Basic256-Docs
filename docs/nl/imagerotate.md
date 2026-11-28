---
title: "ImageRotate"
sidebar_label: "ImageRotate"
---

## ImageRotate (Opdracht)

### Formaat

**imagerotate** [afbeelding](./stringexpressions.md), [radians](./floatexpressions.md)

### Beschrijving

Draait een afbeelding in het geheugen over *radians* (met [Radians](./radians.md) reken je graden om); de afbeelding zelf wordt aangepast. *image* is het id dat [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) of [ImageCopy](./imagecopy.md) teruggaf.

De afbeelding wordt zo nodig groter gemaakt zodat de gedraaide afbeelding erin past; de nieuwe hoeken zijn doorzichtig. Of het draaien vloeiend of met scherpe randen gebeurt, stel je in met [ImageSmooth](./imagesmooth.md).

Wil je een gedraaide kopie tekenen zonder de bewaarde afbeelding te veranderen, gebruik dan [ImageCentered](./imagecentered.md) of [ImageTransformed](./imagetransformed.md).

### Voorbeeld

    a = imageload("sprite.png")
    imagerotate a, radians(45)
    imagedraw a, 100, 100

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
