---
title: "ImageTransformed"
sidebar_label: "ImageTransformed"
---

## ImageTransformed (Opdracht)

### Formaat

**imagetransformed** [afbeelding](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md)\
**imagetransformed** [afbeelding](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md), [doorzichtigheid](./floatexpressions.md)

### Beschrijving

Tekent een afbeelding uit het geheugen in het grafische venster, vervormd zodat haar vier hoeken op de vier punten komen die je opgeeft. Zo kan je een afbeelding scheeftrekken tot elke vierhoek — voor perspectief, muren in 3D, enzovoort. De bewaarde afbeelding verandert niet.

De hoekpunten geef je in deze volgorde:

1. (*x1*, *y1*) — de hoek linksboven van de afbeelding
2. (*x2*, *y2*) — de hoek rechtsboven
3. (*x3*, *y3*) — de hoek rechtsonder
4. (*x4*, *y4*) — de hoek linksonder

*opacity* gaat van 0.0 (onzichtbaar) tot 1.0 (niet doorzichtig); standaard is het 1.0. Het vloeiend maken volgt [ImageSmooth](./imagesmooth.md).

### Voorbeeld

    a = imageload("poster.png")
    # laat de poster in de verte weglopen
    imagetransformed a, 50, 20, 250, 60, 260, 220, 40, 200

### Zie ook

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
