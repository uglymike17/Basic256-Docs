---
title: "ImageNew"
sidebar_label: "ImageNew"
---

## ImageNew (Funktion)

### Format

**imagenew** ( [Breite](./integerexpressions.md), [Höhe](./integerexpressions.md) )\
**imagenew** ( [Breite](./integerexpressions.md), [Höhe](./integerexpressions.md), [Farbe](./integerexpressions.md) )

gibt [interne_Bildkennung](./stringexpressions.md) zurück

### Beschreibung

Legt ein neues, leeres Bild der angegebenen *Breite* und *Höhe* (in Pixeln) im Speicher an und gibt eine Zeichenkette mit seiner Kennung zurück, die mit den anderen Image\*-Funktionen und -Anweisungen verwendet wird.

Das Bild wird mit *Farbe* gefüllt (siehe [Rgb](./rgb.md)). Fehlt *Farbe*, ist es vollständig durchsichtig; so kannst du auf das Bild zeichnen und es später über einen Hintergrund stempeln, ohne dass ein einfarbiges Rechteck dahinter liegt.

Gib das Bild mit [Unload](./unload.md) frei, wenn du es nicht mehr brauchst.

### Beispiel

    a = imagenew(100, 100)          # durchsichtiges Bild 100x100
    b = imagenew(64, 64, rgb(255,0,0))  # einfarbig rotes Bild 64x64
    imagedraw a, 10, 10
    imagedraw b, 120, 10

### Siehe auch

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
