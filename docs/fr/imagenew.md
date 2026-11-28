---
title: "ImageNew"
sidebar_label: "ImageNew"
---

## ImageNew (Fonction)

### Format

**imagenew** ( [largeur](./integerexpressions.md), [hauteur](./integerexpressions.md) )\
**imagenew** ( [largeur](./integerexpressions.md), [hauteur](./integerexpressions.md), [couleur](./integerexpressions.md) )

retourne un [identifiant_image_interne](./stringexpressions.md)

### Description

Crée en mémoire une nouvelle image vide de *largeur* et *hauteur* données (en pixels) et retourne une chaîne qui l’identifie, à utiliser avec les autres fonctions et instructions Image\*.

L’image est remplie avec *couleur* (voir [Rgb](./rgb.md)). Si *couleur* est omise, l’image est entièrement transparente : vous pouvez dessiner dessus puis l’appliquer sur un fond sans qu’un rectangle plein apparaisse derrière.

Libérez l’image avec [Unload](./unload.md) quand vous n’en avez plus besoin.

### Exemple

    a = imagenew(100, 100)          # image transparente de 100x100
    b = imagenew(64, 64, rgb(255,0,0))  # image rouge unie de 64x64
    imagedraw a, 10, 10
    imagedraw b, 120, 10

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
