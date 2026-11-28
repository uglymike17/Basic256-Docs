---
title: "ImageResize"
sidebar_label: "ImageResize"
---

## ImageResize (Opdracht)

### Formaat

**imageresize** [internal_image_identifier](./stringexpressions.md), [schaal](./floatexpressions.md)\
**imageresize** [internal_image_identifier](./stringexpressions.md), [breedte](./integerexpressions.md), [hoogte](./integerexpressions.md)\

### Beschrijving

Verandert de grootte van een afbeelding in het geheugen.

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
