---
title: "ImageCentered"
sidebar_label: "ImageCentered"
---

## ImageCentered (Instruction)

### Format

**imagecentered** [image](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\
**imagecentered** [image](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [échelle](./floatexpressions.md)\
**imagecentered** [image](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [échelle](./floatexpressions.md), [radians](./floatexpressions.md)\
**imagecentered** [image](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [échelle](./floatexpressions.md), [radians](./floatexpressions.md), [opacité](./floatexpressions.md)

### Description

Dessine une image en mémoire sur la sortie graphique de façon que son centre soit en (*x*, *y*), en la redimensionnant, en la faisant pivoter et en la rendant partiellement transparente si on le souhaite. Contrairement à [ImageDraw](./imagedraw.md) (qui place l’image par son coin supérieur gauche et ne la modifie pas), cette instruction centre l’image sur le point — pratique pour les sprites, les cadrans et tout ce que l’on fait tourner autour de son milieu. L’image en mémoire n’est pas modifiée.

- *échelle* — facteur de taille (1.0 = taille d’origine). Vaut 1.0 par défaut.
- *radians* — rotation autour du centre, en radians (voir [Radians](./radians.md)). Vaut 0 par défaut.
- *opacité* — de 0.0 (invisible) à 1.0 (opaque). Vaut 1.0 par défaut.

Le lissage du résultat redimensionné ou pivoté dépend de [ImageSmooth](./imagesmooth.md).

### Exemple

    a = imageload("wheel.png")
    for angle = 0 to 350 step 10
        clg
        imagecentered a, 150, 150, 1.0, radians(angle)
        refresh
        pause 0.05
    next angle

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
