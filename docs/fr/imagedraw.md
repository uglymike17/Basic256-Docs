---
title: "ImageDraw"
sidebar_label: "ImageDraw"
---

## ImageDraw (Instruction)

### Format

**imagedraw** [identifiant_image_interne](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### Description

Dessine une image en mémoire dans la fenêtre de sortie graphique, à un emplacement donné.

### Exemple

    f = openfiledialog("","","Fichiers image (*.png *.jpg *.bmp)")
    a = imageload(f)

    # affiche l’image à moitié de sa taille
    imageresize a, .5
    imagedraw a,100,100

    # affiche une vignette de 128x72
    imageresize a, 128, 72
    imagedraw a, 10,10

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Historique

|      |                |
|------|----------------|
| 1.99 | Nouveau dans la version |
