---
title: "ImagePixel"
sidebar_label: "ImagePixel"
---

## ImagePixel (Función)

### Formato

**imagepixel** ( [imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el color del píxel situado en (*x*, *y*) de una imagen en memoria, como un entero que incluye el canal alfa (transparencia). *imagen* es el identificador que devuelven [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

Para cambiar un píxel, usa [ImageSetPixel](./imagesetpixel.md).

### Ejemplo

    a = imageload("photo.png")
    c = imagepixel(a, 0, 0)
    print "top-left pixel color value: " + c

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
