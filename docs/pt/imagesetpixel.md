---
title: "ImageSetPixel"
sidebar_label: "ImageSetPixel"
---

## ImageSetPixel (Instrução)

### Formato

**imagesetpixel** [imagem](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [cor](./integerexpressions.md)\
**imagesetpixel** [imagem](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### Descrição

Dá a *cor* indicada (veja [Rgb](./rgb.md)) a um único píxel, em (*x*, *y*), de uma imagem guardada em memória. *imagem* é o identificador devolvido por [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

Se a *cor* for omitida, é usada a cor atual da caneta (definida por [Color](./color.md)).

Para ler um píxel, use [ImagePixel](./imagepixel.md).

### Exemplo

    a = imagenew(50, 50, rgb(0,0,0))
    for x = 0 to 49
        imagesetpixel a, x, x, rgb(255,255,0)   # diagonal amarela
    next x
    imagedraw a, 0, 0

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
