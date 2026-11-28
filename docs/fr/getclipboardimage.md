---
title: "GetClipboardImage"
sidebar_label: "GetClipboardImage"
---

## GetClipboardImage (Fonction)

### Format

**GetClipboardImage** ( )

retourne un [identifiant_image_interne](./stringexpressions.md)

### Description

Récupère l’image contenue dans le presse-papiers du système et crée une nouvelle image en mémoire. Retourne une chaîne contenant un identifiant, à utiliser avec les autres fonctions et instructions Image\*.

### Exemple

    clg
    color blue
    rect 10,10,10,10

    a = imagecopy(0,0,100,100)
    setclipboardimage a

    clg

    b = getclipboardimage
    imagedraw b, 0,0
    imagedraw b, 100,100

### Voir Aussi

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)\
[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Historique

|         |                |
|---------|----------------|
| 2.0.0.8 | Nouveau dans la version |
