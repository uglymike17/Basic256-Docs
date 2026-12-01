---
title: "ImageCrop"
sidebar_label: "ImageCrop"
---

## ImageCrop (Anweisung)

### Format

**imagecrop** [Bild](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [Breite](./integerexpressions.md), [Höhe](./integerexpressions.md)

### Beschreibung

Schneidet ein Bild im Speicher auf das Rechteck zu, das bei (*x*, *y*) beginnt und die angegebene *Breite* und *Höhe* in Pixeln hat. Die Änderung wird direkt am Bild vorgenommen – *Bild* ist die Kennung, die [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) oder [ImageCopy](./imagecopy.md) zurückgegeben hat.

Um einen einheitlichen Rand automatisch abzuschneiden, statt genaue Grenzen anzugeben, siehe [ImageAutoCrop](./imageautocrop.md).

### Beispiel

    a = imageload("photo.png")
    imagecrop a, 10, 10, 100, 100   # einen Bereich von 100x100 behalten
    imagedraw a, 0, 0

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
