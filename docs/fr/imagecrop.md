---
title: "ImageCrop"
sidebar_label: "ImageCrop"
---

## ImageCrop (Instruction)

### Format

**imagecrop** [image](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [largeur](./integerexpressions.md), [hauteur](./integerexpressions.md)

### Description

Recadre une image en mémoire sur le rectangle qui commence en (*x*, *y*), de *largeur* et *hauteur* données, en pixels. L’image elle-même est modifiée — *image* est l’identifiant retourné par [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

Pour supprimer automatiquement une bordure uniforme au lieu d’indiquer des limites précises, voir [ImageAutoCrop](./imageautocrop.md).

### Exemple

    a = imageload("photo.png")
    imagecrop a, 10, 10, 100, 100   # garde une zone de 100x100
    imagedraw a, 0, 0

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
