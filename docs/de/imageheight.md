---
title: "ImageHeight"
sidebar_label: "ImageHeight"
---

## ImageHeight (Funktion)

### Format

**imageheight** ( [interne_Bildkennung](./stringexpressions.md))

gibt [Höhe](./integerexpressions.md) zurück

### Beschreibung

Gibt die Höhe eines Bildes im Speicher zurück.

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
