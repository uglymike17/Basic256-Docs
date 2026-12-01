---
title: "ImageTransformed"
sidebar_label: "ImageTransformed"
---

## ImageTransformed (Anweisung)

### Format

**imagetransformed** [Bild](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md)\
**imagetransformed** [Bild](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md), [Deckkraft](./floatexpressions.md)

### Beschreibung

Zeichnet ein Bild aus dem Speicher verzerrt in die Grafikausgabe, sodass seine vier Ecken auf die vier angegebenen Punkte fallen. So lässt sich ein Bild in jedes beliebige Viereck verziehen – für Perspektiveffekte, projizierte Wände und Ähnliches. Das gespeicherte Bild wird nicht verändert.

Die Eckpunkte werden in dieser Reihenfolge angegeben:

1. (*x1*, *y1*) – linke obere Ecke des Bildes
2. (*x2*, *y2*) – rechte obere Ecke
3. (*x3*, *y3*) – rechte untere Ecke
4. (*x4*, *y4*) – linke untere Ecke

*Deckkraft* reicht von 0.0 (unsichtbar) bis 1.0 (deckend), Voreinstellung 1.0. Die Glättung richtet sich nach [ImageSmooth](./imagesmooth.md).

### Beispiel

    a = imageload("poster.png")
    # das Plakat in die Ferne kippen
    imagetransformed a, 50, 20, 250, 60, 260, 220, 40, 200

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
