---
title: "ImageRotate"
sidebar_label: "ImageRotate"
---

## ImageRotate (Instrução)

### Formato

**imagerotate** [imagem](./stringexpressions.md), [radianos](./floatexpressions.md)

### Descrição

Roda uma imagem guardada em memória de *radianos* (veja [Radians](./radians.md) para converter a partir de graus), alterando a própria imagem. *imagem* é o identificador devolvido por [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md).

A imagem é aumentada o necessário para caber a imagem rodada; os cantos que ficam a descoberto são transparentes. [ImageSmooth](./imagesmooth.md) decide se a rotação é suavizada ou fica com arestas duras.

Para desenhar uma cópia rodada sem alterar a imagem guardada, use [ImageCentered](./imagecentered.md) ou [ImageTransformed](./imagetransformed.md).

### Exemplo

    a = imageload("sprite.png")
    imagerotate a, radians(45)
    imagedraw a, 100, 100

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
