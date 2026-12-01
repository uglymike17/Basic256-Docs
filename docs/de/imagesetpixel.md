---
title: "ImageSetPixel"
sidebar_label: "ImageSetPixel"
---

## ImageSetPixel (Anweisung)

### Format

**imagesetpixel** [Bild](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [Farbe](./integerexpressions.md)\
**imagesetpixel** [Bild](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### Beschreibung

Setzt das einzelne Pixel bei (*x*, *y*) in einem Bild im Speicher auf *Farbe* (siehe [Rgb](./rgb.md)). *Bild* ist die Kennung, die [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) oder [ImageCopy](./imagecopy.md) zurückgegeben hat.

Fehlt *Farbe*, wird die aktuelle Stiftfarbe (wie mit [Color](./color.md) gesetzt) verwendet.

Ein Pixel liest du mit [ImagePixel](./imagepixel.md) zurück.

### Beispiel

    a = imagenew(50, 50, rgb(0,0,0))
    for x = 0 to 49
        imagesetpixel a, x, x, rgb(255,255,0)   # gelbe Diagonale
    next x
    imagedraw a, 0, 0

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
