---
title: "ImageDraw"
sidebar_label: "ImageDraw"
---

## ImageDraw (Instrucción)

### Formato

**imagedraw** [identificador_interno_de_imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\

### Descripción

Dibuja una imagen en memoria en la ventana de gráficos, en una posición concreta.

### Ejemplo

    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)

    ## mostrar a la mitad de tamaño
    imageresize a, .5
    imagedraw a,100,100

    # mostrar una miniatura de 127x72
    imageresize a, 128, 72
    imagedraw a, 10,10

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Historial

|      |                        |
|------|------------------------|
| 1.99 | Nuevo en esta versión  |
