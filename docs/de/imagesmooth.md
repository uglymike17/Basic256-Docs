---
title: "ImageSmooth"
sidebar_label: "ImageSmooth"
---

## ImageSmooth (Anweisung)

### Format

**imagesmooth** [ein](./booleanexpressions.md)

### Beschreibung

Schaltet die Glättung für alle danach ausgeführten Bildumwandlungen ein oder aus. Ist *ein* wahr, verwenden Vorgänge, die ein Bild skalieren oder drehen, eine geglättete (kantengeglättete, bilineare) Abtastung; ist es falsch, verwenden sie die schnelle Nächster-Nachbar-Abtastung, die zügiger ist und harte Pixelkanten behält.

Diese eine Einstellung wirkt auf [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageCentered](./imagecentered.md), [ImageTransformed](./imagetransformed.md) und die skalierte Form von [ImageDraw](./imagedraw.md). Sie bleibt gültig, bis sie wieder geändert wird.

### Beispiel

    imagesmooth false        # Pixelkunst beim Skalieren scharf halten
    a = imageload("pixels.png")
    imageresize a, 4.0
    imagedraw a, 0, 0

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
