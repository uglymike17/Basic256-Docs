---
title: "ImageLoad"
sidebar_label: "ImageLoad"
---

## ImageLoad (Funktion)

### Format

**imageload** ( [Dateiname](./stringexpressions.md))

gibt [interne_Bildkennung](./stringexpressions.md) zurück

### Beschreibung

Lädt eine Bilddatei in den Speicher und gibt eine Zeichenkette mit einer Kennung zurück, die mit den anderen Image\*-Funktionen und -Anweisungen verwendet wird.

### Beispiel

    # zeigt die Größe einer ausgewählten Bilddatei (das Bild wird nicht angezeigt)
    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)
    print imagewidth(a), imageheight(a)

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Versionsgeschichte

|      |                |
|------|----------------|
| 1.99 | Neu in dieser Version |
