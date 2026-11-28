---
title: "ImageFlip"
sidebar_label: "ImageFlip"
---

## ImageFlip (Instruction)

### Format

**imageflip** [image](./stringexpressions.md), [horizontal](./booleanexpressions.md)\
**imageflip** [image](./stringexpressions.md), [horizontal](./booleanexpressions.md), [vertical](./booleanexpressions.md)

### Description

Retourne une image en mémoire en miroir ; l’image elle-même est modifiée. *image* est l’identifiant retourné par [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

- *horizontal* — si vrai, l’image est retournée de gauche à droite.
- *vertical* — si vrai, l’image est retournée de haut en bas. S’il est omis, aucun retournement vertical n’est appliqué.

### Exemple

    a = imageload("arrow.png")
    imageflip a, true        # pointe dans l’autre sens
    imagedraw a, 0, 0

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
