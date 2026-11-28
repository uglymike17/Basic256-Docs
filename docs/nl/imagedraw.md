---
title: "ImageDraw"
sidebar_label: "ImageDraw"
---

## ImageDraw (Opdracht)

### Formaat

**imagedraw** [internal_image_identifier](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\

### Beschrijving

Tekent een afbeelding uit het geheugen op een bepaalde plaats in het grafische venster.

### Voorbeeld

    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)

    ## toon op halve grootte
    imageresize a, .5
    imagedraw a,100,100

    # toon een miniatuur van 127x72
    imageresize a, 128, 72
    imagedraw a, 10,10

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Geschiedenis

|      |                      |
|------|----------------------|
| 1.99 | Nieuw in deze versie |
