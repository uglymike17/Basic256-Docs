---
title: "ImageTransformed"
sidebar_label: "ImageTransformed"
---

## ImageTransformed (Instrucción)

### Formato

**imagetransformed** [imagen](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md)\
**imagetransformed** [imagen](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md), [opacidad](./floatexpressions.md)

### Descripción

Dibuja en la ventana de gráficos una imagen en memoria, deformada de modo que sus cuatro esquinas vayan a parar a los cuatro puntos que indiques. Así puedes inclinar una imagen hasta cualquier cuadrilátero, para efectos de perspectiva, paredes proyectadas, etc. La imagen guardada no cambia.

Las esquinas se dan en este orden:

1. (*x1*, *y1*): esquina superior izquierda de la imagen
2. (*x2*, *y2*): esquina superior derecha
3. (*x3*, *y3*): esquina inferior derecha
4. (*x4*, *y4*): esquina inferior izquierda

*opacidad* va de 0.0 (invisible) a 1.0 (opaca) y vale 1.0 por defecto. El suavizado depende de [ImageSmooth](./imagesmooth.md).

### Ejemplo

    a = imageload("poster.png")
    # inclinar el póster hacia el fondo
    imagetransformed a, 50, 20, 250, 60, 260, 220, 40, 200

### Véase también

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
