---
title: "ImageResize"
sidebar_label: "ImageResize"
---

## ImageResize (Anweisung)

### Format

**imageresize** [interne_Bildkennung](./stringexpressions.md), [Skalierung](./floatexpressions.md)\
**imageresize** [interne_Bildkennung](./stringexpressions.md), [Breite](./integerexpressions.md), [Höhe](./integerexpressions.md)\

### Beschreibung

Ändert die Größe eines Bildes im Speicher.

### Beispiel

    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)

    ## in halber Größe anzeigen
    imageresize a, .5
    imagedraw a,100,100

    # als Vorschaubild 127x72 anzeigen
    imageresize a, 128, 72
    imagedraw a, 10,10

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Versionsgeschichte

|      |                |
|------|----------------|
| 1.99 | Neu in dieser Version |
