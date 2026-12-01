---
title: "ImageCentered"
sidebar_label: "ImageCentered"
---

## ImageCentered (Anweisung)

### Format

**imagecentered** [Bild](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\
**imagecentered** [Bild](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [Skalierung](./floatexpressions.md)\
**imagecentered** [Bild](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [Skalierung](./floatexpressions.md), [Bogenmaß](./floatexpressions.md)\
**imagecentered** [Bild](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [Skalierung](./floatexpressions.md), [Bogenmaß](./floatexpressions.md), [Deckkraft](./floatexpressions.md)

### Beschreibung

Zeichnet ein Bild aus dem Speicher so in die Grafikausgabe, dass sein Mittelpunkt bei (*x*, *y*) liegt, wahlweise skaliert, gedreht und teilweise durchsichtig. Anders als [ImageDraw](./imagedraw.md) (das über die linke obere Ecke positioniert und nichts verändert) zentriert diese Anweisung das Bild auf dem Punkt – praktisch für Sprites, Zifferblätter und alles, was man um seine Mitte dreht. Das gespeicherte Bild wird nicht verändert.

- *Skalierung* – Größenfaktor (1.0 = Originalgröße). Voreinstellung 1.0.
- *Bogenmaß* – Drehung um den Mittelpunkt, im Bogenmaß (siehe [Radians](./radians.md)). Voreinstellung 0.
- *Deckkraft* – 0.0 (unsichtbar) bis 1.0 (deckend). Voreinstellung 1.0.

Ob das skalierte/gedrehte Ergebnis geglättet wird, richtet sich nach [ImageSmooth](./imagesmooth.md).

### Beispiel

    a = imageload("wheel.png")
    for angle = 0 to 350 step 10
        clg
        imagecentered a, 150, 150, 1.0, radians(angle)
        refresh
        pause 0.05
    next angle

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
