---
title: "ImageNew"
sidebar_label: "ImageNew"
---

## ImageNew (Functie)

### Formaat

**imagenew** ( [breedte](./integerexpressions.md), [hoogte](./integerexpressions.md) )\
**imagenew** ( [breedte](./integerexpressions.md), [hoogte](./integerexpressions.md), [kleur](./integerexpressions.md) )

geeft [internal_image_identifier](./stringexpressions.md) terug

### Beschrijving

Maakt een nieuwe, lege afbeelding in het geheugen met de opgegeven *width* (breedte) en *height* (hoogte), in pixels, en geeft er een string-id voor terug, dat je gebruikt bij de andere Image\*-functies en -opdrachten.

De afbeelding wordt gevuld met *color* (zie [Rgb](./rgb.md)). Laat je *color* weg, dan is ze helemaal doorzichtig: zo kan je op de afbeelding tekenen en ze later over een achtergrond stempelen zonder dat er een volle rechthoek achter zit.

Geef de afbeelding vrij met [Unload](./unload.md) als je ze niet meer nodig hebt.

### Voorbeeld

    a = imagenew(100, 100)          # doorzichtige afbeelding van 100x100
    b = imagenew(64, 64, rgb(255,0,0))  # volle rode afbeelding van 64x64
    imagedraw a, 10, 10
    imagedraw b, 120, 10

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
