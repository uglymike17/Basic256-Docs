---
title: "ImageFlip"
sidebar_label: "ImageFlip"
---

## ImageFlip (Instrucción)

### Formato

**imageflip** [imagen](./stringexpressions.md), [horizontal](./booleanexpressions.md)\
**imageflip** [imagen](./stringexpressions.md), [horizontal](./booleanexpressions.md), [vertical](./booleanexpressions.md)

### Descripción

Crea el reflejo de una imagen en memoria, sobre la propia imagen. *imagen* es el identificador que devuelven [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

- *horizontal*: si es verdadero, la imagen se refleja de izquierda a derecha.
- *vertical*: si es verdadero, la imagen se refleja de arriba abajo. Si se omite, no se hace el reflejo vertical.

### Ejemplo

    a = imageload("arrow.png")
    imageflip a, true        # que apunte hacia el otro lado
    imagedraw a, 0, 0

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
