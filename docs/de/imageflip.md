---
title: "ImageFlip"
sidebar_label: "ImageFlip"
---

## ImageFlip (Anweisung)

### Format

**imageflip** [Bild](./stringexpressions.md), [horizontal](./booleanexpressions.md)\
**imageflip** [Bild](./stringexpressions.md), [horizontal](./booleanexpressions.md), [vertikal](./booleanexpressions.md)

### Beschreibung

Spiegelt ein Bild im Speicher, direkt am Bild selbst. *Bild* ist die Kennung, die [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) oder [ImageCopy](./imagecopy.md) zurückgegeben hat.

- *horizontal* – wenn wahr, wird das Bild von links nach rechts gespiegelt.
- *vertikal* – wenn wahr, wird das Bild von oben nach unten gespiegelt. Fehlt der Wert, wird nicht vertikal gespiegelt.

### Beispiel

    a = imageload("arrow.png")
    imageflip a, true        # in die andere Richtung zeigen
    imagedraw a, 0, 0

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
