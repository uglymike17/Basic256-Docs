---
title: "ImagePixel"
sidebar_label: "ImagePixel"
---

## ImagePixel (Fonction)

### Format

**imagepixel** ( [image](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md) )

retourne une [expression_entière](./integerexpressions.md)

### Description

Retourne la couleur du pixel situé en (*x*, *y*) dans une image en mémoire, sous forme d’un entier qui comprend le canal alpha (transparence). *image* est l’identifiant retourné par [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

Pour modifier un pixel, utilisez [ImageSetPixel](./imagesetpixel.md).

### Exemple

    a = imageload("photo.png")
    c = imagepixel(a, 0, 0)
    print "valeur de la couleur du pixel en haut à gauche : " + c

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
