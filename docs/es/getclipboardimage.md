---
title: "Getclipboardimage"
sidebar_label: "Getclipboardimage"
---

## GetClipboardImage (Función)

### Formato

**GetClipboardImage** ( )

devuelve [identificador_interno_de_imagen](./stringexpressions.md)

### Descripción

Toma la imagen que hay en el portapapeles del sistema y crea con ella una nueva imagen en memoria. Devuelve una cadena con un identificador para usarlo con las demás funciones e instrucciones Image\*.

### Ejemplo

    clg
    color blue
    rect 10,10,10,10

    a = imagecopy(0,0,100,100)
    setclipboardimage a

    clg

    b = getclipboardimage
    imagedraw b, 0,0
    imagedraw b, 100,100

### Véase también

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)
ImageAutoCrop, ImageCentered, [ImageCopy](./imagecopy.md), ImageCrop, [ImageDraw](./imagedraw.md), ImageFlip, [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), ImageNew, ImagePixel, [ImageResize](./imageresize.md), ImageRotate, ImageSetPixel, ImageSmooth, ImageTransformed, [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.0.0.8 | Nuevo en esta versión  |
