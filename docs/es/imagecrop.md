---
title: "ImageCrop"
sidebar_label: "ImageCrop"
---

## ImageCrop (Instrucción)

### Formato

**imagecrop** [imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [ancho](./integerexpressions.md), [alto](./integerexpressions.md)

### Descripción

Recorta una imagen en memoria al rectángulo que empieza en (*x*, *y*) con el *ancho* y el *alto* indicados, en píxeles. El cambio se hace sobre la propia imagen; *imagen* es el identificador que devuelven [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

Para recortar automáticamente un borde uniforme en lugar de indicar los límites exactos, consulta [ImageAutoCrop](./imageautocrop.md).

### Ejemplo

    a = imageload("photo.png")
    imagecrop a, 10, 10, 100, 100   # quedarse con una zona de 100x100
    imagedraw a, 0, 0

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
