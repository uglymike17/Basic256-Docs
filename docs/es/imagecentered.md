---
title: "ImageCentered"
sidebar_label: "ImageCentered"
---

## ImageCentered (Instrucción)

### Formato

**imagecentered** [imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\
**imagecentered** [imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [escala](./floatexpressions.md)\
**imagecentered** [imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [escala](./floatexpressions.md), [radianes](./floatexpressions.md)\
**imagecentered** [imagen](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [escala](./floatexpressions.md), [radianes](./floatexpressions.md), [opacidad](./floatexpressions.md)

### Descripción

Dibuja en la ventana de gráficos una imagen en memoria de modo que su centro quede en (*x*, *y*), con la opción de ampliarla o reducirla, girarla y hacerla en parte transparente. A diferencia de [ImageDraw](./imagedraw.md) (que la sitúa por la esquina superior izquierda y no cambia nada), esta instrucción centra la imagen en el punto, lo que resulta cómodo para sprites, esferas de reloj y cualquier cosa que se gire sobre su centro. La imagen guardada no cambia.

- *escala*: factor de tamaño (1.0 = tamaño original). Por defecto 1.0.
- *radianes*: giro alrededor del centro, en radianes (consulta [Radians](./radians.md)). Por defecto 0.
- *opacidad*: de 0.0 (invisible) a 1.0 (opaca). Por defecto 1.0.

El suavizado del resultado escalado o girado depende de [ImageSmooth](./imagesmooth.md).

### Ejemplo

    a = imageload("wheel.png")
    for angle = 0 to 350 step 10
        clg
        imagecentered a, 150, 150, 1.0, radians(angle)
        refresh
        pause 0.05
    next angle

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
