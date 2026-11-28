---
title: "ImageWidth"
sidebar_label: "ImageWidth"
---

## ImageWidth (Fonction)

### Format

**imagewidth** ( [identifiant_image_interne](./stringexpressions.md) )

retourne la [largeur](./integerexpressions.md)

### Description

Retourne la largeur d’une image en mémoire.

### Exemple

    # affiche la taille d’un fichier image choisi (sans l’afficher)
    f = openfiledialog("","","Fichiers image (*.png *.jpg *.bmp)")
    a = imageload(f)
    print imagewidth(a), imageheight(a)

### Voir Aussi

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Historique

|      |                |
|------|----------------|
| 1.99 | Nouveau dans la version |
