---
title: "ImagePixel"
sidebar_label: "ImagePixel"
---

## ImagePixel (Functie)

### Formaat

**imagepixel** ( [afbeelding](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md) )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Geeft de kleur terug van de pixel op (*x*, *y*) in een afbeelding in het geheugen, als een geheel getal dat ook het alfakanaal (doorzichtigheid) bevat. *image* is het id dat [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) of [ImageCopy](./imagecopy.md) teruggaf.

Een pixel zet je met [ImageSetPixel](./imagesetpixel.md).

### Voorbeeld

    a = imageload("photo.png")
    c = imagepixel(a, 0, 0)
    print "kleurwaarde van de pixel linksboven: " + c

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
