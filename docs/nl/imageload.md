---
title: "ImageLoad"
sidebar_label: "ImageLoad"
---

## ImageLoad (Functie)

### Formaat

**imageload** ( [file_name](./stringexpressions.md))

geeft [internal_image_identifier](./stringexpressions.md) terug

### Beschrijving

Laadt een afbeeldingsbestand in het geheugen en geeft een string terug met een id, die je gebruikt bij de andere Image\*-functies en -opdrachten.

### Voorbeeld

    # toont de grootte van een gekozen afbeeldingsbestand (zonder het te tonen)
    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)
    print imagewidth(a), imageheight(a)

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Geschiedenis

|      |                      |
|------|----------------------|
| 1.99 | Nieuw in deze versie |
