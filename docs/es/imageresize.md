---
title: "ImageResize"
sidebar_label: "ImageResize"
---

## ImageResize (Instrucción)

### Formato

**imageresize** [identificador_interno_de_imagen](./stringexpressions.md), [escala](./floatexpressions.md)\
**imageresize** [identificador_interno_de_imagen](./stringexpressions.md), [ancho](./integerexpressions.md), [alto](./integerexpressions.md)\

### Descripción

Cambia el tamaño de una imagen en memoria.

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
