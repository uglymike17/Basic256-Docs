---
title: "ImageNew"
sidebar_label: "ImageNew"
---

## ImageNew (Función)

### Formato

**imagenew** ( [ancho](./integerexpressions.md), [alto](./integerexpressions.md) )\
**imagenew** ( [ancho](./integerexpressions.md), [alto](./integerexpressions.md), [color](./integerexpressions.md) )

devuelve [identificador_interno_de_imagen](./stringexpressions.md)

### Descripción

Crea en memoria una imagen nueva y vacía con el *ancho* y el *alto* indicados (en píxeles) y devuelve una cadena que la identifica, para usarla con las demás funciones e instrucciones Image\*.

La imagen se rellena con *color* (consulta [Rgb](./rgb.md)). Si se omite *color*, la imagen es totalmente transparente, así que puedes dibujar en ella y luego estamparla sobre un fondo sin un rectángulo opaco detrás.

Libera la imagen con [Unload](./unload.md) cuando ya no la necesites.

### Ejemplo

    a = imagenew(100, 100)          # imagen transparente de 100x100
    b = imagenew(64, 64, rgb(255,0,0))  # imagen roja opaca de 64x64
    imagedraw a, 10, 10
    imagedraw b, 120, 10

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
