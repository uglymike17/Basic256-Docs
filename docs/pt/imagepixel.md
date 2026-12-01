---
title: "ImagePixel"
sidebar_label: "ImagePixel"
---

## ImagePixel (Função)

### Formato

**imagepixel** ( [imagem](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve a cor do píxel em (*x*, *y*) numa imagem guardada em memória, como um inteiro que inclui o canal alfa (transparência). *imagem* é o identificador devolvido por [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

Para mudar um píxel, use [ImageSetPixel](./imagesetpixel.md).

### Exemplo

    a = imageload("photo.png")
    c = imagepixel(a, 0, 0)
    print "top-left pixel color value: " + c

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
