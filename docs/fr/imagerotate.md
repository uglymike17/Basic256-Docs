---
title: "ImageRotate"
sidebar_label: "ImageRotate"
---

## ImageRotate (Instruction)

### Format

**imagerotate** [image](./stringexpressions.md), [radians](./floatexpressions.md)

### Description

Fait pivoter une image en mémoire de *radians* (voir [Radians](./radians.md) pour convertir des degrés) ; l’image elle-même est modifiée. *image* est l’identifiant retourné par [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

L’image est agrandie autant que nécessaire pour que l’image pivotée y tienne ; les coins ainsi ajoutés sont transparents. Le choix entre une rotation lissée ou à bords nets dépend de [ImageSmooth](./imagesmooth.md).

Pour dessiner une copie pivotée sans modifier l’image en mémoire, utilisez [ImageCentered](./imagecentered.md) ou [ImageTransformed](./imagetransformed.md).

### Exemple

    a = imageload("sprite.png")
    imagerotate a, radians(45)
    imagedraw a, 100, 100

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
