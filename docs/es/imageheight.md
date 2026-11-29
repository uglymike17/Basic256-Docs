---
title: "ImageHeight"
sidebar_label: "ImageHeight"
---

## ImageHeight (Función)

### Formato

**imageheight** ( [identificador_interno_de_imagen](./stringexpressions.md))

devuelve [alto](./integerexpressions.md)

### Descripción

Devuelve el alto de una imagen en memoria.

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
