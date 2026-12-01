---
title: "Getclipboardimage"
sidebar_label: "Getclipboardimage"
---

## GetClipboardImage (Funktion)

### Format

**GetClipboardImage** ( )

gibt [interne_Bildkennung](./stringexpressions.md) zurück

### Beschreibung

Holt die Bilddaten aus der Zwischenablage des Systems und legt daraus ein neues Bild im Speicher an. Gibt eine Zeichenkette mit einer Kennung zurück, die mit den anderen Image\*-Funktionen und -Anweisungen verwendet wird.

### Beispiel

    clg
    color blue
    rect 10,10,10,10

    a = imagecopy(0,0,100,100)
    setclipboardimage a

    clg

    b = getclipboardimage
    imagedraw b, 0,0
    imagedraw b, 100,100

### Siehe auch

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)
ImageAutoCrop, ImageCentered, [ImageCopy](./imagecopy.md), ImageCrop, [ImageDraw](./imagedraw.md), ImageFlip, [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), ImageNew, ImagePixel, [ImageResize](./imageresize.md), ImageRotate, ImageSetPixel, ImageSmooth, ImageTransformed, [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.0.0.8 | Neu in dieser Version |
