---
title: "ImageFlip"
sidebar_label: "ImageFlip"
---

## ImageFlip (Instrução)

### Formato

**imageflip** [imagem](./stringexpressions.md), [horizontal](./booleanexpressions.md)\
**imageflip** [imagem](./stringexpressions.md), [horizontal](./booleanexpressions.md), [vertical](./booleanexpressions.md)

### Descrição

Espelha uma imagem guardada em memória, alterando a própria imagem. *imagem* é o identificador devolvido por [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

- *horizontal* — se for verdadeiro, a imagem é espelhada da esquerda para a direita.
- *vertical* — se for verdadeiro, a imagem é espelhada de cima para baixo. Se for omitido, não há inversão vertical.

### Exemplo

    a = imageload("arrow.png")
    imageflip a, true        # apontar para o outro lado
    imagedraw a, 0, 0

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
