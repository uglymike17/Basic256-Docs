---
title: "ImageSmooth"
sidebar_label: "ImageSmooth"
---

## ImageSmooth (Instruction)

### Format

**imagesmooth** [actif](./booleanexpressions.md)

### Description

Active ou désactive le lissage pour les transformations d’images effectuées ensuite. Quand *actif* est vrai, les opérations qui redimensionnent ou font pivoter une image utilisent un échantillonnage lissé (anticrénelé, bilinéaire) ; quand il est faux, elles utilisent l’échantillonnage rapide au plus proche voisin, plus rapide et qui conserve des bords de pixels nets.

Ce réglage unique s’applique à [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageCentered](./imagecentered.md), [ImageTransformed](./imagetransformed.md) et à la forme redimensionnée de [ImageDraw](./imagedraw.md). Il reste en vigueur jusqu’à ce qu’il soit modifié.

### Exemple

    imagesmooth false        # garde le pixel art net lors du redimensionnement
    a = imageload("pixels.png")
    imageresize a, 4.0
    imagedraw a, 0, 0

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
