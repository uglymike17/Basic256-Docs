---
title: "Getclipboardimage"
sidebar_label: "Getclipboardimage"
---

## GetClipboardImage (Functie)

### Formaat

**GetClipboardImage** ( )

geeft [internal_image_identifier](./stringexpressions.md) terug

### Beschrijving

Haalt de afbeelding op die op het klembord van het systeem staat en maakt er een nieuwe afbeelding in het geheugen van. Geeft een string terug met een id, die je gebruikt bij de andere Image\*-functies en -opdrachten.

### Voorbeeld

    clg
    color blue
    rect 10,10,10,10

    a = imagecopy(0,0,100,100)
    setclipboardimage a

    clg

    b = getclipboardimage
    imagedraw b, 0,0
    imagedraw b, 100,100

### Zie ook

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)
ImageAutoCrop, ImageCentered, [ImageCopy](./imagecopy.md), ImageCrop, [ImageDraw](./imagedraw.md), ImageFlip, [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), ImageNew, ImagePixel, [ImageResize](./imageresize.md), ImageRotate, ImageSetPixel, ImageSmooth, ImageTransformed, [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 2.0.0.8 | Nieuw in deze versie |
