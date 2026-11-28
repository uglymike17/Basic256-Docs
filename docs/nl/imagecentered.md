---
title: "ImageCentered"
sidebar_label: "ImageCentered"
---

## ImageCentered (Opdracht)

### Formaat

**imagecentered** [afbeelding](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\
**imagecentered** [afbeelding](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [schaal](./floatexpressions.md)\
**imagecentered** [afbeelding](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [schaal](./floatexpressions.md), [radians](./floatexpressions.md)\
**imagecentered** [afbeelding](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [schaal](./floatexpressions.md), [radians](./floatexpressions.md), [doorzichtigheid](./floatexpressions.md)

### Beschrijving

Tekent een afbeelding uit het geheugen in het grafische venster met haar middelpunt op (*x*, *y*), en als je wilt geschaald, gedraaid en gedeeltelijk doorzichtig. Anders dan [ImageDraw](./imagedraw.md) (die de hoek linksboven gebruikt en niets verandert) zet deze opdracht de afbeelding met haar midden op het punt — handig voor sprites, wijzerplaten en alles wat je om zijn midden draait. De bewaarde afbeelding verandert niet.

- *scale* — de vergroting (1.0 = oorspronkelijke grootte). Standaard 1.0.
- *radians* — draaiing rond het middelpunt, in radialen (zie [Radians](./radians.md)). Standaard 0.
- *opacity* — 0.0 (onzichtbaar) tot 1.0 (niet doorzichtig). Standaard 1.0.

Het vloeiend maken van het geschaalde of gedraaide resultaat volgt [ImageSmooth](./imagesmooth.md).

### Voorbeeld

    a = imageload("wheel.png")
    for angle = 0 to 350 step 10
        clg
        imagecentered a, 150, 150, 1.0, radians(angle)
        refresh
        pause 0.05
    next angle

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
