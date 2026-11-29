---
title: "ImageAutoCrop"
sidebar_label: "ImageAutoCrop"
---

## ImageAutoCrop (Instrucción)

### Formato

**imageautocrop** [imagen](./stringexpressions.md)\
**imageautocrop** [imagen](./stringexpressions.md), [color](./integerexpressions.md)

### Descripción

Recorta un borde uniforme de una imagen en memoria y la reduce al rectángulo más pequeño que contiene el contenido interesante. El cambio se hace sobre la propia imagen; *imagen* es el identificador que devuelven [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

- Sin *color*, se quitan los bordes totalmente transparentes de la imagen.
- Con un *color* (consulta [Rgb](./rgb.md)), se quitan en cambio los bordes formados enteramente por ese color.

Para recortar a un rectángulo exacto en lugar de por el contenido, usa [ImageCrop](./imagecrop.md).

### Ejemplo

    a = imageload("scan.png")
    imageautocrop a, rgb(255,255,255)   # recortar los márgenes blancos
    print imagewidth(a) + " x " + imageheight(a)

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
