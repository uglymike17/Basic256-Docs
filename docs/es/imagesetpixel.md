---
title: "ImageSetPixel"
sidebar_label: "ImageSetPixel"
---

## ImageSetPixel (Instrucción)

### Formato

**imagesetpixel** [imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [color](./integerexpressions.md)\
**imagesetpixel** [imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### Descripción

Pone del *color* indicado (consulta [Rgb](./rgb.md)) el píxel situado en (*x*, *y*) de una imagen en memoria. *imagen* es el identificador que devuelven [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

Si se omite *color*, se usa el color actual del lápiz (el fijado con [Color](./color.md)).

Para leer un píxel, usa [ImagePixel](./imagepixel.md).

### Ejemplo

    a = imagenew(50, 50, rgb(0,0,0))
    for x = 0 to 49
        imagesetpixel a, x, x, rgb(255,255,0)   # diagonal amarilla
    next x
    imagedraw a, 0, 0

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
