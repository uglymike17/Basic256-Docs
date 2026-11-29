---
title: "ImageLoad"
sidebar_label: "ImageLoad"
---

## ImageLoad (Función)

### Formato

**imageload** ( [nombre_de_archivo](./stringexpressions.md))

devuelve [identificador_interno_de_imagen](./stringexpressions.md)

### Descripción

Carga un archivo de imagen en memoria y devuelve una cadena con un identificador para usarlo con las demás funciones e instrucciones Image\*.

### Ejemplo

    # muestra el tamaño de un archivo de imagen elegido (no lo dibuja)
    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)
    print imagewidth(a), imageheight(a)

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Historial

|      |                        |
|------|------------------------|
| 1.99 | Nuevo en esta versión  |
