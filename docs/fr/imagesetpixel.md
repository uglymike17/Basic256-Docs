---
title: "ImageSetPixel"
sidebar_label: "ImageSetPixel"
---

## ImageSetPixel (Instruction)

### Format

**imagesetpixel** [image](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [couleur](./integerexpressions.md)\
**imagesetpixel** [image](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### Description

Donne la couleur *couleur* (voir [Rgb](./rgb.md)) au pixel situé en (*x*, *y*) dans une image en mémoire. *image* est l’identifiant retourné par [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

Si *couleur* est omise, c’est la couleur courante du crayon (définie par [Color](./color.md)) qui est utilisée.

Pour lire un pixel, utilisez [ImagePixel](./imagepixel.md).

### Exemple

    a = imagenew(50, 50, rgb(0,0,0))
    for x = 0 to 49
        imagesetpixel a, x, x, rgb(255,255,0)   # diagonale jaune
    next x
    imagedraw a, 0, 0

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
