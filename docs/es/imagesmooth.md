---
title: "ImageSmooth"
sidebar_label: "ImageSmooth"
---

## ImageSmooth (Instrucción)

### Formato

**imagesmooth** [activado](./booleanexpressions.md)

### Descripción

Activa o desactiva el suavizado en las transformaciones de imagen que se hagan después. Cuando *activado* es verdadero, las operaciones que escalan o giran una imagen usan un muestreo suave (antialias, bilineal); cuando es falso, usan el muestreo rápido del vecino más cercano, que es más veloz y conserva los bordes duros de los píxeles.

Este único ajuste afecta a [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageCentered](./imagecentered.md), [ImageTransformed](./imagetransformed.md) y a la forma escalada de [ImageDraw](./imagedraw.md). Sigue en vigor hasta que se vuelva a cambiar.

### Ejemplo

    imagesmooth false        # mantener nítido el pixel art al escalar
    a = imageload("pixels.png")
    imageresize a, 4.0
    imagedraw a, 0, 0

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
