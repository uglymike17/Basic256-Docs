---
title: "ImagePixel"
sidebar_label: "ImagePixel"
---

## ImagePixel (Funktion)

### Format

**imagepixel** ( [Bild](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Farbe des Pixels bei (*x*, *y*) in einem Bild im Speicher als ganze Zahl zurück, einschließlich des Alpha-Kanals (Transparenz). *Bild* ist die Kennung, die [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) oder [ImageCopy](./imagecopy.md) zurückgegeben hat.

Ein Pixel setzt du mit [ImageSetPixel](./imagesetpixel.md).

### Beispiel

    a = imageload("photo.png")
    c = imagepixel(a, 0, 0)
    print "top-left pixel color value: " + c

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
