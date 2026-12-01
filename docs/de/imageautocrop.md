---
title: "ImageAutoCrop"
sidebar_label: "ImageAutoCrop"
---

## ImageAutoCrop (Anweisung)

### Format

**imageautocrop** [Bild](./stringexpressions.md)\
**imageautocrop** [Bild](./stringexpressions.md), [Farbe](./integerexpressions.md)

### Beschreibung

Schneidet einen einheitlichen Rand von einem Bild im Speicher ab und verkleinert es auf das kleinste Rechteck, das den interessanten Inhalt enthält. Die Änderung wird direkt am Bild vorgenommen – *Bild* ist die Kennung, die [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) oder [ImageCopy](./imagecopy.md) zurückgegeben hat.

- Ohne *Farbe* werden die völlig durchsichtigen Ränder des Bildes entfernt.
- Mit einer *Farbe* (siehe [Rgb](./rgb.md)) werden stattdessen Ränder entfernt, die ganz aus dieser Farbe bestehen.

Um auf ein genaues Rechteck statt nach Inhalt zuzuschneiden, verwende [ImageCrop](./imagecrop.md).

### Beispiel

    a = imageload("scan.png")
    imageautocrop a, rgb(255,255,255)   # die weißen Ränder abschneiden
    print imagewidth(a) + " x " + imageheight(a)

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
