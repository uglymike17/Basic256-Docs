---
title: "ImageRotate"
sidebar_label: "ImageRotate"
---

## ImageRotate (Anweisung)

### Format

**imagerotate** [Bild](./stringexpressions.md), [Bogenmaß](./floatexpressions.md)

### Beschreibung

Dreht ein Bild im Speicher um *Bogenmaß* (zur Umrechnung von Grad siehe [Radians](./radians.md)), direkt am Bild selbst. *Bild* ist die Kennung, die [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) oder [ImageCopy](./imagecopy.md) zurückgegeben hat.

Das Bild wird so weit vergrößert, dass das gedrehte Bild hineinpasst; die neu entstehenden Ecken sind durchsichtig. Ob die Drehung geglättet oder kantig ist, legt [ImageSmooth](./imagesmooth.md) fest.

Um eine gedrehte Kopie zu zeichnen, ohne das gespeicherte Bild zu verändern, verwende [ImageCentered](./imagecentered.md) oder [ImageTransformed](./imagetransformed.md).

### Beispiel

    a = imageload("sprite.png")
    imagerotate a, radians(45)
    imagedraw a, 100, 100

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
