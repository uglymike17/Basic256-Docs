---
title: "ImageRotate"
sidebar_label: "ImageRotate"
---

## ImageRotate (Instrucción)

### Formato

**imagerotate** [imagen](./stringexpressions.md), [radianes](./floatexpressions.md)

### Descripción

Gira una imagen en memoria el ángulo *radianes* (consulta [Radians](./radians.md) para convertir desde grados), sobre la propia imagen. *imagen* es el identificador que devuelven [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md).

La imagen se agranda lo necesario para que quepa la imagen girada; las esquinas que quedan al descubierto son transparentes. Que el giro salga suavizado o con bordes duros depende de [ImageSmooth](./imagesmooth.md).

Para dibujar una copia girada sin cambiar la imagen guardada, usa [ImageCentered](./imagecentered.md) o [ImageTransformed](./imagetransformed.md).

### Ejemplo

    a = imageload("sprite.png")
    imagerotate a, radians(45)
    imagedraw a, 100, 100

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
