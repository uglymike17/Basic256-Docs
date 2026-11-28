---
title: "ImageSmooth"
sidebar_label: "ImageSmooth"
---

## ImageSmooth (Opdracht)

### Formaat

**imagesmooth** [aan](./booleanexpressions.md)

### Beschrijving

Zet het vloeiend maken aan of uit voor de bewerkingen op afbeeldingen die daarna komen. Is *on* waar, dan gebruiken het schalen en draaien vloeiende (anti-aliased, bilineaire) bemonstering; is het onwaar, dan gebruiken ze de snelle 'dichtstbijzijnde buur'-methode, die sneller is en de scherpe pixelranden houdt.

Deze ene instelling geldt voor [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageCentered](./imagecentered.md), [ImageTransformed](./imagetransformed.md) en de geschaalde vorm van [ImageDraw](./imagedraw.md). Ze blijft gelden tot je ze weer verandert.

### Voorbeeld

    imagesmooth false        # houd pixelkunst scherp bij het schalen
    a = imageload("pixels.png")
    imageresize a, 4.0
    imagedraw a, 0, 0

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
