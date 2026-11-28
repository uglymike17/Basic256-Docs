---
title: "ImageAutoCrop"
sidebar_label: "ImageAutoCrop"
---

## ImageAutoCrop (Instruction)

### Format

**imageautocrop** [image](./stringexpressions.md)\
**imageautocrop** [image](./stringexpressions.md), [couleur](./integerexpressions.md)

### Description

Supprime une bordure uniforme autour d’une image en mémoire, en la réduisant au plus petit rectangle qui contient le contenu utile. L’image elle-même est modifiée — *image* est l’identifiant retourné par [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

- Sans *couleur*, ce sont les bords entièrement transparents de l’image qui sont supprimés.
- Avec une *couleur* (voir [Rgb](./rgb.md)), ce sont les bords entièrement de cette couleur qui sont supprimés.

Pour recadrer selon un rectangle précis plutôt que selon le contenu, utilisez [ImageCrop](./imagecrop.md).

### Exemple

    a = imageload("scan.png")
    imageautocrop a, rgb(255,255,255)   # supprime les marges blanches
    print imagewidth(a) + " x " + imageheight(a)

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
