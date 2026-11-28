---
title: "ImageTransformed"
sidebar_label: "ImageTransformed"
---

## ImageTransformed (Instruction)

### Format

**imagetransformed** [image](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md)\
**imagetransformed** [image](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md), [opacité](./floatexpressions.md)

### Description

Dessine une image en mémoire sur la sortie graphique en la déformant de façon que ses quatre coins soient placés sur les quatre points indiqués. Cela permet de déformer une image en n’importe quel quadrilatère — pour des effets de perspective, des murs en projection, etc. L’image en mémoire n’est pas modifiée.

Les coins sont donnés dans cet ordre :

1. (*x1*, *y1*) — coin supérieur gauche de l’image
2. (*x2*, *y2*) — coin supérieur droit
3. (*x3*, *y3*) — coin inférieur droit
4. (*x4*, *y4*) — coin inférieur gauche

*opacité* va de 0.0 (invisible) à 1.0 (opaque) et vaut 1.0 par défaut. Le lissage dépend de [ImageSmooth](./imagesmooth.md).

### Exemple

    a = imageload("poster.png")
    # incline l’affiche vers le lointain
    imagetransformed a, 50, 20, 250, 60, 260, 220, 40, 200

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
