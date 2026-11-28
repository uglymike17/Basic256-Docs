---
title: "ImageLoad"
sidebar_label: "ImageLoad"
---

## ImageLoad (Fonction)

### Format

**imageload** ( [nom_fichier](./stringexpressions.md) )

retourne un [identifiant_image_interne](./stringexpressions.md)

### Description

Charge un fichier image en mémoire et retourne une chaîne contenant un identifiant, à utiliser avec les autres fonctions et instructions Image\*.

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
